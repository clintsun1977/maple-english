import { pitch } from "./pitch.js";
import { questionTone } from "./question.js";
import { wavBlob } from "./wav.js";

// Kokoro 的原采样率。按 8 ms 间隔在句尾或疑问词附近寻找能稳定跟踪的浊音。
const rate = 24000;
const hop = 192;
const half = 480;
const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
const smooth = (x) => x * x * (3 - 2 * x);

function voicedRuns(samples, onset = false) {
  let end = samples.length;
  while (end && Math.abs(samples[end - 1]) < 0.004) end--;
  const runs = [];
  let start = Math.max(half, end - Math.round(rate * 0.78));
  if (onset) {
    start = half;
    while (start < end && Math.abs(samples[start]) < 0.01) start++;
    end = Math.min(end, start + rate * 0.3);
  }
  for (let center = start; center < Math.min(end, samples.length - half); center += hop) {
    let energy = 0;
    for (let j = center - hop; j < center + hop; j++) energy += samples[j] ** 2;
    if (energy < 2 * hop * 0.005 ** 2) continue;
    const hz = pitch(samples, center - half, 3);
    if (!hz) continue;
    const last = runs.at(-1)?.at(-1);
    if (!last || center - last.center > hop || Math.abs(Math.log2(hz / last.hz)) > 0.22) runs.push([]);
    runs.at(-1).push({ center, hz });
  }
  return runs.filter((run) => run.length >= 4 && end - run.at(-1).center < rate * 0.6);
}

// 按原声基频预测下一个脉冲，在附近寻找同方向的峰值。只在同一段浊音内对齐。
function pulses(samples, run) {
  const points = [];
  let pos = run[0].center;
  const limit = run.at(-1).center;
  let sign;
  while (pos <= limit) {
    const frame = run[Math.round((pos - run[0].center) / hop)];
    const period = rate / frame.hz;
    const radius = Math.round(period * (points.length ? 0.14 : 0.48));
    let peak = pos,
      best = -Infinity;
    for (let j = -radius; j <= radius; j++) {
      const x = samples[pos + j];
      const strength = (sign ? sign * x : Math.abs(x)) * (1 - 0.25 * (j / radius) ** 2);
      if (strength > best) {
        peak = pos + j;
        best = strength;
      }
    }
    sign ??= samples[peak] < 0 ? -1 : 1;
    points.push({ peak, period });
    pos = peak + Math.round(period);
  }
  return points;
}

// 时域基音同步叠加 (TD-PSOLA)。用相邻的原始波形周期拼接，只改变脉冲间距。
// 不变速，清辅音和停顿保留原采样，录音对比仍能按相同时间定位单词。
function bend(samples, output, run, shift) {
  const points = pulses(samples, run);
  if (points.length < 3) return;
  const start = points[0].peak,
    end = Math.min(samples.length - 1, points.at(-1).peak + Math.round(points.at(-1).period * 0.85));
  const sum = new Float32Array(end - start + 1);
  const weight = new Float32Array(sum.length);
  let i = 0;
  for (let t = start; t <= end;) {
    while (i + 1 < points.length && t > (points[i].peak + points[i + 1].peak) / 2) i++;
    const { peak, period } = points[i];
    const target = Math.round(t);
    const span = Math.min(Math.round(period), peak, samples.length - 1 - peak);
    for (let j = Math.max(-span, start - target); j <= Math.min(span, end - target); j++) {
      const w = 0.5 + 0.5 * Math.cos((Math.PI * j) / span);
      sum[target - start + j] += samples[peak + j] * w;
      weight[target - start + j] += w;
    }
    t += period / 2 ** (shift(t) / 12);
  }
  const fade = Math.min(0.008 * rate, sum.length / 4);
  for (let j = 0; j < sum.length; j++) {
    const mix = smooth(Math.min(1, j / fade, (sum.length - 1 - j) / fade));
    if (weight[j] > 0.05) output[start + j] = samples[start + j] * (1 - mix) + (sum[j] / weight[j]) * mix;
  }
}

function medianHz(frames) {
  const hz = frames.map((f) => f.hz).sort((a, b) => a - b);
  return hz[Math.floor(hz.length / 2)];
}

export function shapeQuestion(samples, tone, text = "") {
  if (!tone) return samples;
  const runs = voicedRuns(samples);
  const frames = runs.flat();
  if (frames.length < 8) return samples;
  const end = frames.at(-1).center;
  // 按有声帧计算进度，避免把升调落在 checks 的 /ks/ 之类的清辅音上。
  const tail = frames.filter((f) => f.center >= end - rate * 0.4).slice(-32);
  if (tail.length < 7) return samples;
  const first = tail[0].center;
  const last = medianHz(tail.slice(-4));
  const before = medianHz(tail.slice(0, Math.ceil(tail.length * 0.5)));
  const delta = 12 * Math.log2(last / before);
  // 已有明显升调时不叠加。特殊疑问句加强末重音，随后自然收束。
  const rise = tone === "rise";
  const amount = rise ? clamp(5.0 - delta, 0, 7.2) : clamp(3 + delta, 0, 4);
  let output;
  if (amount >= 0.35) {
    const shift = (t) => {
      const j = tail.findIndex((f) => f.center >= t);
      const pos = j < 0 ? tail.length - 1 : j === 0 ? 0 : j - (tail[j].center - t) / hop;
      const x = clamp(pos / (tail.length - 1), 0, 1);
      if (rise) return amount * (smooth(clamp((x - 0.28) / 0.57, 0, 1)) - 0.22 * Math.sin(Math.PI * x));
      return amount * (0.59 * Math.sin(Math.PI * x) ** 2 - 0.48 * smooth(clamp((x - 0.5) / 0.44, 0, 1)));
    };
    output = samples.slice();
    for (const run of runs) {
      const part = run.filter((f) => f.center >= first);
      if (part.length >= 4) bend(samples, output, part, shift);
    }
  }
  // 独立的特殊疑问句略强调开头疑问词，跳过前面有另一句话的场合。
  if (!rise && /^(what|when|which|where|why|who|how)\b/i.test(text) && !/[.!?]\s/.test(text)) {
    const head = voicedRuns(samples, true);
    const from = head[0]?.[0].center;
    if (from + rate * 0.44 < first) {
      output ??= samples.slice();
      for (const run of head)
        bend(
          samples,
          output,
          run,
          (t) => 1.9 * Math.sin(Math.PI * clamp((t - from) / (0.26 * rate), 0, 1)) ** 2,
        );
    }
  }
  return output || samples;
}

// 网页预存录音、设备实时合成和桌面音频在进缓存前经过同一处理。
// 不支持离线解码的设备仍能直接播放原音频。
export async function questionAudio(text, blob, signal) {
  const tone = questionTone(text);
  if (!tone || !globalThis.OfflineAudioContext || !/^audio\/(mp4|wav)$/.test(blob.type)) return blob;
  try {
    const context = new OfflineAudioContext(1, 1, rate);
    const audio = await context.decodeAudioData(await blob.arrayBuffer());
    signal.throwIfAborted();
    const input = audio.getChannelData(0);
    const output = shapeQuestion(input, tone, text);
    return input === output ? blob : wavBlob(output, rate);
  } catch {
    signal.throwIfAborted();
    return blob;
  }
}
