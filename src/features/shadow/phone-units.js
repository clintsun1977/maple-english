// 词典、节奏点评和可点读的原句共用同一套分词与字符位置。
export const wordSpans = (text) => [
  ...text.matchAll(/[\p{Script=Latin}0-9]+(?:['’.-][\p{Script=Latin}0-9]+)*/gu),
];

// eSpeak 输出的双元音、破擦音和带长音记号的元音均按一个音统计。
export const units = (ipa) => ipa.match(/dʒ|tʃ|[aeɔ]ɪ|aʊ|oʊ|əʊ|[ɑɔo]ːɹ|[ɪʊɛ]ɹ|əl|.ː?/gu) || [];
export const isVowel = (phone) => /^[aeiouɪʊæɑɒɔʌɛɚɜəɐᵻ]/u.test(phone);

export function plannedWord(word, marked) {
  const sound = marked.replace(/[\u200d\s]/gu, "");
  const ipa = sound.replace(/[ˈˌ]/gu, "");
  const parts = sound.split("ˈ");
  // 缩写等展开后可能出现多个主重音，此时保留发音，不断言词内重音位置。
  if (parts.length !== 2 || !isVowel(parts[1])) return { word, ipa };
  const primary = 1 + units(parts[0].replace(/ˌ/gu, "")).filter(isVowel).length;
  return { word, ipa, primary };
}

export function dictionary(plan) {
  return plan.flatMap(({ word, ipa, primary }, index) => {
    const phones = units(ipa);
    const nuclei = phones.filter(isVowel).length;
    let nucleus = 0;
    return phones.map((phone) => ({
      word,
      index,
      phone,
      length: phones.length,
      ...(isVowel(phone) ? { nucleus: ++nucleus, nuclei, primary } : {}),
    }));
  });
}
