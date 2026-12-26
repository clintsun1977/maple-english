import { encodePCM } from "../../speech/wav.js";
import { recognizeRecording } from "./web-recognition.js";
import { fetchAudio } from "../../speech/audio.js";
import { trimSilence } from "../../speech/trim.js";
import { analyzeSpeech } from "./prosody.js";

export async function decodeSpeech(blob) {
  const decoder = new OfflineAudioContext(1, 1, 16000);
  const data = await decoder.decodeAudioData(await blob.arrayBuffer());
  return data.getChannelData(0).subarray(0, 320000);
}

async function fetchPlan(text, spoken, voice, signal) {
  const response = await fetch("/api/phonetics", {
    method: "POST",
    mode: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, spoken, british: /^b[fm]_/.test(voice) }),
    signal,
  });
  if (!response.ok) return [];
  return response.json();
}

const web = import.meta.env?.MODE === "pages";
// 同一示范再次练习时复用已完成的音素分析。音频被清出内存后，结果也可一起回收。
const references = new WeakMap();
export async function analyzeReference(text, spoken, voice, signal) {
  const audio = await fetchAudio(spoken, voice, signal, "reference");
  const cached = references.get(audio);
  if (cached?.text === text && (web || cached.result.ratings)) return cached.result;
  const samples = await decodeSpeech(audio);
  signal.throwIfAborted();
  const metrics = analyzeSpeech(samples);
  if (!metrics.valid) return null;
  if (web) {
    const {
      text: transcript,
      phones,
      plan,
      ratings,
    } = await recognizeRecording(samples, signal, {
      reference: { text, spoken, british: /^b[fm]_/.test(voice) },
    });
    const result = { ...metrics, samples, transcript, phones, plan, ratings };
    if (transcript && phones?.length && plan?.length) references.set(audio, { text, result });
    return result;
  }
  const planTask = fetchPlan(text, spoken, voice, signal).catch(() => []);
  const analysis = await desktopHearing(samples, signal, planTask, true).catch(() => null);
  signal.throwIfAborted();
  const result = {
    ...metrics,
    samples,
    transcript: analysis?.text,
    phones: analysis?.phones,
    plan: await planTask,
    ratings: analysis?.ratings,
  };
  if (result.transcript && result.phones?.length && result.ratings) references.set(audio, { text, result });
  return result;
}

export { encodePCM };

// 音高、能量、停顿和单词回放都使用原始录音的时间轴。不能把去除的开头静音算进第一个词。
export function restoreOffsets(result, offset) {
  if (!offset) return result;
  for (const token of result.phones || []) token.time += offset;
  for (const word of result.ratings || []) {
    for (const span of [word, ...(word.phones || [])]) {
      if (Number.isFinite(span.start)) span.start += offset;
      if (Number.isFinite(span.end)) span.end += offset;
    }
  }
  return result;
}

async function webHearing(samples, signal, options) {
  // 停顿和用时已按原始录音统计。推理时跳过录音开始及自动停止前的静音。
  const trimmed = trimSilence(samples, 16000);
  const result = await recognizeRecording(trimmed, signal, options);
  const offset = (trimmed.byteOffset - samples.byteOffset) / samples.BYTES_PER_ELEMENT / 16000;
  return restoreOffsets(result, offset);
}

export async function hear(samples, signal, scorePlan) {
  if (web) return webHearing(samples, signal, { scorePlan });
  return desktopHearing(samples, signal, scorePlan, false);
}

async function postAudio(path, body, signal, timeout) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body,
    mode: "same-origin",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(timeout)]),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "本地识别暂时不可用。");
  return result;
}

// 自由口试只对照自己说的英文。音素峰值仍来自先前的独立识别，不把校对文本传给转写器。
export async function scoreTranscript(samples, text, voice, signal) {
  signal.throwIfAborted();
  if (web) {
    return webHearing(samples, signal, {
      transcript: { text, british: /^b[fm]_/.test(voice) },
    });
  }
  const plan = await fetchPlan(text, text, voice, AbortSignal.any([signal, AbortSignal.timeout(15000)]));
  const ratings = await desktopScores(samples, encodePCM(samples), signal, plan, false);
  return { plan, ratings };
}

async function desktopScores(samples, pcm, signal, planTask, reference) {
  const plan = await planTask;
  if (!plan?.length || signal.aborted) return;
  const speech = reference ? samples : trimSilence(samples, 16000);
  const skip = (speech.byteOffset - samples.byteOffset) / samples.BYTES_PER_ELEMENT;
  const bytes = new Uint8Array(pcm, skip * 2, speech.length * 2);
  const packet = new Blob([JSON.stringify(plan), "\n", bytes]);
  const result = await postAudio("/api/score-words", packet, signal, 15000);
  if (result.ratings?.length === plan.length) return restoreOffsets(result, skip / 16000).ratings;
}

async function desktopHearing(samples, signal, planTask, reference) {
  const pcm = encodePCM(samples);
  // 即使示范还在分析，独立转写也可立即开始。只在另一个本机请求中传递目标读音。
  const [result, ratings] = await Promise.all([
    postAudio("/api/listen", pcm, signal, 45000),
    desktopScores(samples, pcm, signal, planTask, reference).catch(() => undefined),
  ]);
  signal.throwIfAborted();
  return { text: result.text?.trim().toLowerCase(), phones: result.phones, ratings };
}
