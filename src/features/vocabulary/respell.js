// 面向学习者的近似美式拼读，IPA 及原词录音仍保留。按音素切分，两个字母可能是一个音。
const vowels = new Map(
  Object.entries({
    i: "ee",
    ɪ: "ih",
    ɛ: "e",
    æ: "a",
    ə: "uh",
    ʌ: "uh",
    ɑ: "ah",
    ɔ: "aw",
    ʊ: "u",
    u: "oo",
    eɪ: "ay",
    aɪ: "eye",
    ɔɪ: "oy",
    oʊ: "oh",
    aʊ: "ow",
    ɜ: "er",
    ɝ: "er",
    ɚ: "er",
  }),
);
const rhotic = new Map(
  Object.entries({
    ɑ: "ar",
    ɔ: "or",
    ɪ: "eer",
    i: "eer",
    ɛ: "air",
    ə: "er",
    ɜ: "er",
    ʊ: "oor",
    ʌ: "ur",
  }),
);
const consonants = new Map(
  Object.entries({
    ...Object.fromEntries([..."bdfghklmnprstvwz"].map((c) => [c, c])),
    ɡ: "g",
    j: "y",
    θ: "th",
    ð: "th",
    ŋ: "ng",
    ʃ: "sh",
    ʒ: "zh",
    tʃ: "ch",
    dʒ: "j",
    ɾ: "t",
  }),
);
const clusters = new Set(
  "pr tr dr br kr gr fr θr ʃr pl bl kl gl fl sl st sp sk sm sn sw tw dw kw gw kj gj fj vj mj nj hj bj pj tj dj lj str spr skr spl skl skw skj spj".split(
    " ",
  ),
);

// 词库重音标记在音节开头，eSpeak 标在元音前。没有明确边界时保留合法的词首辅音群。
function boundary(tokens, previous, next, stress, generated) {
  if (stress >= 0 && !generated) return stress;
  const between = tokens.slice(previous + 1, next);
  if (!between.length || between.at(-1) === "ŋ") return next;
  const short = /^(æ|ɛ|ɪ|ʌ|ʊ)$/.test(tokens[previous]);
  const keep = short || (between[0] === "r" && rhotic.has(tokens[previous])) ? 1 : 0;
  for (let i = keep; i < between.length; i++) {
    if (i === between.length - 1 || clusters.has(between.slice(i).join("").replaceAll("ɡ", "g")))
      return previous + 1 + i;
  }
  return next;
}

function spelling(tokens) {
  const at = tokens.findIndex((p) => vowels.has(p));
  const vowel = tokens[at];
  const prefix = tokens
    .slice(0, at)
    .map((p) => consonants.get(p))
    .join("");
  const r = tokens[at + 1] === "r" && rhotic.has(vowel);
  const suffix = tokens
    .slice(at + (r ? 2 : 1))
    .map((p) => consonants.get(p))
    .join("");
  let core = r ? rhotic.get(vowel) : vowels.get(vowel);
  if (vowel === "aɪ" && prefix) core = suffix ? "igh" : "ye";
  if (vowel === "ɪ" && suffix && !r) core = "i";
  return prefix + core + suffix;
}

function split(part, generated) {
  const tokens = [];
  const groups = [];
  let stress = -1,
    strong = false;
  for (const token of part.match(/eɪ|aɪ|ɔɪ|oʊ|aʊ|tʃ|dʒ|./gu) || []) {
    if (token === "ˈ" || token === "ˌ") {
      stress = tokens.length;
      strong = token === "ˈ";
      continue;
    }
    if (vowels.has(token)) {
      const previous = groups.at(-1)?.at;
      const start = previous == null ? 0 : boundary(tokens, previous, tokens.length, stress, generated);
      groups.push({ start, at: tokens.length, strong });
      strong = false;
      stress = -1;
    } else if (!consonants.has(token)) return [];
    tokens.push(token);
  }
  return groups.map(({ start, strong }, i) => {
    const phones = tokens.slice(start, groups[i + 1]?.start);
    const syllable = spelling(phones);
    // 拼读提示只用于显示。合成时保留音素，避免把 STEE、er 等提示当作新单词。
    const ipa = (strong ? "ˈ" : "") + phones.join("");
    return { text: strong ? syllable.toUpperCase() : syllable, strong, ipa };
  });
}

export function respell(ipa, generated = false) {
  if (typeof ipa !== "string") return [];
  const source = ipa
    .trim()
    .replace(/^\/|\/$/g, "")
    .replace(/[ː\u200d]/gu, "")
    .replaceAll("ɹ", "r")
    .replaceAll("əʊ", "oʊ")
    .replaceAll("or", "ɔr")
    .replaceAll("ɚr", "ɚ")
    .replaceAll("ɝr", "ɝ")
    .replaceAll("ɜr", "ɝ")
    .replaceAll("ɐ", "ə")
    .replaceAll("ᵻ", "ɪ")
    .replaceAll("ɒ", "ɑ");
  const parts = source.split(/\s+/).map((w) => split(w, generated));
  return parts.every((w) => w.length) ? parts : [];
}

// 仅自添词按需加载本地发音词典。单文件预览不包含语音模块。
export async function customReading(text) {
  if (import.meta.env?.MODE === "artifact") return [];
  if (!text || [...text].length > 500 || !/[a-z]/i.test(text)) return [];
  const { phonemize } = await import("phonemizer");
  const ipa = (await phonemize(text, "en-us")).join(" ");
  return respell(ipa, true);
}
