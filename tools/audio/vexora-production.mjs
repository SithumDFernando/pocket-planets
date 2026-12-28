import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const api = "https://api.elevenlabs.io/v1";
const manifestPath = "src/assets/audio/manifests/vexora-production.json";
const out = "out/vexora-production";
const model = "eleven_v4";
const cap = Number(process.env.VEXORA_CREDIT_CAP);
const mode = process.argv[2];
const key = process.env.ELEVENLABS_API_KEY;
const audit = JSON.parse(execFileSync(process.execPath, ["tools/audio/audio-pipeline.mjs"], { encoding: "utf8" }));
const auditions = JSON.parse(await readFile("src/assets/audio/manifests/vexora.json", "utf8"));
const previous = await readFile(manifestPath, "utf8").then(JSON.parse, error => {
  if (error.code !== "ENOENT") throw error;
  return { entries: [] };
});
const approved = new Map(auditions.entries.filter(entry => entry.v1_eligible).map(entry => [entry.dialogue_id, entry]));
const production = new Map(previous.entries.map(entry => [entry.dialogue_id, entry]));
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const report = { mode, model, cap, requests: [], estimated_credits: 0, reserved_credits: 0, completed: 0 };

async function save(path, value) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path + ".tmp", JSON.stringify(value, null, 2) + "\n");
  await rename(path + ".tmp", path);
}

async function request(path, options = {}) {
  const response = await fetch(api + path, {
    ...options,
    redirect: "error",
    signal: AbortSignal.timeout(90000),
    headers: { "xi-api-key": key, ...options.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const code = body?.detail?.status;
    const status = typeof code === "string" && /^[a-z0-9_]{1,80}$/i.test(code) && code !== key ? " " + code : "";
    throw new Error("ElevenLabs HTTP " + response.status + status);
  }
  return response;
}

try {
  if (!key || !["pilot", "full"].includes(mode) || !Number.isInteger(cap) || cap < 1 || cap > 30000) {
    throw new Error("A GitHub secret, pilot or full mode, and a credit cap from 1 to 30,000 are required.");
  }
  const ids = new Set(audit.lines.map(line => line.id));
  if (audit.summary.selected !== 458 || ids.size !== audit.lines.length) throw new Error("V1 registry count or ID uniqueness changed.");
  const queue = [];
  let priorCredits = 0;
  for (const line of audit.lines) {
    const { id, path, speaker, subtitle, taggedText, voiceId } = line;
    if (!/^VEX-(?:(?:ALT|EXP)-)?\d+$/.test(id) || !voiceId || !taggedText) throw new Error("Invalid registry row " + id);
    const existing = approved.get(id) ?? production.get(id);
    if (existing) {
      if (existing.actual_path !== path || existing.character !== speaker || existing.subtitle !== subtitle ||
          existing.tagged_text !== taggedText || existing.voice_id !== voiceId || existing.model !== model ||
          sha256(await readFile(path)) !== existing.sha256) throw new Error("Existing recording disagrees with the registry for " + id);
      if (production.has(id)) {
        const cost = existing.reserved_credits;
        if (!Number.isInteger(cost) || cost < 1) throw new Error("Missing prior credit reservation for " + id);
        priorCredits += cost;
      }
      continue;
    }
    const exists = await stat(path).then(() => true, error => {
      if (error.code !== "ENOENT") throw error;
      return false;
    });
    if (exists) throw new Error("Untracked recording already exists for " + id);
    queue.push(line);
  }
  if (production.size + approved.size + queue.length !== audit.lines.length) throw new Error("Manifest IDs do not match the selected registry.");
  if (mode === "full" && priorCredits === 0) throw new Error("Archive and review the pilot before running full production.");
  const [models, subscription] = await Promise.all([
    request("/models").then(res => res.json()),
    request("/user/subscription").then(res => res.json()),
  ]);
  const available = models.find(item => item.model_id === model && item.can_do_text_to_speech);
  const factor = available?.token_cost_factor ?? available?.model_rates?.character_cost_multiplier;
  if (!Number.isFinite(factor) || factor <= 0) throw new Error("Current account does not report a usable Eleven v4 API rate.");
  const remaining = subscription.character_limit - subscription.character_count;
  const work = mode === "pilot" ? queue.slice(0, 3) : queue;
  const costFor = line => Math.ceil(Array.from(line.taggedText).length * factor);
  report.prior_credits = priorCredits;
  report.account_rate = factor;
  report.estimated_credits = work.reduce((sum, line) => sum + costFor(line), 0);
  if (!Number.isFinite(remaining) || report.estimated_credits > remaining ||
      priorCredits + report.estimated_credits > cap) throw new Error("Selected run exceeds the credit cap or available subscription allowance.");
  for (const line of work) {
    const { id, path, speaker, subtitle, taggedText, voiceId } = line;
    const cost = costFor(line);
    const attempt = { dialogue_id: id, reserved_credits: cost, status: "submitted" };
    report.requests.push(attempt);
    report.reserved_credits += cost;
    await save(join(out, "report.json"), report);
    const response = await request("/text-to-speech/" + encodeURIComponent(voiceId) + "?output_format=mp3_44100_128", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "audio/mpeg" },
      body: JSON.stringify({ text: taggedText, model_id: model }),
    });
    const requestId = response.headers.get("request-id");
    const historyId = response.headers.get("history-item-id");
    const billed = response.headers.get("character-cost");
    attempt.provider_request_id = requestId;
    attempt.provider_history_item_id = historyId;
    attempt.reported_credits = billed !== null && Number.isFinite(Number(billed)) ? Number(billed) : null;
    await save(join(out, "report.json"), report);
    const bytes = Buffer.from(await response.arrayBuffer());
    const audio = join(out, path);
    await mkdir(dirname(audio), { recursive: true });
    await writeFile(audio + ".part", bytes, { flag: "wx" });
    const probe = JSON.parse(execFileSync("ffprobe", [
      "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=codec_name:format=duration",
      "-of", "json", audio + ".part",
    ], { encoding: "utf8", timeout: 15000 }));
    const duration = Number(probe.format?.duration);
    if (probe.streams?.[0]?.codec_name !== "mp3" || !(duration > 0)) throw new Error("Unexpected audio format for " + id);
    execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-xerror", "-i", audio + ".part", "-f", "null", "-"], { timeout: 30000 });
    await rename(audio + ".part", audio);
    production.set(id, {
      dialogue_id: id, character: speaker, subtitle, tagged_text: taggedText, voice_id: voiceId, model,
      provider_source: "elevenlabs_api", provider_request_id: requestId, provider_history_item_id: historyId,
      actual_path: path, codec: "mp3", duration_seconds: duration, file_size_bytes: bytes.length, sha256: sha256(bytes),
      reserved_credits: cost, credits: attempt.reported_credits, v1_production: "Selected",
      v1_eligible: true, take: 1, performance_approved: false, runtime_status: "production_review_pending",
    });
    await save(join(out, manifestPath), { schema_version: 1, planet: "vexora", model, entries: [...production.values()] });
    attempt.status = "decoded";
    report.completed++;
    console.log(id + " decoded");
    if (attempt.reported_credits !== null && attempt.reported_credits > cost) {
      throw new Error("Provider billing exceeded the reservation. Reconcile before resuming.");
    }
  }
} catch (error) {
  report.error = error.message;
  process.exitCode = 1;
} finally {
  await save(join(out, "report.json"), report);
  console.log(JSON.stringify({ ...report, requests: undefined }, null, 2));
}
