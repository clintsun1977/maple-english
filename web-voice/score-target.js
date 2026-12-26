import { isVowel } from "../src/features/shadow/phone-units.js";

// Pronunciada 的英语音表（docs/PHONES.md）。保留原始 IPA 供独立音素识别器使用。
const symbols = new Set(
  "aɪ aʊ b d dʒ eɪ f g h i j k l m n oʊ p s t tʃ u v w z æ ð ŋ ɑ ɔ ɔɪ ə ɛ ɜ˞ ɪ ɹ ʃ ʊ ʒ θ".split(" "),
);
const english = new Map(
  Object.entries({
    ɐ: "ə",
    ʌ: "ə",
    ᵻ: "ɪ",
    ɡ: "g",
    ɒ: "ɑ",
    ɚ: "ɜ˞",
    ɜ: "ɜ˞",
    ɝ: "ɜ˞",
    r: "ɹ",
    ɫ: "l",
    ɾ: "t",
    əʊ: "oʊ",
  }),
);

function scoreWord({ word, ipa, primary }) {
  const syllables = [];
  const consonants = [];
  const sounds = ipa
    .replace(/oːɹ/gu, "ɔɹ")
    .replace(/ː/g, "")
    .replace(/([ɚɝ])ɹ/gu, "$1");
  for (const unit of sounds.match(/dʒ|tʃ|[aeɔ]ɪ|aʊ|oʊ|əʊ|./gu) || []) {
    const phone = english.get(unit) ?? unit;
    if (!symbols.has(phone)) return null;
    if (!isVowel(phone)) {
      consonants.push({ ipa: phone, nucleus: false });
      continue;
    }
    // 每个音节一个元音核。两个元音间的最后一个辅音归到下一音节。
    if (syllables.length && consonants.length > 1)
      syllables.at(-1).phones.push(...consonants.splice(0, consonants.length - 1));
    syllables.push({
      stress: primary ? Number(syllables.length + 1 === primary) : null,
      phones: [...consonants.splice(0), { ipa: phone, nucleus: true }],
    });
  }
  if (!syllables.length || primary > syllables.length) return null;
  syllables.at(-1).phones.push(...consonants);
  return { text: word, syllables };
}

// 只要有一个词无法映射就跳过本次辅助评分，避免后面的音错位。
export function scoreTarget(plan) {
  if (!plan?.length) return null;
  const words = plan.map(scoreWord);
  if (words.some((word) => !word)) return null;
  return {
    format: "pronunciada-target",
    version: 1,
    lang: "en",
    text: words.map((w) => w.text).join(" "),
    words,
  };
}
