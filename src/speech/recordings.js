/* global MAPLE_RECORDINGS */
import { readCached, saveModel } from "./voice-cache.js";
import { clipKey } from "./voices.js";

const pack = typeof MAPLE_RECORDINGS === "undefined" ? null : MAPLE_RECORDINGS;
const path = pack ? "./web-voice/clips" : "./server/recordings";
const course = pack && "./web-voice/course-" + pack.version;
const requests = new Map();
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
  // 翻卡会取消上一次播放，但下一次点播仍可接手同一个小文件请求。
  if (requests.has(file)) return requests.get(file);
  if (prefetch && requests.size >= 6) return;
  const request = fetch(new URL(path + "/" + file, document.baseURI), {
    mode: "same-origin",
    signal: AbortSignal.timeout(4000),
  })
    .then((res) => (res.ok ? res.blob() : null))
    .catch(() => null)
    .finally(() => requests.delete(file));
  requests.set(file, request);
  return request;
}
