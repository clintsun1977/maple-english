import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { MAX_SAMPLES } from "./asr.js";
import { modelDir } from "./phones-files.js";
import { decodePhones, labelsFor } from "../src/features/shadow/ctc.js";

export { decodePhones };

let recognizer;
let queue = Promise.resolve();

async function loadRecognizer() {
  const { InferenceSession, Tensor } = await import("onnxruntime-node");
  const vocab = JSON.parse(await readFile(resolve(modelDir, "vocab.json"), "utf8"));
  const labels = labelsFor(vocab);
  const session = await InferenceSession.create(resolve(modelDir, "phonemes_int8.onnx"), {
    executionProviders: ["cpu"],
    intraOpNumThreads: 4,
    interOpNumThreads: 1,
    enableCpuMemArena: false,
    enableMemPattern: false,
  });
  return { session, Tensor, labels };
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
