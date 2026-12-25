import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { MAX_SAMPLES } from "./asr.js";
import { modelDir } from "./phones-files.js";

let recognizer;
let queue = Promise.resolve();

async function loadRecognizer() {
  const { InferenceSession, Tensor } = await import("onnxruntime-node");
  const vocab = JSON.parse(await readFile(resolve(modelDir, "vocab.json"), "utf8"));
  const labels = [];
  for (const [symbol, id] of Object.entries(vocab)) labels[id] = symbol;
  const session = await InferenceSession.create(resolve(modelDir, "phonemes_int8.onnx"), {
    executionProviders: ["cpu"],
    intraOpNumThreads: 4,
    interOpNumThreads: 1,
    enableCpuMemArena: false,
    enableMemPattern: false,
  });
  return { session, Tensor, labels };
}

// 0 为 CTC 空白，1–3 是特殊标记。相邻重复标签折叠，空白隔开的重复音保留。
// 置信度取同一段内最强一帧的 softmax，第二候选保留该帧的原始概率。
export function decodePhones({ data, dims }, labels) {
  const [batch, frames, width] = dims;
  if (batch !== 1 || width !== labels.length || frames * width !== data.length)
    throw new Error("音素模型和词表不匹配。");
  const result = [];
  let previous = -1;
  for (let i = 0; i < frames; i++) {
    const row = data.subarray(i * width, (i + 1) * width);
    let best = 0;
    for (let k = 0; k < width; k++) {
      if (!Number.isFinite(row[k])) throw new Error("无效的音素模型输出。");
      if (row[k] > row[best]) best = k;
    }
    const repeated = previous === best;
    previous = best;
    if (best < 4) continue;

    let denominator = 0;
    let second = -1;
    for (let k = 0; k < width; k++) {
      denominator += Math.exp(row[k] - row[best]);
      if (k >= 4 && k !== best && (second < 0 || row[k] > row[second])) second = k;
    }
    if (second < 0) throw new Error("音素词表没有其他候选。");
    const confidence = 1 / denominator;
    if (repeated && result.at(-1).confidence >= confidence) continue;
    // 卷积感受野 400 个采样点，步幅 320，以峰值帧的中心作为近似定位。
    const time = (320 * i + 200) / 16000;
    const token = {
      phone: labels[best],
      confidence,
      time,
      alternative: labels[second],
      alternativeConfidence: Math.exp(row[second] - row[best]) / denominator,
    };
    if (repeated) result[result.length - 1] = token;
    else result.push(token);
  }
  return result;
}

export async function recognizePhones(samples, signal) {
  signal.throwIfAborted();
  if (!(samples instanceof Float32Array) || samples.length > MAX_SAMPLES || !samples.every(Number.isFinite))
    throw new RangeError("录音格式错误。");
  if (samples.length < 1600 || !samples.some((x) => Math.abs(x) > 0.001)) return [];
  const job = queue.then(async () => {
    signal.throwIfAborted();
    recognizer ??= await loadRecognizer();
    signal.throwIfAborted();
    const { session, Tensor, labels } = recognizer;
    // 此 ONNX 图已对原始单声道 16 kHz 浮点信号做标准化。
    const audio = new Tensor("float32", samples, [1, samples.length]);
    const { logits } = await session.run({ audio });
    signal.throwIfAborted();
    return decodePhones(logits, labels);
  });
  queue = job.then(
    () => {},
    () => {},
  );
  return job;
}
