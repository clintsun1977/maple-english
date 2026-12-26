import { encodePCM } from "./audio.js";

const rate = 16000;
const gap = Math.round(rate * 0.36);
const fade = Math.round(rate * 0.004);

function excerpt(samples, [start, end]) {
  if (!(start >= 0 && end > start && end <= samples.length / rate && end - start <= 3)) return;
  const clip = samples.slice(Math.round(start * rate), Math.round(end * rate));
  let peak = 0;
  for (const sample of clip) peak = Math.max(peak, Math.abs(sample));
  if (!(peak > 0.001)) return;
  // 限制两段音量差，保留语速、音高和词内的强弱变化。短淡入淡出避免切点爆音。
  const gain = Math.min(4, 0.8 / peak);
  for (let i = 0; i < clip.length; i++) {
    clip[i] *= gain * Math.min(1, i / fade, (clip.length - 1 - i) / fade);
  }
  return clip;
}

function wavHeader(bytes) {
  const view = new DataView(new ArrayBuffer(44));
  const label = (offset, text) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  label(0, "RIFF");
  view.setUint32(4, 36 + bytes, true);
  label(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  label(36, "data");
  view.setUint32(40, bytes, true);
  return view;
}

// 同一次触摸内播放一条 WAV，避免 iPad 在切换到示范时再次要求用户操作。
export function comparisonAudio(recording, reference, pair) {
  const mine = excerpt(recording, pair.mine);
  const demo = excerpt(reference, pair.demo);
  if (!mine || !demo) return;
  const demoStart = mine.length + gap;
  const joined = new Float32Array(demoStart + demo.length);
  joined.set(mine);
  joined.set(demo, demoStart);
  const pcm = encodePCM(joined);
  return {
    blob: new Blob([wavHeader(pcm.byteLength), pcm], { type: "audio/wav" }),
    demoStart: demoStart / rate,
  };
}
