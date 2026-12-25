import { fetchAudio } from "../../speech/audio.js";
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

export async function analyzeReference(text, spoken, voice, signal) {
  const audio = await fetchAudio(spoken, voice, signal, "reference");
  const samples = await decodeSpeech(audio);
  signal.throwIfAborted();
  const metrics = analyzeSpeech(samples);
  if (!metrics.valid) return null;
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

export async function hear(samples, signal) {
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
