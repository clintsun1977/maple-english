import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { decodeTranscript, labelsFor, normalizeSpeech } from "../src/features/shadow/ctc.js";
import { trimSilence } from "../src/speech/trim.js";
import { modelDir } from "./asr-files.js";

// 部分 Windows 环境的原生推理会对有声录音返回全空白。
// 只在空转写时用另一种本地运行时复算原始录音。不带原句，不另行下载模型。
let engine;
async function load() {
  const { env, InferenceSession, Tensor } = await import("onnxruntime-web/wasm");
  env.wasm.numThreads = 1;
  const config = JSON.parse(await readFile(resolve(modelDir, "tokenizer.json"), "utf8"));
  const weights = await readFile(resolve(modelDir, "onnx/model_quantized.onnx"));
  const session = await InferenceSession.create(weights, {
    executionProviders: ["wasm"],
    enableCpuMemArena: false,
    enableMemPattern: false,
  });
  return { session, Tensor, labels: labelsFor(config.model.vocab) };
}

export async function reframeSpeech(samples, recognize) {
  // 重新分帧，避免原来的分帧和标准化同时影响两次判断。在开头留 150 ms、
  // 末尾留 200 ms 静音，只影响英文转写，不改动音素、重音或计时用的录音。
  const padded = new Float32Array(samples.length + 5600);
  padded.set(samples, 2400);
  const text = await recognize(padded);
  if (text || !samples.some((x) => Math.abs(x) > 0.002)) return text;

  // 短句被前后静音淹没时，保留起音和尾音，用同一模型只复核说话的部分。
  const speech = trimSilence(samples, 16000);
  return speech.length < samples.length && speech.length >= 1600 ? recognize(speech) : "";
}

export async function retryTranscript(samples, signal) {
  signal.throwIfAborted();
  const { session, Tensor, labels } = (engine ??= await load());
  return reframeSpeech(samples, async (frames) => {
    signal.throwIfAborted();
    const input = new Tensor("float32", normalizeSpeech(frames), [1, frames.length]);
    const { logits } = await session.run({ input_values: input });
    signal.throwIfAborted();
    return decodeTranscript(logits, labels);
  });
}
