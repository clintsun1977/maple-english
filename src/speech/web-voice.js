import { progress as profile } from "../core/store.js";
import { readCached, saveSound } from "./voice-cache.js";

// 一次只合成一句。明确点播优先，预热最多保留下一句，翻卡不会积压一串推理。
const asset = (name) => new URL("./web-voice/" + name, document.baseURI);
let worker, ready, running, timer;
const waiting = [];
let manifest;
let progress = "首次准备 Kokoro…";

export function webProgress() {
  return progress;
}

function status(message) {
  progress = message;
  const busy = document.querySelector("#speechBusy");
  if (!busy.hidden) busy.textContent = message;
  document.querySelector("#speechNote").textContent = ready
    ? "Kokoro 已就绪 · 语音在这台设备上合成。"
    : message;
}

function fail(error) {
  clearTimeout(timer);
  worker?.terminate();
  worker = undefined;
  ready = false;
  status("Kokoro 暂未就绪，请检查网络后再点发音。");
  running?.reject(error);
  running = undefined;
  for (const job of waiting.splice(0)) job.reject(error);
}

function processNext() {
  if (!ready || running) return;
  while (waiting.length) {
    const job = waiting.shift();
    if (!job.signals.some((s) => !s.aborted)) {
      job.reject(new DOMException("已取消", "AbortError"));
      continue;
    }
    running = job;
    timer = setTimeout(() => fail(new Error("语音合成超时")), 60000);
    worker.postMessage({ text: job.text, voice: job.voice });
    break;
  }
}

function startWorker() {
  if (worker) return;
  status("正在准备 Kokoro…");
  try {
    worker = new Worker(asset("worker.js"), { type: "module" });
    timer = setTimeout(() => fail(new Error("语音模型下载超时")), 300000);
    worker.onerror = () => fail(new Error("语音模型加载失败"));
    worker.onmessage = ({ data }) => {
      if (data.type === "failed") return fail(new Error(data.message));
      if (data.type === "progress") {
        status(data.percent === 100 ? "正在启动 Kokoro…" : "正在载入 Kokoro " + data.percent + "%");
        return;
      }
      clearTimeout(timer);
      if (data.type === "ready") {
        ready = true;
        status("正在合成语音…");
      } else {
        if (data.type === "audio") running.resolve(data.blob);
        else running.reject(new Error(data.message));
        running = undefined;
      }
      processNext();
    };
  } catch (error) {
    fail(error);
  }
}

function synthesize(text, voice, signal, prefetch) {
  const same = (job) => job && job.text === text && job.voice === voice;
  const existing = same(running) ? running : waiting.find(same);
  if (existing) {
    existing.signals.push(signal);
    return existing.result;
  }
  for (const job of waiting.slice()) {
    if (job.signals.every((s) => s.aborted)) {
      waiting.splice(waiting.indexOf(job), 1);
      job.reject(new DOMException("已取消", "AbortError"));
    }
  }
  const job = { text, voice, signals: [signal] };
  job.result = new Promise((resolve, reject) => Object.assign(job, { resolve, reject }));
  if (prefetch) waiting.push(job);
  else waiting.unshift(job);
  startWorker();
  processNext();
  return job.result;
}

async function staticClip(text, signal) {
  manifest ??= fetch(asset("clips.json"))
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  const clips = await manifest;
  if (!clips || !Object.hasOwn(clips, text)) return;
  const url = asset("clips/" + clips[text]);
  const res = await fetch(url, { signal, mode: "same-origin" });
  if (res.ok) return res.blob();
}

export async function webAudio(text, voice, signal, prefetch) {
  // 自定义词和例句只放在标签页内存，教材音频在复习时可直接取用。
  const custom = profile.custom.some((w) => w.w === text || w.ex === text);
  const key = JSON.stringify(["kokoro-v1-q8", voice, text]);
  const saved = !custom && (await readCached("sounds", key));
  signal.throwIfAborted();
  let clip;
  if (saved) clip = new Blob([saved.bytes], { type: saved.type });
  else if (voice === "af_bella") clip = await staticClip(text, signal).catch(() => null);
  signal.throwIfAborted();
  if (clip?.size) {
    // 先把首句交给播放器，再在后台启动完整模型。
    if (!prefetch && !worker) setTimeout(startWorker, 500);
  } else {
    clip = await synthesize(text, voice, signal, prefetch);
  }
  if (!saved && !custom && !signal.aborted) saveSound(key, clip).catch(() => {});
  return clip;
}
