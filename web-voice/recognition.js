/* global MAPLE_ASR_VOCAB, MAPLE_PHONES_VOCAB */
import { InferenceSession, Tensor } from "onnxruntime-web/wasm";
import { decodePhones, decodeTranscript, labelsFor } from "../src/features/shadow/ctc.js";

// 与电脑版 Wav2Vec2FeatureExtractor 保持一致。音素模型内置标准化，必须保留原样本。
function normalized(samples) {
  const mean = samples.reduce((sum, value) => sum + value, 0) / samples.length;
  const variance = samples.reduce((sum, value) => sum + (value - mean) ** 2, 0) / samples.length;
  const scale = Math.sqrt(variance + 1e-7);
  return samples.map((value) => (value - mean) / scale);
}

export async function createRecognizer(kind, bytes) {
  if (kind !== "asr" && kind !== "phones") throw new Error("未知的语音模型。");
  const phones = kind === "phones";
  const labels = labelsFor(phones ? MAPLE_PHONES_VOCAB : MAPLE_ASR_VOCAB);
  const session = await InferenceSession.create(bytes, {
    executionProviders: ["wasm"],
    enableCpuMemArena: false,
    enableMemPattern: false,
  });
  // 单声道 16 kHz，只用录音本身识别文字或音素。
  async function recognize(samples) {
    if (!(samples instanceof Float32Array) || samples.length > 320000 || !samples.every(Number.isFinite))
      throw new RangeError("录音格式错误。");
    if (samples.length < 1600 || !samples.some((x) => Math.abs(x) > 0.001)) return phones ? [] : "";
    const input = new Tensor("float32", phones ? samples : normalized(samples), [1, samples.length]);
    const { logits } = await session.run(phones ? { audio: input } : { input_values: input });
    return phones ? decodePhones(logits, labels) : decodeTranscript(logits, labels);
  }
  recognize.release = () => session.release();
  return recognize;
}
