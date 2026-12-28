import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";

const API = "https://api.elevenlabs.io/v1";
const root = process.cwd();
const manifestPath = "src/assets/audio/manifests/vexora.json";
const outRoot = resolve("out/audio-recovery");
const report = { operation:process.argv[2] || "dry_run", started_at:new Date().toISOString(), checks:[], recovered:[], unresolved:[], errors:[] };
const fail = (message) => { report.errors.push(message); };
const apiKey = process.env.ELEVENLABS_API_KEY;

function safeCharacter(value) { return value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
function isMp3(bytes) {
  return bytes.length > 4 && (bytes.subarray(0,3).toString() === "ID3" || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0));
}
async function request(path, options={}) {
  if (!apiKey) throw new Error("ELEVENLABS_API_KEY is unavailable in this step.");
  const response = await fetch(API + path,{...options,headers:{ "xi-api-key":apiKey, accept:options.headers?.accept || "application/json", ...options.headers }});
  if (!response.ok) {
    let body = "";
    try { body = await response.text(); } catch {}
    let code = "", message = "";
    try {
      const parsed = JSON.parse(body);
      const detail = parsed.detail;
      if (detail && typeof detail === "object") {
        code = String(detail.status || "");
        message = String(detail.message || "");
      } else if (typeof detail === "string") message = detail;
      else message = String(parsed.message || "");
    } catch {}
    const safe = value => value.replaceAll(apiKey,"[redacted]").replace(/[\\r\\n\\t]+/g," ").slice(0,240);
    const diagnostic = [code && safe(code), message && safe(message)].filter(Boolean).join(": ");
    throw new Error("ElevenLabs API returned HTTP " + response.status + " for " + path.split("?")[0] +
      (diagnostic ? " (" + diagnostic + ")" : " (provider supplied no safe error detail)"));
  }
  return response;
}
async function getJson(path) { return (await request(path)).json(); }
async function measure(path) {
  const probe=spawnSync("ffprobe",["-v","error","-select_streams","a:0","-show_entries","stream=codec_name,duration","-show_entries","format=duration","-of","json",path],{encoding:"utf8",timeout:15000});
  if (probe.error || probe.status !== 0) throw new Error("ffprobe could not decode audio. Install ffmpeg/ffprobe and retry.");
  const data=JSON.parse(probe.stdout), stream=data.streams?.[0];
  if (!stream) throw new Error("No decodable audio stream.");
  const duration=Number(stream.duration || data.format?.duration);
  if (!Number.isFinite(duration) || duration <= 0) throw new Error("Audio duration is missing or invalid.");
  return {codec:stream.codec_name,duration_seconds:Number(duration.toFixed(3))};
}
function hash(bytes) { return createHash("sha256").update(bytes).digest("hex"); }
async function manifest() { return JSON.parse(await readFile(manifestPath,"utf8")); }
async function writeReport() {
  report.finished_at=new Date().toISOString();
  await mkdir(outRoot,{recursive:true});
  await writeFile(join(outRoot,"recovery-report.json"),JSON.stringify(report,null,2)+"\n");
  console.log(JSON.stringify({operation:report.operation,checks:report.checks,history_pages:report.history_pages ?? null,history_items_seen:report.history_items_seen ?? null,
    recovered_count:report.recovered.length,unresolved:report.unresolved,errors:report.errors},null,2));
  if (report.errors.length) process.exitCode=1;
}

async function validateConnection() {
  const user=await getJson("/user");
  const subscription=await getJson("/user/subscription");
  const data=await manifest();
  const voices=[];
  for (const entry of data.entries) {
    if (voices.some(v=>v.id===entry.voice_id)) continue;
    const voice=await getJson("/voices/"+encodeURIComponent(entry.voice_id));
    voices.push({id:entry.voice_id,accessible:voice.voice_id===entry.voice_id});
  }
  const history=await getJson("/history?page_size=1");
  const items=history.history || [];
  report.checks.push({name:"authentication",ok:Boolean(user.user_id || user.xi_api_key_preview || user.subscription),account_id_visible:Boolean(user.user_id)});
  report.checks.push({name:"subscription_usage_read",ok:Number.isFinite(subscription.character_count) || Number.isFinite(subscription.character_limit),
    plan:subscription.tier || subscription.plan || null,character_count:subscription.character_count ?? null,character_limit:subscription.character_limit ?? null});
  report.checks.push({name:"approved_voice_access",ok:voices.length===12 && voices.every(v=>v.accessible),unique_approved_voices:voices.length,accessible:voices.filter(v=>v.accessible).length});
  report.checks.push({name:"history_read",ok:Array.isArray(items),sample_count:items.length});
  if (!report.checks.every(c=>c.ok)) fail("One or more read-only ElevenLabs checks failed.");
  const models=await getJson("/models");
  const model=models.find(item=>item.model_id===data.model);
  report.checks.push({name:"production_model",model:data.model,listed:Boolean(model),
    text_to_speech:model?.can_do_text_to_speech ?? null,
    token_cost_factor:model?.token_cost_factor ?? model?.model_rates?.character_cost_multiplier ?? null});

}

async function allHistory() {
  const rows=[], seen=new Set(); let cursor=null, pages=0;
  while (pages < 100) {
    const qs=new URLSearchParams({page_size:"100",sort_direction:"desc"});
    if (cursor) qs.set("start_after_history_item_id",cursor);
    const page=await getJson("/history?"+qs.toString());
    const items=page.history || [];
    pages++;
    for (const item of items) {
      if (!item.history_item_id || seen.has(item.history_item_id)) continue;
      seen.add(item.history_item_id); rows.push(item);
    }
    const next=page.last_history_item_id || items.at(-1)?.history_item_id;
    if (!items.length || !next || next===cursor || page.has_more===false) break;
    cursor=next;
    if (pages > 1 && items.length < 100) break;
  }
  report.history_pages=pages;
  report.history_items_seen=rows.length;
  return rows;
}
function stripAudioTags(text) {
  return String(text || "").replace(/\[[^\]]*\]/g," ").replace(/\s+/g," ").trim();
}
function exactCandidates(entry, items) {
  return items.filter(item=>item.text===entry.tagged_text && item.voice_id===entry.voice_id &&
    item.model_id===entry.model);
}
function matchDiagnostics(entry, items) {
  const voice=items.filter(item=>item.voice_id===entry.voice_id);
  const textVoice=voice.filter(item=>item.text===entry.tagged_text);
  const voiceModel=voice.filter(item=>item.model_id===entry.model);
  const tagless=voiceModel.filter(item=>stripAudioTags(item.text)===stripAudioTags(entry.tagged_text));
  const withApprovalDate=textVoice.filter(item=>item.model_id===entry.model &&
    Number(item.date_unix)>=Date.parse(entry.approved_date+"T00:00:00Z")/1000-86400 &&
    Number(item.date_unix)<Date.parse(entry.approved_date+"T00:00:00Z")/1000+172800);
  return {voice_matches:voice.length,voice_and_model_matches:voiceModel.length,
    exact_text_and_voice_matches:textVoice.length,exact_all_fields_matches:exactCandidates(entry,items).length,
    tag_stripped_text_voice_model_matches:tagless.length,exact_matches_near_approval_date:withApprovalDate.length};
}
async function recoverAuditions() {
  const data=await manifest();
  const history=await allHistory();
  for (const entry of data.entries) {
    const matches=exactCandidates(entry,history);
    const diagnostics=matchDiagnostics(entry,history);
    if (matches.length!==1) {
      report.unresolved.push({dialogue_id:entry.dialogue_id,character:entry.character,reason:matches.length?"ambiguous exact-history matches":"no exact history match",matches:matches.length,...diagnostics});
      continue;
    }
    const item=matches[0];
    const response=await request("/history/"+encodeURIComponent(item.history_item_id)+"/audio",{headers:{accept:"audio/mpeg"}});
    const bytes=Buffer.from(await response.arrayBuffer());
    if (!isMp3(bytes)) {
      report.unresolved.push({dialogue_id:entry.dialogue_id,reason:"history audio response was not valid MP3"});
      continue;
    }
    const base="src/assets/audio/voices/vexora/";
    const audioRelative=base+(entry.v1_production==="Selected"?"": "auditions/")+safeCharacter(entry.character)+"/"+entry.dialogue_id+".mp3";
    const file=join(outRoot,audioRelative);
    await mkdir(dirname(file),{recursive:true}); await writeFile(file,bytes,{flag:"wx"});
    let measured;
    try { measured=await measure(file); }
    catch (err) { await import("node:fs/promises").then(fs=>fs.unlink(file)); report.unresolved.push({dialogue_id:entry.dialogue_id,reason:err.message}); continue; }
    const selected=entry.v1_production==="Selected";
    const record={...entry,provider_history_item_id:item.history_item_id,original_generation_id:entry.generation_id,
      voice_id:item.voice_id,model:item.model_id,provider_generation_date_unix:item.date_unix ?? null,
      duration_seconds:measured.duration_seconds,codec:measured.codec,
      file_size_bytes:bytes.length,sha256:hash(bytes),actual_path:audioRelative,
      archive_status:"downloaded_and_decoded",runtime_status:selected?"v1_eligible_unintegrated":"test_only",
      v1_eligible:selected,downloaded_at:new Date().toISOString()};
    report.recovered.push({dialogue_id:entry.dialogue_id,character:entry.character,history_item_id:item.history_item_id,
      path:audioRelative,duration_seconds:measured.duration_seconds,file_size_bytes:bytes.length,sha256:record.sha256,v1_eligible:selected});
    data.entries[data.entries.findIndex(e=>e.dialogue_id===entry.dialogue_id)]=record;
  }
  const patched=join(outRoot,manifestPath);
  await mkdir(dirname(patched),{recursive:true}); await writeFile(patched,JSON.stringify(data,null,2)+"\n");
  if (report.unresolved.length) console.error(report.unresolved.length+" audition(s) were not recovered unambiguously; no substitute recordings were generated.");
}
async function validateAssets() {
  const data=await manifest();
  for (const entry of data.entries) {
    const relativePath=entry.actual_path || entry.planned_path;
    const file=resolve(relativePath);
    try {
      const bytes=await readFile(file);
      if (!isMp3(bytes)) throw new Error("invalid MP3 signature");
      const audio=await measure(file);
      report.checks.push({dialogue_id:entry.dialogue_id,path:relativePath,ok:true,duration_seconds:audio.duration_seconds,
        codec:audio.codec,file_size_bytes:bytes.length,sha256:hash(bytes)});
    } catch (err) {
      report.checks.push({dialogue_id:entry.dialogue_id,path:relativePath,ok:false,reason:err.code==="ENOENT"?"missing":err.message});
    }
  }
}
try {
  const mode=report.operation;
  if (mode==="validate_connection") await validateConnection();
  else if (mode==="recover_auditions") await recoverAuditions();
  else if (mode==="validate_assets") await validateAssets();
  else if (mode==="dry_run") {
    const child=spawnSync(process.execPath,["tools/audio/audio-pipeline.mjs","--summary-only"],{encoding:"utf8",timeout:30000});
    if (child.status!==0) throw new Error("Existing audio CLI dry run failed.");
    report.dry_run=JSON.parse(child.stdout).summary;
    report.checks.push({name:"dialogue_dry_run",ok:true,...report.dry_run});
  } else throw new Error("Unknown operation mode.");
} catch (err) { fail(String(err.message || err)); }
await writeReport();
