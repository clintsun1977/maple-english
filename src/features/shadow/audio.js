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
  if (web && cached?.text === text) return cached.result;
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
    const result = { ...metrics, transcript, phones, plan, ratings };
    if (transcript && phones?.length && plan?.length) references.set(audio, { text, result });
    return result;
  }
  const [result, plan] = await Promise.all([
    hear(samples, signal).catch(() => null),
    fetchPlan(text, spoken, voice, signal).catch(() => []),
  ]);
  return { ...metrics, transcript: result?.text, phones: result?.phones, plan };
}

// 与服务端约定为 16 kHz 单声道、小端有符号 16 位 PCM。
export function encodePCM(samples) {
  const pcm = new DataView(new ArrayBuffer(samples.length * 2));
  samples.forEach((sample, i) => {
    const x = Math.max(-1, Math.min(1, sample));
    pcm.setInt16(i * 2, Math.round(x < 0 ? x * 32768 : x * 32767), true);
  });
  return pcm.buffer;
}

export async function hear(samples, signal, scorePlan) {
  // 停顿和用时已按原始录音统计。推理时跳过录音开始及自动停止前的静音。
  if (web) {
    const trimmed = trimSilence(samples, 16000);
    const result = await recognizeRecording(trimmed, signal, { scorePlan });
    // 音高、能量和停顿按原录音计时。将识别器的峰值帧还原到同一时间轴。
    const offset = (trimmed.byteOffset - samples.byteOffset) / samples.BYTES_PER_ELEMENT / 16000;
    for (const token of result.phones || []) token.time += offset;
    return result;
  }
  const response = await fetch("/api/listen", {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: encodePCM(samples),
    mode: "same-origin",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(45000)]),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "本地识别暂时不可用。");
  const heard = result.text?.trim().toLowerCase();
  return { text: heard, phones: result.phones };
}
