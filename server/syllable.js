import { voices } from "../src/speech/voices.js";

// respell 的规范化单音节：可选主重音、首辅音群、一个元音核、尾辅音群。
const syllable =
  /^(ˈ?)([bdfghklmnprstvwzɡjθðŋʃʒɾ]{0,4})(eɪ|aɪ|ɔɪ|oʊ|aʊ|[iɪɛæəʌɑɔʊuɜɝɚ])([bdfghklmnprstvwzɡjθðŋʃʒɾ]{0,6})$/u;

export function validSyllable(ipa) {
  return typeof ipa === "string" && ipa.length <= 12 && syllable.test(ipa);
}

// 孤立的前元音偶尔带有类似 n 或 z 的起音。只对没有声母的音节找元音主体，
// 用 10 ms 窗口比较能量，最多收掉 100 ms，再用 15 ms 淡入避免爆音。
function softenOnset(samples, rate) {
  const start = samples.findIndex((x) => Math.abs(x) > 0.002);
  const size = Math.round(rate * 0.01);
  if (start < 0 || samples.length - start < size * 22) return;
  const levels = Array.from({ length: 22 }, (_, i) => {
    const from = start + i * size;
    return samples.subarray(from, from + size).reduce((sum, x) => sum + x * x, 0);
  });
  const threshold = Math.max(...levels) * 0.7;
  const onset = levels.findIndex((value) => value >= threshold);
  if (onset < 4) return;
  const from = start + size * Math.min(10, onset);
  samples.fill(0, 0, from);
  const fade = Math.round(rate * 0.015);
  for (let i = 0; i < fade; i++) samples[from + i] *= i / fade;
}

export async function generateSyllable(model, ipa, voice) {
  if (!validSyllable(ipa)) throw new TypeError("请提供一个有效音节。");
  if (!voices.some((v) => v.id === voice)) throw new TypeError("请选择有效音色。");

  // 还原 Kokoro 英语前端的音素格式。重音放在元音前，弱读保留 ə / ɚ。
  // 模型词表没有 ASCII g 和 ɝ，直接分词会静默丢音。
  const [, stress, start, vowel, end] = syllable.exec(ipa);
  const core = vowel === "ɝ" ? "ɜː" : /^[iuɑɔɜ]$/u.test(vowel) ? vowel + "ː" : vowel;
  const phones = (start + stress + core + end)
    .replace("ər", "ɚ")
    .replace("ɜːr", "ɜː")
    .replaceAll("g", "ɡ")
    .replaceAll("r", "ɹ");
  const { input_ids } = model.tokenizer(phones);
  // 单独播放短音节时稍微放慢，避免弱读一闪而过。
  const audio = await model.generate_from_ids(input_ids, {
    voice,
    speed: start.length + end.length <= 1 ? 0.8 : 0.9,
  });
  if (!start && (vowel === "i" || (vowel === "ɪ" && !end))) softenOnset(audio.audio, audio.sampling_rate);
  return audio;
}
