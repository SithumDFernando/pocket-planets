#!/usr/bin/env node
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.cwd();
const args = new Set(process.argv.slice(2));
const value = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : fallback;
};
const sourceDir = value("--dialogue-dir", "docs/planets/01-vexora/dialogue");
const registryPath = value("--registry", "docs/audio/VOICE_REGISTRY.md");
const manifestPath = value("--manifest", "src/assets/audio/manifests/vexora.json");
const outputRoot = value("--audio-root", "src/assets/audio/voices/vexora");
const costRateRaw = value("--credits-per-character", process.env.ELEVENLABS_CREDITS_PER_CHARACTER);
const selectedOnly = !args.has("--all");
const execute = args.has("--execute");
const limitRaw = value("--credit-limit", process.env.ELEVENLABS_CREDIT_LIMIT);

function fail(message) { console.error(message); process.exitCode = 1; }
function tableCells(line) { return line.split("|").slice(1, -1).map((s) => s.trim()); }
function parseDialogue(markdown, file) {
  const lines = markdown.split(/\r?\n/);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!/^\|\s*VEX-/.test(lines[i])) continue;
    const c = tableCells(lines[i]);
    if (c.length < 8) continue;
    out.push({ id:c[0], speaker:c[1], subtitle:c[2], taggedText:c[3].replace(/^\x60|\x60$/g, ""), delivery:c[4], trigger:c[5], priority:c[6], v1:c[7], source:file });
  }
  return out;
}
function parseVoiceMap(markdown) {
  const result = {};
  const keyToSpeaker = { ZULU:"Zulu", SHIP:"Computer", VEX_RIVET:"Rivet", VEX_PIP:"Pip", VEX_MIRA:"Mira",
    VEX_BRAM:"Elder Bram", VEX_TINK:"Tink", VEX_NOX:"Nox", VEX_BOLT:"Bolt", VEX_GRIT:"Grit", VEX_RUST:"Rust", VEX_ORIN:"Orin" };
  for (const line of markdown.split(/\r?\n/)) {
    if (!/^\|/.test(line) || /^\|\s*(Voice key|---)/.test(line)) continue;
    const c = tableCells(line);
    if (c.length < 3) continue;
    const key = c[0], speaker = keyToSpeaker[key];
    const id = c.slice(2).join(" | ").match(/\b([A-Za-z0-9_-]{18,24})\b/);
    if (speaker && id) result[speaker.toLowerCase()] = { key, voiceId:id[1] };
  }
  return result;
}
function speakerVoice(speaker, voices) {
  const name = speaker.toLowerCase();
  const aliases = { "computer":"computer", "elder bram":"elder bram" };
  const entry = voices[aliases[name] || name];
  return entry?.voiceId || null;
}
async function listFiles(dir) {
  try {
    const entries = await readdir(dir, { withFileTypes:true });
    const found = [];
    for (const e of entries) {
      const p = join(dir, e.name);
      if (e.isDirectory()) found.push(...await listFiles(p));
      else found.push(p);
    }
    return found;
  } catch { return []; }
}
async function loadManifest() {
  try { return JSON.parse(await readFile(manifestPath, "utf8")); }
  catch { return { schema_version:1, planet:"vexora", model:"eleven_v4", entries:[] }; }
}

const files = (await readdir(sourceDir)).filter((f) => f.endsWith(".md") && /^\d{2}_/.test(f)).sort();
const rows = [];
for (const file of files) rows.push(...parseDialogue(await readFile(join(sourceDir,file),"utf8"),file));
const voiceMap = parseVoiceMap(await readFile(registryPath,"utf8"));
const manifest = await loadManifest();
const existingFiles = await listFiles(outputRoot);
const existingPaths = new Set(existingFiles.map(path => resolve(path)));
const selected = rows.filter((r) => !selectedOnly || r.v1.toLowerCase() === "selected");
const byId = new Map(manifest.entries.map((e) => [e.dialogue_id,e]));
const report = [];
for (const row of selected) {
  const audition = byId.get(row.id);
  const reservedAudition = !!audition && audition.v1_eligible !== false;
  const voiceId = speakerVoice(row.speaker,voiceMap);
  const path = join(outputRoot,row.speaker.toLowerCase().replace(/[^a-z0-9]+/g,"-"),row.id+".mp3");
  const present = existingPaths.has(resolve(path));
  const testOnly = reservedAudition && !present;
  const chars = row.taggedText.length;
  const rate = Number(costRateRaw);
  report.push({ ...row, voiceId, path, present, audition:reservedAudition, testOnly, costEstimate:Number.isFinite(rate)?Number((chars*rate).toFixed(2)):null,
    status:testOnly?"test-only":present?"completed":"missing" });
}
const production = report.filter((r)=>r.v1.toLowerCase()==="selected" && !r.audition && !r.present);
const summary = { totalRows:rows.length, selected:rows.filter((r)=>r.v1.toLowerCase()==="selected").length,
  deferred:rows.filter((r)=>r.v1.toLowerCase()==="deferred").length, requested:report.length, productionCandidates:production.length,
  completed:report.filter((r)=>r.status==="completed").length, missing:report.filter((r)=>!r.present&&!r.audition).length,
  auditionTestOnly:report.filter((r)=>r.testOnly).length, unmappedVoices:report.filter((r)=>!r.voiceId).length,
  costEstimate:production.some((r)=>r.costEstimate===null)?null:Number(production.reduce((n,r)=>n+(r.costEstimate||0),0).toFixed(2)),
  model:manifest.model || "eleven_v4", mode:execute?"execute":"dry-run" };
if (args.has("--summary-only")) console.log(JSON.stringify({summary},null,2));
else console.log(JSON.stringify({summary, lines:report.map(({id,speaker,subtitle,taggedText,v1,voiceId,path,present,audition,status,costEstimate})=>({id,speaker,subtitle,taggedText,v1,voiceId,path,present,audition,status,costEstimate}))},null,2));
if (!execute) {
  if (costRateRaw === undefined) console.error("Cost is unknown: pass --credits-per-character RATE after checking current account pricing.");
  console.error("Dry run only. No provider requests were made.");
  await new Promise(resolve => process.stdout.write("", resolve));
  process.exit(0);
}
if (!Number.isFinite(Number(limitRaw)) || Number(limitRaw) < 0) { fail("--execute requires --credit-limit N or ELEVENLABS_CREDIT_LIMIT."); process.exit(); }
const token = process.env.ELEVENLABS_API_KEY;
if (!token) { fail("ELEVENLABS_API_KEY is required for paid generation."); process.exit(); }
if (!Number.isFinite(Number(costRateRaw))) { fail("Paid mode requires --credits-per-character RATE from verified current pricing."); process.exit(); }
if (summary.costEstimate === null || summary.costEstimate > Number(limitRaw)) { fail("Estimated credits exceed the configured credit limit."); process.exit(); }

for (const item of report) {
  if (item.present || item.audition || !item.voiceId) continue;
  if (item.v1.toLowerCase() !== "selected") continue;
  const url = "https://api.elevenlabs.io/v1/text-to-speech/" + encodeURIComponent(item.voiceId);
  try {
    const response = await fetch(url, { method:"POST", headers:{ "xi-api-key":token, "content-type":"application/json", accept:"audio/mpeg" },
      body:JSON.stringify({ text:item.taggedText, model_id:summary.model }) });
    if (!response.ok) throw new Error("HTTP " + response.status + " " + (await response.text()).slice(0,300));
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length < 4 || bytes.subarray(0,3).toString() !== "ID3" && !(bytes[0]===0xff && (bytes[1]&0xe0)===0xe0)) throw new Error("Response is not a recognizable MP3");
    await mkdir(dirname(item.path),{recursive:true});
    await writeFile(item.path,bytes,{flag:"wx"});
    item.sha256=createHash("sha256").update(bytes).digest("hex");
    item.bytes=bytes.length; item.status="completed";
    item.generationId=response.headers.get("history-item-id") || response.headers.get("request-id") || null;
    item.estimatedCredits=item.costEstimate;
  } catch (err) { item.status="failed"; item.error=String(err.message || err); console.error(item.id + ": " + item.status + " — " + item.error); }
}
const priorEntries = new Map((manifest.entries || []).map((e)=>[e.dialogue_id,e]));
manifest.entries = report.filter((r)=>r.present||r.audition||r.status==="completed"||r.status==="failed").map((r)=>({
  ...(priorEntries.get(r.id) || {}), dialogue_id:r.id, character:r.speaker, subtitle:r.subtitle, tagged_text:r.taggedText, voice_id:r.voiceId,
  model:summary.model, path:relative(root,r.path).replaceAll("\\","/"), status:r.status,
  ...(r.generationId?{generation_id:r.generationId}:{}), ...(r.estimatedCredits!==undefined?{estimated_credits:r.estimatedCredits}:{}),
  duration_seconds:priorEntries.get(r.id)?.duration_seconds ?? null,
  ...(r.sha256?{sha256:r.sha256}:{}), ...(r.bytes?{bytes:r.bytes}:{}), ...(r.error?{error:r.error}:{})
}));
await mkdir(dirname(manifestPath),{recursive:true});
await writeFile(manifestPath,JSON.stringify(manifest,null,2)+"\n");
