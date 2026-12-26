import { scoreTarget } from "./score-target.js";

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

export function wordScorer(engine) {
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
