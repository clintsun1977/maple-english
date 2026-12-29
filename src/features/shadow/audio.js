import { encodePCM } from "../../speech/wav.js";
import { recognizeRecording } from "./web-recognition.js";
import { fetchAudio } from "../../speech/audio.js";
import { trimSilence } from "../../speech/trim.js";
import { analyzeSpeech } from "./prosody.js";
import { selectedWordPlan } from "./phone-units.js";

export async function decodeSpeech(blob) {
  const decoder = new OfflineAudioContext(1, 1, 16000);
  const data = await decoder.decodeAudioData(await blob.arrayBuffer());
  return data.getChannelData(0).subarray(0, 320000);
}

async function fetchPlan(text, spoken, voice, signal) {
  // 示范和自主回答都会等待词典计划。限制辅助请求的等待时间，避免卡在分析中。
  const response = await fetch("/api/phonetics", {
    method: "POST",
    mode: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, spoken, british: /^b[fm]_/.test(voice) }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]),
  });
  if (!response.ok) return [];
  return response.json();
}

const web = import.meta.env?.MODE === "pages";
// 同一示范再次练习时复用已完成的音素分析。音频被清出内存后，结果也可一起回收。
const references = new WeakMap();
export async function analyzeReference(
  text,
  spoken,
  voice,
  signal,
  audioInput = spoken,
  shortUtterance = false,
) {
  const audio = await fetchAudio(audioInput, voice, signal, "reference");
  const cached = references.get(audio);
  if (cached?.text === text && cached.shortUtterance === shortUtterance && (web || cached.result.ratings))
    return cached.result;
  const samples = await decodeSpeech(audio);
  signal.throwIfAborted();
  const metrics = analyzeSpeech(samples, { shortUtterance });
  if (!metrics.valid) return null;
  const selected = selectedWordPlan(text, audioInput?.wordIpa);
  if (web) {
    const {
      text: transcript,
      phones,
      plan,
      ratings,
    } = await recognizeRecording(
      samples,
      signal,
      selected
        ? { scorePlan: selected }
        : {
            reference: { text, spoken, british: /^b[fm]_/.test(voice) },
          },
    );
    const result = { ...metrics, samples, transcript, phones, plan: selected || plan, ratings };
    if (transcript && phones?.length && result.plan?.length)
      references.set(audio, { text, result, shortUtterance });
    return result;
  }
  const planTask = selected || fetchPlan(text, spoken, voice, signal).catch(() => []);
  const analysis = await desktopHearing(samples, signal, planTask).catch(() => null);
  signal.throwIfAborted();
  const result = {
    ...metrics,
    samples,
    transcript: analysis?.text,
    phones: analysis?.phones,
    plan: await planTask,
    ratings: analysis?.ratings,
  };
  if (result.transcript && result.phones?.length && result.ratings)
    references.set(audio, { text, result, shortUtterance });
  return result;
}

export { encodePCM };

// 音高、能量、停顿和单词回放都使用原始录音的时间轴。不能把去除的开头静音算进第一个词。
export function restoreOffsets(result, offset) {
  if (!offset) return result;
  for (const token of result.phones || []) if (Number.isFinite(token.time)) token.time += offset;
  for (const word of result.ratings || []) {
    for (const span of [word, ...(word.phones || [])]) {
      if (Number.isFinite(span.start)) span.start += offset;
      if (Number.isFinite(span.end)) span.end += offset;
    }
  }
  return result;
}

async function onSpeech(samples, recognize) {
  // 两端的等待时间随设备和录音时机而变。让转写、音素和逐词模型看同一段声音，
  // 再将结果还原到原录音的时间轴，保留中间停顿和单词回听位置。
  const trimmed = trimSilence(samples, 16000);
  const result = await recognize(trimmed);
  const offset = (trimmed.byteOffset - samples.byteOffset) / samples.BYTES_PER_ELEMENT / 16000;
  return restoreOffsets(result, offset);
}

export async function hear(samples, signal, scorePlan) {
  return onSpeech(samples, (speech) =>
    web ? recognizeRecording(speech, signal, { scorePlan }) : desktopHearing(speech, signal, scorePlan),
  );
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
  return onSpeech(samples, async (speech) => {
    if (web)
      return recognizeRecording(speech, signal, {
        transcript: { text, british: /^b[fm]_/.test(voice) },
      });
    const plan = await fetchPlan(text, text, voice, signal);
    const ratings = await desktopScores(encodePCM(speech), signal, plan);
    return { plan, ratings };
  });
}

async function desktopScores(pcm, signal, planTask) {
  const plan = await planTask;
  if (!plan?.length || signal.aborted) return;
  const packet = new Blob([JSON.stringify(plan), "\n", pcm]);
  const result = await postAudio("/api/score-words", packet, signal, 15000);
  if (result.ratings?.length === plan.length) return result.ratings;
}

async function desktopHearing(samples, signal, planTask) {
  const pcm = encodePCM(samples);
  // 即使示范还在分析，独立转写也可立即开始。只在另一个本机请求中传递目标读音。
  const [result, ratings] = await Promise.all([
    postAudio("/api/listen", pcm, signal, 45000),
    desktopScores(pcm, signal, planTask).catch(() => undefined),
  ]);
  signal.throwIfAborted();
  return { text: result.text?.trim().toLowerCase(), phones: result.phones, ratings };
}
