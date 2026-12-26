import { scoreTranscript } from "../shadow/audio.js";
import { articulationTip } from "../shadow/articulation.js";
import { align, combineAliases, distance, key, pairs } from "../shadow/phone-alignment.js";
import { dictionary } from "../shadow/phone-units.js";

// 没有固定台词时，转写也可能猜错单词。只提示常见易混音，保留弱读、连读和口音差异。
const contrasts = pairs("θ/s θ/f θ/t ð/d ð/z ð/v s/ʃ ʃ/tʃ ɹ/l l/n v/w v/f z/s ɪ/i ʊ/u ɛ/æ ɪ/ɛ æ/ʌ n/ŋ");

function feedback(cells, rating, nextPhone) {
  if (cells.length < 3 || /^(the|to|of|for|and|or|a|an|at|as|that|than|them|this|it)$/i.test(rating.text))
    return;
  // 单词内同一位置、同一时段，独立音素识别与目标对齐模型都要支持该差异。
  if (rating.phones?.length === cells.length) {
    for (const [i, { label, heard }] of cells.entries()) {
      const target = rating.phones[i];
      if (key(target.ipa) !== key(label.phone) || !(target.score < 1.45)) continue;
      if (!(target.score < 1 || rating.sounds_prob < 0.25)) continue;
      if (!cells[i - 1]?.anchor && !cells[i + 1]?.anchor) continue;
      if (!heard) {
        // 只提示证据清楚的词尾，避免把自然的不完全爆破当成漏音。
        if (
          i === cells.length - 1 &&
          /^[szθfvŋʃ]$/.test(label.phone) &&
          key(label.phone) !== key(nextPhone) &&
          target.score < 1.1 &&
          rating.sounds_prob < 0.2 &&
          cells.slice(0, -1).every((cell) => cell.anchor)
        )
          return `词尾 /${label.phone}/ 没听清。${articulationTip(label.phone)}`;
        continue;
      }
      if (
        heard.confidence >= 0.8 &&
        !(heard.alternativeConfidence > 0.12) &&
        heard.time >= target.start - 0.06 &&
        heard.time <= target.end + 0.06 &&
        contrasts.has(key(label.phone) + "/" + key(heard.phone))
      )
        return `/${label.phone}/ 听起来有点像 /${heard.phone}/。${articulationTip(label.phone, heard.phone)}`;
    }
  }
  const vowels = cells.filter(({ label }) => label.nucleus);
  const primary = vowels.find(({ label }) => label.nucleus === label.primary);
  if (
    primary &&
    vowels.length >= 2 &&
    vowels.every((cell) => cell.anchor) &&
    rating.score >= 8 &&
    Number.isFinite(rating.stress_prob) &&
    rating.stress_prob <= 0.15
  )
    return `重音可能偏了。慢听这个词，试着突出第 ${primary.label.nucleus} 个元音 /${primary.label.phone}/。`;
}

function review(phones, { plan, ratings }, duration) {
  const result = { checked: 0, issues: [] };
  if (!plan?.length || plan.length !== ratings?.length) return result;
  const targets = dictionary(plan);
  const { score, map } = align(targets, phones.map(combineAliases));
  // 转写与录音相差太大时，强行逐词对齐无法说明用户实际说了什么。
  if (score < 55) return result;
  const groups = plan.map(() => []);
  for (const [i, label] of targets.entries()) {
    const heard = map[i];
    const rating = ratings[label.index];
    const anchor =
      heard?.confidence >= 0.55 &&
      distance(label, heard) < 0.4 &&
      heard.time >= rating.start - 0.06 &&
      heard.time <= rating.end + 0.06;
    groups[label.index].push({ label, heard, anchor });
  }
  for (const [index, cells] of groups.entries()) {
    const { word } = plan[index];
    const rating = ratings[index];
    if (rating.text !== word || rating.omitted || !(rating.present_prob >= 0.85)) continue;
    if (!(rating.start >= 0 && rating.end > rating.start && rating.end <= duration + 0.025)) continue;
    if (cells.filter((cell) => cell.anchor).length < Math.max(2, cells.length / 2)) continue;
    // 连读时相邻的两个同音可能共用一次发音，例如 cats sleep 的 /s/。
    const tip = feedback(cells, rating, groups[index + 1]?.[0]?.label.phone);
    if (!tip && !(rating.score >= 8)) continue;
    result.checked++;
    if (!tip || result.issues.length >= 3) continue;
    const start = Math.max(0, rating.start - 0.08, ratings[index - 1]?.end ?? 0);
    const end = Math.min(duration, rating.end + 0.12, ratings[index + 1]?.start ?? duration);
    const timed = start <= rating.start && end >= rating.end && end - start >= 0.055 && end - start <= 3;
    result.issues.push({ word, tip, ...(timed ? { start, end } : {}) });
  }
  return result;
}

export async function checkSounds(samples, analysis, transcript, voice, signal) {
  signal.throwIfAborted();
  const unavailable = { checked: 0, issues: [] };
  if (!analysis?.phones?.length || !transcript?.trim() || transcript.length > 500) return unavailable;
  try {
    const scored = await scoreTranscript(samples, transcript, voice, signal);
    signal.throwIfAborted();
    return review(analysis.phones, scored, samples.length / 16000);
  } catch {
    // 设备内存或模型不足时仍可看答题内容；取消则不能在下一题显示旧结果。
    signal.throwIfAborted();
    return unavailable;
  }
}
