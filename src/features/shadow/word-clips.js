import { isVowel } from "./phone-units.js";

const rate = 16000;

// 仅有音素峰值时，相邻峰的中点可能还在前一个词的长元音里（如 saw three）。
// 元音接清辅音时，若前 35 ms 内有明显能量下降，从下降处起播，给辅音峰留至少 30 ms。
function onset(audio, left, peak) {
  if (peak - left < 0.05) return left;
  const i = audio.phones?.findIndex((p) => p.time === peak);
  if (!(i > 0) || !isVowel(audio.phones[i - 1].phone) || !/^(θ|s|ʃ|f|t|k|p|tʃ)$/.test(audio.phones[i].phone))
    return left;
  const power = (time) => {
    const from = Math.round(time * rate);
    let total = 0;
    for (let j = from; j < from + 0.01 * rate; j++) total += audio.samples[j] ** 2;
    return total;
  };
  const threshold = power(left) * 0.09;
  for (let ms = 10; ms <= 35; ms += 5) {
    const time = left + ms / 1000;
    if (time > peak - 0.03) break;
    if (power(time) < threshold) return time;
  }
  return left;
}

// 两边独立定界。网页和电脑优先采用逐词模型的起止点，缺少词级时间时
// 使用实际音素峰值，包含被替换的音，不按示范时长推算用户的读音。
function ranges(audio, plan, times, side) {
  const duration = (audio?.samples?.length ?? 0) / rate;
  const ratings = audio?.ratings;
  const aligned = ratings?.length === plan.length && plan.every((p, i) => ratings[i]?.text === p.word);
  const raw = plan.map((_, i) => {
    const peaks = times?.[i]?.[side];
    const rating = aligned ? ratings[i] : null;
    if (rating?.omitted || (rating && rating.present_prob < 0.5)) return null;
    if (peaks && !peaks.length) return null;
    const timed = Number.isFinite(rating?.start) && Number.isFinite(rating.end) && rating.end > rating.start;
    const start = timed ? rating.start : peaks?.[0];
    const tail = side === "mine" && times?.[i]?.extraEnd;
    const end = timed ? Math.max(rating.end, tail || 0) : peaks?.at(-1);
    if (!(start >= 0 && end >= start && end <= duration + 0.025)) return null;
    // 逐词时段与实际音素完全错开时，不借用前后词的录音。
    if (timed && peaks && (peaks.at(-1) < start - 0.06 || peaks[0] > end + 0.06)) return null;
    return { start, end, timed };
  });
  return raw.map((span, i) => {
    if (!span) return null;
    const { start, end, timed } = span;
    const peaks = times?.[i]?.[side];
    const previous = raw.slice(0, i).findLast(Boolean);
    const next = raw.slice(i + 1).find(Boolean);
    if (previous?.end > start || next?.start < end) return null;
    // 为词首摩擦音和词尾爆破留余量。两个词之间只取一半间隙，停顿再长也不全部带入。
    const boundary = Math.max(0, start - 0.11, previous ? (previous.end + start) / 2 : 0);
    const left = !timed && previous ? onset(audio, boundary, start) : boundary;
    const right = Math.min(duration, end + 0.15, next ? (end + next.start) / 2 : duration);
    if (right - left < 0.055 || right - left > 3) return null;
    if (!timed && (!times[i].anchors || peaks.length < times[i].demo.length / 2)) return null;
    // 长停顿横跨词内时通常是对齐失效，宁可整句回听。
    if (audio.contour?.gaps?.some((gap) => gap.duration >= 0.5 && gap.start >= start && gap.end <= end))
      return null;
    return [left, right];
  });
}

export function wordClips(reference, recording, sounds) {
  const plan = reference?.plan || [];
  const times = sounds?.wordTimes;
  const demo = ranges(reference, plan, times, "demo");
  const mine = ranges(recording, plan, times, "mine");
  return plan.map((_, i) => (demo[i] && mine[i] ? { demo: demo[i], mine: mine[i] } : null));
}
