import { loadBytes, progress } from "./recognition-files.js";
import { scoreTarget } from "./score-target.js";

// 不传 URL 给第三方模型加载器。WASM 和英语模型均取自本站已校验的分片。
async function loadEngine() {
  const source = new URL("./shadow/pronunciada-1.6.0/index.mjs", self.location.href).href;
  let timer;
  try {
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("评分程序加载超时")), 15000);
    });
    const { createScorer } = await Promise.race([import(/* @vite-ignore */ source), timeout]);
    const model = await loadBytes("acoustic");
    const bundle = await loadBytes("english");
    const binary = await loadBytes("scoringWasm");
    progress("正在启动单词发音与重音评分…");
    const url = URL.createObjectURL(new Blob([binary], { type: "application/wasm" }));
    try {
      return await createScorer({ lang: "en", model, bundle, locateFile: () => url });
    } finally {
      URL.revokeObjectURL(url);
    }
  } finally {
    clearTimeout(timer);
  }
}

function wordRating({ text, omitted, sounds_prob, present_prob, stress_prob, score, start, end, phones }) {
  return {
    text,
    omitted,
    sounds_prob,
    present_prob,
    stress_prob,
    score,
    start,
    end,
    phones: phones.map(({ ipa, prob, score, start, end }) => ({ ipa, prob, score, start, end })),
  };
}

export async function createWordScorer() {
  const engine = await loadEngine();
  return (samples, plan) => {
    try {
      const target = scoreTarget(plan);
      if (!target) return;
      const { words } = engine.score(samples, target);
      if (words.length === target.words.length) return words.map(wordRating);
    } catch {
      // 辅助引擎不支持此句或资源不足，使用独立转写和音素识别结果。
      return undefined;
    }
  };
}
