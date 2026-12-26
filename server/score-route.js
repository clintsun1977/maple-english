import { decodePcm, MAX_BYTES, pcmRoute } from "./pcm-route.js";
import { installed } from "./scorer-files.js";
import { scoreWords } from "./score-words.js";

const maxPlan = 16 * 1024;

// 仅逐词复核接口接收词典计划。首行是 UTF-8 JSON，换行后是裸 PCM16，转写接口仍只收音频。
function parse(bytes) {
  const newline = bytes.indexOf(10);
  if (newline < 1 || newline > maxPlan) throw new Error();
  const plan = JSON.parse(bytes.toString("utf8", 0, newline));
  if (!Array.isArray(plan) || !plan.length || plan.length > 120) throw new Error();
  for (const { word, ipa, primary } of plan) {
    if (
      typeof word !== "string" ||
      word.length > 500 ||
      !/^[\p{Script=Latin}0-9’'.-]+$/u.test(word) ||
      typeof ipa !== "string" ||
      !ipa.length ||
      ipa.length > 512 ||
      (primary !== undefined && (!Number.isInteger(primary) || primary < 1 || primary > ipa.length))
    )
      throw new Error();
  }
  const samples = decodePcm(bytes.subarray(newline + 1));
  if (samples.length < 1600) throw new Error();
  return { samples, plan };
}

export function scoreRoute({ available = installed, score = scoreWords } = {}) {
  return pcmRoute({
    path: "/api/score-words",
    available,
    status: (enabled) => ({ enabled }),
    parse,
    maxBytes: MAX_BYTES + maxPlan + 1,
    async run({ samples, plan }, signal, stopped) {
      const ratings = await Promise.race([score(samples, plan, signal), stopped]);
      return { ratings: ratings ?? null };
    },
  });
}
