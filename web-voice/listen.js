/* global MAPLE_WASM */
import { env } from "onnxruntime-web/wasm";
import { cached, loadBytes, progress } from "./recognition-files.js";
import { createWordScorer } from "./scorer.js";
import { wordPlan } from "../src/features/shadow/word-plan.js";
import { createRecognizer } from "./recognition.js";
import { runtime } from "./runtime.js";

const wasm = env.wasm;
wasm.numThreads = 1;
wasm.proxy = false;
wasm.wasmPaths = { wasm: new URL(MAPLE_WASM, self.location.href).href };

async function loadModel(kind) {
  const bytes = await loadBytes(kind);
  progress(kind === "phones" ? "正在启动音素识别…" : "正在启动英文识别…");
  return createRecognizer(kind, bytes);
}

async function start() {
  const binary = await runtime();
  wasm.wasmBinary = binary.bytes;
  const phones = await loadModel("phones");
  wasm.wasmBinary = undefined;
  const transcribe = await loadModel("asr");
  // 分阶段启动，避免在平板上同时解包三个引擎。增强评分缺失时仍能跟读。
  const score = await createWordScorer().catch(() => null);
  self.postMessage({ type: "ready", cached: cached && Boolean(binary.saved), scoring: Boolean(score) });
  // 自由转写和音素识别均不传入目标文本。单词级辅助评分最后单独对齐。
  self.onmessage = async ({ data: { id, samples, reference, scorePlan, transcript } }) => {
    try {
      // 自由回答已经做过独立识别。校对后只重新对齐本人的用词，不重复跑两个识别模型。
      if (transcript) {
        const plan = score ? await wordPlan(transcript.text, transcript.text, transcript.british) : [];
        const ratings = score?.(samples, plan);
        self.postMessage({ type: "result", id, result: { plan, ratings } });
        return;
      }
      const text = await transcribe(samples);
      const sounds = await phones(samples);
      const plan = reference
        ? await wordPlan(reference.text, reference.spoken, reference.british)
        : undefined;
      const result = { text, phones: sounds, plan };
      const ratings = score?.(samples, reference ? plan : scorePlan);
      if (ratings) result.ratings = ratings;
      self.postMessage({ type: "result", id, result });
    } catch {
      self.postMessage({ type: "error", id, message: "暂时无法分析这段录音。请关闭其他标签页，再试一次。" });
    }
  };
}
start().catch((error) =>
  self.postMessage({
    type: "failed",
    message: /[\u4e00-\u9fff]/.test(error.message)
      ? error.message
      : "无法启动跟读模型。请关闭其他标签页，使用新版 Safari 或 Chrome 重试。",
  }),
);
