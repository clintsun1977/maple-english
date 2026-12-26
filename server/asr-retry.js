import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { decodeTranscript, labelsFor } from "../src/features/shadow/ctc.js";
import { modelDir } from "./asr-files.js";

// 部分 Windows 环境的原生推理会对有声录音返回全空白。
// 只在空转写时用另一种本地运行时复算同一份输入。不带原句，不另行下载模型。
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

export async function retryTranscript(normalized, signal) {
  signal.throwIfAborted();
  const { session, Tensor, labels } = (engine ??= await load());
  signal.throwIfAborted();
  const input = new Tensor("float32", normalized, [1, normalized.length]);
  const { logits } = await session.run({ input_values: input });
  signal.throwIfAborted();
  return decodeTranscript(logits, labels);
}
