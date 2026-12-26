import { compareAccents } from "./accents.js";

// 16 kHz 单声道。每 20 ms 看一次能量，用相邻两帧估算声带振动频率。
const frame = 320;
const perSecond = 50;

function rms(samples, start) {
  let sum = 0,
    squares = 0;
  for (let i = start; i < start + frame; i++) {
    sum += samples[i];
    squares += samples[i] ** 2;
  }
  return Math.sqrt(Math.max(0, squares / frame - (sum / frame) ** 2));
}

// 降采样至 8 kHz 后做归一化自相关。选接近最强峰的第一个峰，降低倍频误判。
function pitch(samples, start) {
  const x = new Float32Array(frame);
  let mean = 0;
  for (let i = 0; i < frame; i++) {
    const idx = start + i * 2;
    x[i] = (samples[idx] + samples[idx + 1]) / 2;
    mean += x[i] / frame;
  }
  for (let i = 0; i < frame; i++) x[i] -= mean;
  const corr = new Float32Array(126);
  let peak = 0;
  for (let lag = 18; lag < corr.length; lag++) {
    let ab = 0,
      aa = 0,
      bb = 0;
    for (let j = lag; j < frame; j++) {
      const a = x[j],
        b = x[j - lag];
      ab += a * b;
      aa += a * a;
      bb += b * b;
    }
    corr[lag] = ab / Math.sqrt(aa * bb || 1);
    peak = Math.max(peak, corr[lag]);
  }
  for (let i = 19; i < corr.length - 1; i++) {
    if (corr[i] >= Math.max(0.65, peak * 0.9) && corr[i] > corr[i - 1] && corr[i] >= corr[i + 1]) {
      // 用峰顶邻点内插周期，减小高声线在相邻整数采样之间跳动产生的台阶。
      const step = (corr[i - 1] - corr[i + 1]) / (2 * (corr[i - 1] - 2 * corr[i] + corr[i + 1]));
      return 8000 / (i + step);
    }
  }
  return null;
}

function endingOf(hz, end) {
  // 只比较本人尾部一小段的相对变化。尾音太短、断开或音高跳变时不猜。
  const tail = [];
  let last = end,
    previous = end;
  for (let i = end; i >= 0 && i > last - 18; i--) {
    if (!hz[i]) continue;
    if (!tail.length) {
      if (end - i > 10) return null;
      last = i;
    } else if (previous - i > 5 || Math.abs(Math.log2(hz[i] / hz[previous])) > 0.4) break;
    tail.push(hz[i]);
    previous = i;
  }
  if (tail.length < 7) return null;
  const median = (three) => three.sort((a, b) => a - b)[1];
  const change = 12 * Math.log2(median(tail.slice(0, 3)) / median(tail.slice(-3)));
  if (Math.abs(change) > 9) return null;
  return change >= 2 ? "rise" : change <= -2 ? "fall" : "level";
}

export function analyzeSpeech(samples) {
  const invalid = { valid: false, duration: 0, pauses: 0, ending: null };
  const n = Math.floor(samples.length / frame);
  if (n < 10) return invalid;
  const energy = Array.from({ length: n }, (_, i) => rms(samples, i * frame));
  const sorted = [...energy].sort((a, b) => a - b);
  // 忽略少量突发响声，但不因录音前后等待时间长而忽略整句短语。
  const loud = sorted[n - 1 - Math.min(6, Math.floor(n * 0.03))],
    floor = sorted[Math.floor(n * 0.1)];
  if (loud < 0.004 || !energy.every(Number.isFinite)) return invalid;
  const gate = Math.max(0.002, loud * 0.06, Math.min(floor * 2, loud * 0.5));
  const raw = energy.map((v, i) =>
    v >= gate && i + 1 < n && energy[i + 1] >= gate ? pitch(samples, i * frame) : null,
  );
  // 孤立的单帧基频和夹在两个相近帧之间的突跳不用于判断重音，也不连入音高曲线。
  const hz = raw.map((value, i) => {
    const a = raw[i - 1],
      b = raw[i + 1];
    if (!value || (!a && !b)) return null;
    if (a && b && Math.abs(Math.log2(a / b)) < 0.1 && Math.abs(Math.log2(value / a)) > 0.5) return null;
    return value;
  });
  const voiced = hz.map((v, i) => v && (hz[i - 1] || hz[i + 1]));
  if (voiced.filter(Boolean).length < 5) return invalid;
  // 在有声段两端保留紧挨的清辅音，避免将远处的碰麦声算进整句时长。
  let start = voiced.findIndex(Boolean),
    end = voiced.findLastIndex(Boolean) + 1;
  for (let i = 0; i < 8 && energy[start - 1] >= gate; i++) start--;
  for (let i = 0; i < 8 && energy[end + 1] >= gate; i++) end++;
  if (end - start + 1 < 10) return invalid;
  let pauses = 0,
    last = start;
  const gaps = [];
  for (let i = start + 1; i <= end; i++) {
    if (energy[i] < gate || (energy[i - 1] < gate && energy[i + 1] < gate)) continue;
    const duration = (i - last - 1) / perSecond;
    if (duration >= 0.5) pauses++;
    if (duration >= 0.1) gaps.push({ start: (last + 1) / perSecond, end: i / perSecond, duration });
    last = i;
  }
  // 与识别器的音素时间使用相同的原始录音坐标。只保留帧特征用于本次比较。
  return {
    valid: true,
    duration: (end - start + 1) / perSecond,
    pauses,
    ending: endingOf(hz, end),
    contour: { perSecond, hz, energy, gaps, start, end },
  };
}

function comparePace(reference, attempt, details) {
  if (!attempt?.valid)
    return { pace: 0, similar: false, tip: "没听清这句。请靠近麦克风，在安静处再读一次。" };
  if (!reference?.valid) return { pace: 0, similar: false, tip: "暂时无法比较节奏，请重播示范后再试。" };
  const pace = attempt.duration / reference.duration;
  if (details.aligned) {
    // 连读和意群停顿允许多种读法。用明确定位的长卡顿判断流畅度，整体速度只用于模仿。
    const breaks = details.boundaries.filter((b) => b.similar === false && !b.optional && b.pause >= 0.65);
    if (breaks.length >= 2 || breaks.some((b) => b.pause >= 1.2))
      return { pace, similar: false, tip: "先跟着示范连读停顿处的两个词，再把它们放回整句。" };
    if (details.phrasing?.similar === false)
      return { pace, similar: true, tip: "试着按意群读一遍，听听哪几个词连在一起更自然。" };
  }
  const extra = attempt.pauses - reference.pauses;
  if (extra > 0 && !details.aligned)
    return {
      pace,
      similar: false,
      tip: `比示范多了 ${extra} 处长停顿。先按短语连读，只在意思完整的地方换气。`,
    };
  if (pace > 1.35)
    return { pace, similar: !!details.aligned, tip: "这次用时比示范长。可以先保持清晰，再逐渐加快。" };
  if (pace < 0.75)
    return { pace, similar: !!details.aligned, tip: "这次用时比示范短。稍微放慢，给重读词留出时间。" };
  const directions = { rise: "稍微上扬", fall: "自然下降", level: "保持平稳" };
  const tip =
    reference.ending && attempt.ending && reference.ending !== attempt.ending
      ? `重听最后一小段，试着让句尾音调${directions[reference.ending]}。`
      : "再听一遍，留意重读词之间的小词有多轻。";
  return { pace, similar: true, tip };
}

export function compareProsody(reference, attempt, alignment, text, review, evidence) {
  const details = compareAccents(reference?.contour, attempt?.contour, alignment, text, {
    baseline: reference?.ratings,
    recording: attempt?.ratings,
    review,
    evidence,
  });
  const pace = comparePace(reference, attempt, details);
  return { ...pace, ...details, practice: rhythmPractice(details) };
}

// 只记录可以复核的词内重音和词间停顿。句子想强调哪个词由说话人选择。
function rhythmPractice({ lexical = [], boundaries = [] }) {
  const tally = (items) => ({
    total: items.length,
    issues: items.filter((item) => item.similar === false).length,
  });
  return {
    stress: tally(lexical),
    phrasing: tally(boundaries.filter((b) => !b.optional && typeof b.similar === "boolean")),
  };
}
