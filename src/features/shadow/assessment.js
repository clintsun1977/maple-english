import { compare } from "../speaking/score.js";
import { compareProsody } from "./prosody.js";
import { comparePhones } from "./phones.js";
import { checkCoverage } from "./word-coverage.js";

// 同时惩罚漏词和多读。单靠包含目标句不能通过整句练习。
function match(target, heard, minimum = 0) {
  const diff = compare(target, heard);
  const hits = diff.tOk.filter(Boolean).length;
  const size = Math.max(minimum, diff.T.length, diff.U.length, 1);
  return { ...diff, score: Math.round((100 * hits) / size) };
}

function canCalibrate(diff) {
  if (diff.score < 65) return false;
  // 只允许近似的转写（如 blue / blew 或把一个词拆成两个）。
  // 避免示范误识别成完全不同的词后，把说错的词也计为命中。
  const left = diff.T.filter((_, i) => !diff.tOk[i])
    .map((t) => t.norm)
    .join("");
  const right = diff.U.filter((_, i) => !diff.uOk[i])
    .map((t) => t.norm)
    .join("");
  if (!left || !right || Math.abs(left.length - right.length) > 3) return false;
  return left.slice(0, 2) === right.slice(0, 2) || left.slice(-2) === right.slice(-2);
}

export function matchWords(text, spoken, heard, baseline, evidence = [], aligned = false) {
  // 只在教材标明读法时接受专名的同音转写。
  const normalize = (s) => (text.includes("CASI") ? s.replace(/\b[ck]ass(?:y|ie?)\b/gi, "CASI") : s);
  const direct = match(text, normalize(heard));
  // 单词同音异拼、短句连同示范一起被转写器误听时，只有完整、独立的音素证据才能复核。
  // 转写和示范不同且整句无文本线索时仍保留待复测，避免猜回无关的句子。
  const sameTranscript =
    baseline && normalize(heard).trim().toLowerCase() === normalize(baseline).trim().toLowerCase();
  const allowAudio =
    aligned &&
    (direct.T.length === 1 || sameTranscript) &&
    direct.U.length > 0 &&
    direct.U.length <= direct.T.length;
  const alternate = spoken !== text ? match(spoken, heard) : direct;
  const best = alternate.score > direct.score ? alternate : direct;
  let result = checkCoverage(best, best === direct ? evidence : [], allowAudio);
  // 即使拼读版转写命中较多，仍要尝试按原句的词序核对音素。
  if (best !== direct && evidence.length) {
    const original = checkCoverage(direct, evidence, allowAudio);
    if (original.score > result.score) result = original;
  }
  // 示范的识别结果也会有拼写偏差。参考句必须与教材大部分相符，
  // 且不得因示范漏掉短词而缩小分母。
  if (baseline && result.score < 100 && best.T.length >= 4) {
    const ref = normalize(baseline);
    if (canCalibrate(match(text, ref)) || canCalibrate(match(spoken, baseline))) {
      const againstDemo = match(ref, normalize(heard), direct.T.length);
      if (againstDemo.score > result.score && !result.extra.length && !result.missing) {
        result.calibrated = true;
        result.score = againstDemo.score;
        result.incomplete = result.score < 90;
        if (!result.incomplete) result.chunk = "";
      }
    }
  }
  return { calibrated: false, ...result };
}

export function assess({ text, spoken, heard, reference, recording, shortUtterance = false }) {
  const sounds = comparePhones(
    reference?.phones,
    recording.phones,
    reference?.plan,
    reference?.ratings,
    recording.ratings,
    { heard, demo: reference?.transcript, shortUtterance },
  );
  const words = matchWords(
    text,
    spoken,
    heard,
    reference?.transcript,
    sounds?.evidence,
    sounds?.completeAudio,
  );
  const rhythm = compareProsody(
    reference,
    recording,
    sounds?.alignment,
    text,
    sounds?.review,
    sounds?.evidence,
  );
  const complete = !words.incomplete;
  const review = sounds?.score >= 85 && words.score < 60;
  const passed = !review && complete && rhythm.similar && !!sounds?.passed;
  let tip = rhythm.tip;
  if (!complete && words.chunk) {
    tip = `「${words.chunk}」附近没听清。先慢听这一段，连起来读两遍，再放回整句。`;
  } else if (!complete && words.extra.length) {
    tip = `识别结果多了「${words.extra.slice(0, 3).join(" ")}」。听听自己的录音，再试着一口气读完。`;
  } else if (!reference) {
    tip = "词句已匹配。未取得示范音频，请检查本机朗读服务，重播示范后再试。";
  }
  if (complete && reference && !sounds)
    tip = shortUtterance
      ? "这个词的发音信号不足，暂时无法评分。请靠近麦克风再读一次，也可以放到例句里练习。"
      : "音素信号不足，暂时不能判断发音。请靠近麦克风读完整句，并检查设置中的音素模型状态。";
  else if (sounds && !sounds.passed && words.score >= 60) {
    tip =
      sounds.issues.length || sounds.review?.focus.length
        ? "先练上面标出的音，再把这个词放回原句。"
        : "先慢听一遍，对照自己的录音，留意辅音和元音的差别。";
  }
  if (review) tip = "录音和示范的发音接近，但文字识别差异较大。先回听录音，再试一次。这次不计词句分。";
  return { ...words, chunk: review ? "" : words.chunk, review, rhythm, sounds, passed, tip };
}

export function updateHistory(history, result) {
  return {
    attempts: (Number(history?.attempts) || 0) + 1,
    last: result.review ? null : result.score,
    lastSounds: result.sounds?.score ?? null,
    best: Math.max(history?.best || 0, result.review ? 0 : result.score),
    passed: !!history?.passed || result.passed,
  };
}

// 仅构造 Claude 真正需要的文本和数字，录音与用户资料均不在此列。
export function coachInput({ text, heard, recording, reference, result, history, previous }) {
  return {
    text,
    heard,
    pace: result.rhythm.pace ? Number(result.rhythm.pace.toFixed(3)) : null,
    pauses: recording.pauses,
    referencePauses: reference?.pauses ?? null,
    ending: recording.ending,
    referenceEnding: reference?.ending ?? null,
    attempt: history.attempts,
    previousScore: previous?.last ?? null,
    score: result.score,
    ...(result.sounds
      ? { sounds: { score: result.sounds.score, issues: result.sounds.issues.filter((i) => i.expected) } }
      : {}),
  };
}
