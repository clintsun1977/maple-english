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
const key = (p) => aliases.get(p) ?? p;
const vowel = (p) => /^[aeiouɪʊæɑɒɔʌɛɚɜə]/u.test(key(p));
const gap = (p) => (["ə", "j", "ɹ"].includes(key(p)) ? 0.55 : 1);
const pairs = (s) =>
  new Set(
    s.split(" ").flatMap((item) => {
      const [a, b] = item.split("/");
      return [a + "/" + b, b + "/" + a];
    }),
  );
const variants = pairs("d/ɾ t/ɾ d/dʒ t/tʃ t/ʔ ɚ/ɜ ə/ʌ ə/ɪ ə/ɚ ɔ/ɑ");
const contrasts = pairs("θ/s θ/f θ/t ð/d ð/z ð/v s/ʃ ʃ/tʃ ɹ/l l/n v/w v/f z/s ɪ/i ʊ/u ɛ/æ ɪ/ɛ æ/ʌ n/ŋ");
function distance(a, b) {
  const x = key(a.phone),
    y = key(b.phone);
  if (x === y) return 0;
  if (variants.has(x + "/" + y)) return 0.18;
  if (x === key(b.alternative) && b.alternativeConfidence >= 0.15) return 0.38;
  if (vowel(x) && vowel(y)) return 0.8;
  return vowel(x) === vowel(y) ? 1 : 1.35;
}

// 加权编辑距离。回溯后每个示范音都有对应位置或明确的空位。
function align(left, right) {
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

function dictionary(plan) {
  return plan.flatMap(({ word, ipa }, index) => {
    const phones = ipa.match(/dʒ|tʃ|[aeɔ]ɪ|aʊ|oʊ|əʊ|[ɑɔo]ːɹ|[ɪʊɛ]ɹ|əl|.ː?/gu) || [];
    return phones.map((phone) => ({ word, index, phone, length: phones.length }));
  });
}

// 按单词在句中的位置统计，重复的词不能借用彼此的音。词典只负责定位，
// 真正比较的是示范和录音，不能用示范里没有发出来的音给录音加分。
function wordEvidence(plan, labels, reference, map) {
  const words = plan.map(({ word }) => ({
    word,
    length: 0,
    anchors: 0,
    count: 0,
    hits: 0,
    strong: 0,
    weight: 0,
  }));
  for (const [i, label] of labels.entries()) {
    if (!label) continue;
    const ref = reference[i],
      user = map[i],
      word = words[label.index];
    word.length = label.length;
    word.count++;
    const anchored = ref.confidence >= 0.55 && distance(ref, label) < 0.4;
    if (anchored) word.anchors++;
    if (!user) continue;
    const cost = distance(ref, user);
    if (cost < 0.4) {
      // 弱读时两条录音的元音都可能置信度低。只给相近音部分权重，
      // 并且同一个词内必须另有可靠、可定位的音，不能仅凭弱音补分。
      const confident = ref.confidence >= 0.55 && user.confidence >= 0.55;
      if (confident && anchored) word.strong++;
      word.hits++;
      word.weight += (1 - cost) * (confident ? 1 : 0.5);
    }
  }
  return words.map(({ word, length, anchors, count, hits, strong, weight }) => {
    // null 表示示范定位不可靠；0 表示能定位，但录音中没有足够证据。
    if (!anchors || anchors < length / 2) return { word, credit: null };
    const supported = strong > 0 && hits >= Math.min(length, 2) && hits >= count / 2;
    return { word, credit: supported ? weight / count : 0 };
  });
}

export function comparePhones(reference, attempt, plan = []) {
  if (!reference?.length || !attempt?.length) return null;
  const reliable = (sequence) =>
    sequence.filter((p) => p.confidence >= 0.55).length >= Math.max(2, sequence.length * 0.45);
  if (!reliable(reference) || !reliable(attempt)) return null;
  const { score, map } = align(reference, attempt);
  const labels = align(reference, dictionary(plan));
  const issues = [];
  const warnings = [];
  if (score >= 50 && labels.score >= 55) {
    for (const [i, ref] of reference.entries()) {
      const label = labels.map[i],
        user = map[i];
      if (!label || key(label.phone) !== key(ref.phone) || ref.confidence < 0.7) continue;
      if (!/^[\p{Script=Latin}0-9]+(?:['’-][\p{Script=Latin}0-9]+)*$/u.test(label.word)) continue;
      const expected = label.phone;
      const previous = i > 0 && map[i - 1] && distance(reference[i - 1], map[i - 1]) < 0.4;
      const next = map[i + 1] && distance(reference[i + 1], map[i + 1]) < 0.4;
      if (!previous && !next) continue;
      if (!user) {
        // 只反馈读音两侧都能对上、较少被吞掉的音。
        if (previous && next && /^(θ|ð|s|ʃ|v|f|z|l|ŋ|ʒ|tʃ|dʒ)$/.test(expected))
          issues.push({ word: label.word, expected, heard: "" });
        continue;
      }
      const pair = key(expected) + "/" + key(user.phone);
      if (distance(ref, user) < 0.4) {
        if (
          key(expected) === key(user.phone) &&
          user.alternativeConfidence >= 0.25 &&
          ref.confidence >= 0.85 &&
          contrasts.has(key(expected) + "/" + key(user.alternative))
        )
          warnings.push({ word: label.word, expected, heard: user.alternative });
        continue;
      }
      if (
        user.confidence < 0.72 ||
        user.alternativeConfidence > 0.15 ||
        !/^[a-zæðøœŋθ\u0250-\u02afː]+$/u.test(user.phone)
      )
        continue;
      const difference = { word: label.word, expected, heard: user.phone };
      if (contrasts.has(pair)) issues.push(difference);
      else warnings.push(difference);
    }
  }
  // 总分不能掩盖一处明确的关键音差异。低把握的差异仅供回听。
  const evidence = score >= 60 && labels.score >= 60 ? wordEvidence(plan, labels.map, reference, map) : [];
  return {
    score,
    issues: issues.slice(0, 3),
    warning: warnings[0],
    passed: score >= 85 && !issues.length,
    evidence,
  };
}
