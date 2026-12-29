import { progress as profile } from "../core/store.js";
import { wordLines } from "../../server/word-lines.js";
import { readCached, saveSound } from "./voice-cache.js";
import { prepareClips, installRecordings, readRecording, voiceSetupMB } from "./recordings.js";

// 一次只合成一句。点播和跟读示范优先，翻卡不会积压一串推理。
const asset = (name) => new URL("./web-voice/" + name, document.baseURI);
let worker, ready, running, timer;
let canRelease = false;
let foreground = 0;
const waiting = [];
let progress = "正在准备示范音频…";

export function webProgress() {
  return progress;
}

// 跟读的两个大模型即将加载。只回收已缓存、没有任务的合成器，示范音频仍可播放。
export function releaseIdleVoice() {
  if (!canRelease || !ready || running || waiting.length) return;
  worker.terminate();
  worker = undefined;
  ready = canRelease = false;
}

function status(message) {
  progress = message;
  const busy = document.querySelector("#speechBusy");
  if (!busy.hidden) busy.textContent = message;
  setupNote(message);
}

function setupNote(message) {
  document.querySelector("#speechNote").textContent = message;
  const home = document.querySelector("#voiceSetup");
  home.hidden = false;
  home.textContent = message;
}

async function finishSetup(activeWorker, cached) {
  if (!cached) {
    setupNote("Kokoro 已就绪 · 浏览器未能保存模型，下次打开可能需要重新下载。");
    return;
  }
  setupNote("Kokoro 已就绪 · 正在准备课程示范，可边听边练。");
  const saved = await installRecordings().catch(() => false);
  if (worker !== activeWorker || !ready) return;
  canRelease = true;
  setupNote(
    saved
      ? "Kokoro 已就绪 · 模型和课程示范已保存在这台设备。"
      : "Kokoro 已就绪 · 模型已保存在这台设备。课程示范将按需加载。",
  );
}

function fail(error) {
  clearTimeout(timer);
  worker?.terminate();
  worker = undefined;
  ready = canRelease = false;
  status("模型暂未就绪。可先听已准备好的示范，联网后点其他词句重试。");
  running?.reject(error);
  running = undefined;
  for (const job of waiting.splice(0)) job.reject(error);
}

function processNext() {
  if (!ready || running) return;
  while (waiting.length) {
    // 点播查缓存也是异步的。等它确认是否需要推理，再启动下一条预热。
    if (waiting[0].warm && foreground) return;
    const job = waiting.shift();
    if (!job.signals.some((s) => !s.aborted)) {
      job.reject(new DOMException("已取消", "AbortError"));
      continue;
    }
    running = job;
    timer = setTimeout(() => fail(new Error("语音合成超时")), 60000);
    worker.postMessage({ text: job.text, syllable: job.syllable, wordIpa: job.wordIpa, voice: job.voice });
    break;
  }
}

function startWorker() {
  if (worker) return;
  status("正在检查本机语音模型… 可以先听双人考场示范。");
  try {
    // 新消息可传单音节，避免复用只接受文本的旧版脚本。模型缓存仍按原版本读取。
    worker = new Worker(asset("worker.js?v=3"), { type: "module" });
    timer = setTimeout(() => fail(new Error("语音模型下载超时")), 300000);
    worker.onerror = () => fail(new Error("语音模型加载失败"));
    worker.onmessage = ({ data }) => {
      if (data.type === "failed") return fail(new Error(data.message));
      if (data.type === "progress") {
        status(
          data.percent === 100
            ? "正在启动 Kokoro…"
            : `首次配置约 ${voiceSetupMB} MB · 模型已下载 ${data.percent}%，可先听课程示范。`,
        );
        return;
      }
      clearTimeout(timer);
      if (data.type === "ready") {
        ready = true;
        progress = "正在合成语音…";
        const busy = document.querySelector("#speechBusy");
        if (!busy.hidden) busy.textContent = progress;
        finishSetup(worker, data.cached);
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

function synthesize(input, voice, signal, warm) {
  const { text, syllable, wordIpa } = typeof input === "string" ? { text: input } : input;
  const same = (job) =>
    job && job.text === text && job.syllable === syllable && job.wordIpa === wordIpa && job.voice === voice;
  const existing = same(running) ? running : waiting.find(same);
  if (existing) {
    existing.signals.push(signal);
    // 点中了排队中的词，直接把它提到队首，复用计算结果。
    if (!warm && existing !== running) {
      existing.warm = false;
      waiting.splice(waiting.indexOf(existing), 1);
      waiting.unshift(existing);
      processNext();
    }
    return existing.result;
  }
  for (const job of waiting.slice()) {
    if (job.signals.every((s) => s.aborted)) {
      waiting.splice(waiting.indexOf(job), 1);
      job.reject(new DOMException("已取消", "AbortError"));
    }
  }
  const job = { text, syllable, wordIpa, voice, warm, signals: [signal] };
  job.result = new Promise((resolve, reject) => Object.assign(job, { resolve, reject }));
  if (warm) waiting.push(job);
  else waiting.unshift(job);
  startWorker();
  processNext();
  return job.result;
}

export function prepareWebVoice() {
  prepareClips();
  // 让首屏和第一段示范优先，模型无需等到第一次点播才开始准备。
  setTimeout(startWorker, 350);
}

export async function webAudio(input, voice, signal, prefetch) {
  // 音节直接按音素合成，只在当前标签页缓存，不查整词录音。
  if (input.syllable) return synthesize(input, voice, signal, false);
  const warm = prefetch === true || prefetch === "recorded";
  if (!warm) foreground++;
  try {
    return await loadAudio(input, voice, signal, prefetch);
  } finally {
    if (!warm) {
      foreground--;
      processNext();
    }
  }
}

async function loadAudio(text, voice, signal, prefetch) {
  // 自定义词和例句只放在标签页内存，教材音频在复习时可直接取用。
  const custom = profile.custom.some(
    (w) => w.w === text || w.ex === text || (Array.isArray(w.senses) && w.senses.some((s) => s?.ex === text)),
  );
  const corrected = wordLines.has(text);
  const key = JSON.stringify([corrected ? "kokoro-pos-v1" : "kokoro-v1-q8", voice, text]);
  // 按拼写索引的课程录音不能区分同形词的重音。指定音标时只查音标对应的缓存。
  const clip = await readRecording(voice, text, signal, prefetch);
  signal.throwIfAborted();
  if (clip?.size) return clip;
  const saved = !custom && (await readCached("sounds", key));
  signal.throwIfAborted();
  if (saved?.bytes?.byteLength) return new Blob([saved.bytes], { type: saved.type });
  if (prefetch === "recorded") return;
  const audio = await synthesize(text, voice, signal, prefetch === true);
  if (!custom && !signal.aborted) saveSound(key, audio).catch(() => {});
  return audio;
}
