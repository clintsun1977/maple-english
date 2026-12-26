import { modelDir } from "./asr-files.js";
import { retryTranscript } from "./asr-retry.js";

const RATE = 16000;
export const MAX_SAMPLES = RATE * 20;
let recognizer;
let pending = Promise.resolve();

async function loadRecognizer() {
  const { pipeline } = await import("@huggingface/transformers");
  return pipeline("automatic-speech-recognition", modelDir, {
    local_files_only: true,
    device: "cpu",
    dtype: "q8",
    session_options: { intraOpNumThreads: 4, interOpNumThreads: 1 },
  });
}

// 单通道 16 kHz。只从录音推断文字，不向模型提供参考句。
export async function transcribe(samples, signal) {
  signal.throwIfAborted();
  if (!(samples instanceof Float32Array) || samples.length > MAX_SAMPLES || !samples.every(Number.isFinite))
    throw new RangeError("录音格式错误。");
  if (samples.length < RATE / 10 || !samples.some((value) => Math.abs(value) > 0.001)) return "";

  // 限制同一时刻只有一个推理任务，已取消的排队任务不加载模型。
  const job = pending.then(async () => {
    signal.throwIfAborted();
    recognizer ??= await loadRecognizer();
    signal.throwIfAborted();
    const input = await recognizer.processor(samples);
    const { logits } = await recognizer.model(input);
    signal.throwIfAborted();
    // CTC 的空白符要保留到重复帧折叠后再移除，否则 keep 可能被解成 kep。
    const ids = Array.from(logits[0], ({ data }) => data.indexOf(Math.max(...data)));
    const text = recognizer.tokenizer
      .decode(ids)
      .replace(/<[^>]*>/g, "")
      .trim()
      .toLowerCase();
    return text || retryTranscript(input.input_values.data, signal);
  });
  pending = job.then(
    () => {},
    () => {},
  );
  return job;
}
