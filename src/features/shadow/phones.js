import { dictionary } from "./phone-units.js";
import { reviewWords, corroborated } from "./word-review.js";
import { align, combineAliases, distance, key, vowel } from "./phone-alignment.js";
import { reportPhones } from "./phone-report.js";
import { contrastInContext } from "./contrast-review.js";

// 按单词在句中的位置统计，重复的词不能借用彼此的音。词典只负责定位，
// 真正比较的是示范和录音，不能用示范里没有发出来的音给录音加分。
function wordEvidence(plan, labels, reference, map, baseline, recording) {
  const words = plan.map(({ word }) => ({
    word,
    length: 0,
    anchors: 0,
    count: 0,
    hits: 0,
    consistent: 0,
    strong: 0,
    weight: 0,
  }));
  for (const [i, label] of labels.entries()) {
    if (!label) continue;
    const ref = reference[i],
      user = map[i],
      word = words[label.index];
    word.length = label.length;
    word.count++;
    const anchored = ref.confidence >= 0.55 && distance(ref, label) < 0.4;
    if (anchored) word.anchors++;
    if (!user) continue;
    const cost = distance(ref, user);
    // 独立识别器在示范中的弱音，可由学习者清楚读出的词典音复核。
    if ((cost < 0.4 || ref.confidence < 0.55) && (distance(label, user) < 0.4 || user.confidence < 0.55))
      word.consistent++;
    if (cost < 0.4) {
      // 弱读时两条录音的元音都可能置信度低。只给相近音部分权重，
      // 并且同一个词内必须另有可靠、可定位的音，不能仅凭弱音补分。
      const confident = ref.confidence >= 0.55 && user.confidence >= 0.55;
      if (confident && anchored) word.strong++;
      word.hits++;
      word.weight += (1 - cost) * (confident ? 1 : 0.5);
    }
  }
  return words.map(({ word, length, anchors, count, hits, strong, weight, consistent }, index) => {
    // 连读时同一辅音跨词只保留一帧。必须仍有强锚点、至少两个实测音、
    // 全部可定位的音都相容，并且两个逐词结果同时支持，才能复核词句分。
    if (
      strong &&
      count >= Math.max(2, length - 1) &&
      consistent === count &&
      baseline?.length === plan.length &&
      recording?.length === plan.length &&
      corroborated(word, baseline[index], recording[index])
    )
      return { word, credit: 1 };
    // null 表示示范定位不可靠；0 表示能定位，但录音中没有足够证据。
    if (!anchors || anchors < length / 2) return { word, credit: null };
    const supported = strong > 0 && hits >= Math.min(length, 2) && hits >= count / 2;
    return { word, credit: supported ? weight / count : 0 };
  });
}

// 孤立短词让自由识别器缺乏语境。仅当示范自身的逐词声学证据很强时，才用它
// 的实测发音峰值替代不可靠的示范定位。用户端仍从独立识别的音素序列判断。
function shortReference(reference, targets, demo, plan) {
  if (plan.length !== 1 || targets.length < 2 || targets.length > 6 || demo?.length !== 1) return reference;
  const word = demo[0];
  if (
    word.text !== plan[0].word ||
    word.omitted ||
    !(word.score >= 9 && word.present_prob >= 0.9) ||
    word.phones?.length !== targets.length ||
    align(targets, reference).score >= 85
  )
    return reference;
  if (
    !word.phones.every(
      (p, i) =>
        key(p.ipa) === key(targets[i].phone) &&
        p.prob >= 0.75 &&
        p.score >= 1.8 &&
        Number.isFinite(p.start) &&
        Number.isFinite(p.end),
    )
  )
    return reference;
  return word.phones.map((p, i) => ({
    phone: targets[i].phone,
    time: (p.start + p.end) / 2,
    confidence: p.prob,
  }));
}

export function comparePhones(reference, attempt, plan = [], baseline, recording, transcripts) {
  if (!reference?.length || !attempt?.length) return null;
  const targets = dictionary(plan);
  reference = shortReference(reference.map(combineAliases), targets, baseline, plan);
  attempt = attempt.map(combineAliases);
  // I、a 这类单音素词没有第二个音可交叉复核。仅在单词跟读中要求两边
  // 各自独立、清晰地识别出词典里的同一个元音，不接受近似音或漏读其他音。
  const single = transcripts?.shortUtterance && plan.length === 1 && targets.length === 1;
  function reliable(sequence) {
    if (single) {
      const [token] = sequence;
      return (
        sequence.length === 1 &&
        vowel(token.phone) &&
        key(token.phone) === key(targets[0].phone) &&
        token.confidence >= 0.85 &&
        !(token.alternativeConfidence > 0.15)
      );
    }
    return sequence.filter((p) => p.confidence >= 0.55).length >= Math.max(2, sequence.length * 0.45);
  }
  if (!reliable(reference) || !reliable(attempt)) return null;
  const { score, map } = align(reference, attempt);
  const labels = align(reference, targets);
  // 总分不能掩盖一处明确的关键音差异。低把握的差异仅供回听。
  const evidence =
    score >= 60 && labels.score >= 60
      ? wordEvidence(plan, labels.map, reference, map, baseline, recording)
      : [];
  const matched = new Set(map);
  const extra = attempt.filter((p) => !matched.has(p));
  // 一帧低置信度的清辅音可能是换气声。元音、连续多音或清晰的插入仍需复核多读。
  const inserted = extra.length > 1 || extra.some((p) => vowel(p.phone) || p.confidence >= 0.55);
  const review = reviewWords(evidence, plan, baseline, recording, inserted);
  const alignment = [];
  // 听对比时还需要读错的音，不能只截取下面用于节奏分析的正确音素。
  const wordTimes = plan.map(() => ({ demo: [], mine: [], anchors: 0 }));
  for (const [i, label] of labels.map.entries()) {
    if (!label) continue;
    const ref = reference[i],
      user = map[i];
    const times = wordTimes[label.index];
    if (Number.isFinite(ref.time)) times.demo.push(ref.time);
    if (Number.isFinite(user?.time)) times.mine.push(user.time);
    if (!user || !Number.isFinite(ref.time) || !Number.isFinite(user.time)) continue;
    if (ref.confidence < 0.55 || user.confidence < 0.55) continue;
    if (distance(ref, label) > 0.2 || distance(ref, user) > 0.2) continue;
    times.anchors++;
    if (!evidence[label.index]?.credit) continue;
    alignment.push({ ...label, refTime: ref.time, userTime: user.time });
  }
  const { scoreAdjustment, ...report } = reportPhones({
    contrast: contrastInContext(plan, transcripts?.heard, transcripts?.demo),
    score,
    reference,
    attempt,
    targets,
    labels,
    map,
    plan,
    baseline,
    recording,
    review,
    evidence,
    wordTimes,
    extra,
  });
  // 短词里一个弱元音便会显著拉低平均分。两份声音逐音一致且被逐词模型
  // 独立复核后才恢复词句分，不影响音素分，不弥补漏音和多音。
  const completeAudio =
    !single &&
    score >= 95 &&
    !inserted &&
    map.every(Boolean) &&
    !report.problemIndices.length &&
    evidence.length > 0 &&
    evidence.every((item) => item.credit >= 0.7 && !item.focus && !item.omitted);
  const adjusted = Math.max(0, Math.min(100, score + scoreAdjustment));
  return {
    score: adjusted,
    ...report,
    completeAudio,
    alignment,
    wordTimes,
    review,
    passed: adjusted >= 85 && !report.problemIndices.length,
    evidence,
  };
}
