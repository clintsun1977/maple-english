/* global MAPLE_RECORDINGS */
import { readCached, saveModel } from "./voice-cache.js";
import { clipKey } from "./voices.js";

const pack = typeof MAPLE_RECORDINGS === "undefined" ? null : MAPLE_RECORDINGS;
// Kokoro 和运行库约 105 MB。课程示范随词库扩充，以本次构建的实际字节数估算。
export const voiceSetupMB = 105 + Math.round((pack?.length || 0) / 1_000_000);
const path = pack ? "./web-voice/clips" : "./server/recordings";
const course = pack && "./web-voice/course-" + pack.version;
const requests = new Map();
const recent = new Map();
let manifest,
  audio,
  installed = false;

async function loadIndex() {
  if (pack) {
    const cached = await readCached("models", "course");
    if (cached?.version === pack.version && cached.bytes?.byteLength === pack.length && cached.index) {
      audio = cached.bytes;
      installed = true;
      return cached.index;
    }
  }
  const url = new URL((course || path) + ".json", document.baseURI);
  const res = await fetch(url, { mode: "same-origin", signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error("示范音频清单不可用");
  return res.json();
}

export function prepareClips() {
  if (!manifest && new Audio().canPlayType("audio/mp4")) {
    manifest = loadIndex().catch(() => {
      manifest = undefined;
    });
  }
  return manifest;
}

export async function installRecordings() {
  const index = await prepareClips();
  if (!pack || !index) return false;
  if (installed) return true;
  const res = await fetch(new URL(course + ".bin", document.baseURI), {
    mode: "same-origin",
    priority: "low",
    signal: AbortSignal.timeout(180000),
  });
  if (!res.ok) return false;
  const bytes = await res.arrayBuffer();
  if (bytes.byteLength !== pack.length) return false;
  const saved = await saveModel("course", { version: pack.version, bytes, index });
  audio = bytes;
  recent.clear();
  installed = Boolean(saved);
  return installed;
}

export async function readRecording(voice, text, signal, prefetch) {
  const index = await prepareClips();
  signal.throwIfAborted();
  const key = clipKey(voice, text);
  if (!index || !Object.hasOwn(index, key)) return;
  const [file, start, end] = pack ? index[key] : [index[key]];
  if (typeof file !== "string" || !/^[a-f0-9]{16}\.m4a$/.test(file)) return;
  if (audio && start >= 0 && end > start && end <= audio.byteLength) {
    return new Blob([new Uint8Array(audio, start, end - start)], { type: "audio/mp4" });
  }
  // 翻卡会取消上一次播放。即使请求在两次点播之间完成，也保留最近的公开示范。
  if (recent.has(file)) return recent.get(file);
  if (requests.has(file)) return requests.get(file);
  if (prefetch && requests.size >= 6) return;
  const request = fetch(new URL(path + "/" + file, document.baseURI), {
    mode: "same-origin",
    signal: AbortSignal.timeout(4000),
  })
    .then((res) => (res.ok ? res.blob() : null))
    .then((clip) => {
      if (!audio && clip?.size) {
        recent.set(file, clip);
        if (recent.size > 32) recent.delete(recent.keys().next().value);
      }
      return clip;
    })
    .catch(() => null)
    .finally(() => requests.delete(file));
  requests.set(file, request);
  return request;
}
