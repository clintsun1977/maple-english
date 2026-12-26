import { isVowel } from "./phone-units.js";

// 先把示范的实测音素定位到教材单词，再对齐学习者的实测音素。
// 保留 /ɪ/ 和 /iː/、/θ/ 和 /s/ 等对立，容许部分弱读、闪音和连读。
const aliases = new Map(
  Object.entries({
    iː: "i",
    uː: "u",
    ɡ: "g",
    r: "ɹ",
    ɻ: "ɹ",
    ɫ: "l",
    ᵻ: "ɪ",
    əʊ: "oʊ",
    ɐ: "ə",
    ɑː: "ɑ",
    ɔː: "ɔ",
    ɜː: "ɜ",
  }),
);
export const key = (p) => aliases.get(p) ?? p;
export const vowel = (p) => isVowel(key(p));
const gap = (p) => (["ə", "j", "ɹ"].includes(key(p)) ? 0.55 : 1);
export const pairs = (s) =>
  new Set(
    s.split(" ").flatMap((item) => {
      const [a, b] = item.split("/");
      return [a + "/" + b, b + "/" + a];
    }),
  );
const variants = pairs("d/ɾ t/ɾ d/dʒ t/tʃ t/ʔ ɚ/ɜ ə/ʌ ə/ɪ ə/ɚ ɔ/ɑ");
export function distance(a, b) {
  const x = key(a.phone),
    y = key(b.phone);
  if (x === y) return 0;
  if (variants.has(x + "/" + y)) return 0.18;
  if (x === key(b.alternative) && b.alternativeConfidence >= 0.15) return 0.38;
  if (vowel(x) && vowel(y)) return 0.8;
  return vowel(x) === vowel(y) ? 1 : 1.35;
}

// 加权编辑距离。回溯后每个示范音都有对应位置或明确的空位。
export function align(left, right) {
  const n = left.length,
    m = right.length;
  const rows = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  const move = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));
  for (let i = 1; i <= n; i++) rows[i][0] = rows[i - 1][0] + gap(left[i - 1].phone);
  for (let j = 1; j <= m; j++) rows[0][j] = rows[0][j - 1] + gap(right[j - 1].phone);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const a = left[i - 1],
        b = right[j - 1];
      const both = rows[i - 1][j - 1] + distance(a, b);
      const skip = rows[i - 1][j] + gap(a.phone);
      const extra = rows[i][j - 1] + gap(b.phone);
      rows[i][j] = Math.min(both, skip, extra);
      move[i][j] = rows[i][j] === both ? 0 : rows[i][j] === skip ? 1 : 2;
    }
  }
  const map = Array(n).fill(null);
  for (let i = n, j = m; i || j;) {
    if (!i || move[i][j] === 2) j--;
    else if (!j || move[i][j] === 1) i--;
    else map[--i] = right[--j];
  }
  const score = Math.max(0, Math.round(100 * (1 - rows[n][m] / Math.max(n, m, 1))));
  return { score, map };
}

// 同一帧的前两项若只是同一读音的不同 IPA 记法，可合并它们的概率。
export function combineAliases(token) {
  if (!token.alternativeConfidence || key(token.phone) !== key(token.alternative)) return token;
  return {
    ...token,
    phone: key(token.phone),
    confidence: Math.min(1, token.confidence + token.alternativeConfidence),
    alternative: undefined,
    alternativeConfidence: 0,
  };
}
