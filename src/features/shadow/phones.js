import { dictionary, isVowel } from "./phone-units.js";
import { reviewWords } from "./word-review.js";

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
const vowel = (p) => isVowel(key(p));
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

// 同一帧的前两项若只是同一读音的不同 IPA 记法，可合并它们的概率。
function combineAliases(token) {
  if (!token.alternativeConfidence || key(token.phone) !== key(token.alternative)) return token;
  return {
    ...token,
    phone: key(token.phone),
    confidence: Math.min(1, token.confidence + token.alternativeConfidence),
    alternative: undefined,
    alternativeConfidence: 0,
  };
}

export function comparePhones(reference, attempt, plan = [], baseline, recording) {
  if (!reference?.length || !attempt?.length) return null;
  reference = reference.map(combineAliases);
  attempt = attempt.map(combineAliases);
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
          issues.push({ word: label.word, expected, heard: "", index: label.index });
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
          warnings.push({ word: label.word, expected, heard: user.alternative, index: label.index });
        continue;
      }
      if (
        user.confidence < 0.72 ||
        user.alternativeConfidence > 0.15 ||
        !/^[a-zæðøœŋθ\u0250-\u02afː]+$/u.test(user.phone)
      )
        continue;
      const difference = { word: label.word, expected, heard: user.phone, index: label.index };
      if (contrasts.has(pair)) issues.push(difference);
      else warnings.push(difference);
    }
  }
  // 总分不能掩盖一处明确的关键音差异。低把握的差异仅供回听。
  const evidence = score >= 60 && labels.score >= 60 ? wordEvidence(plan, labels.map, reference, map) : [];
  const matched = new Set(map);
  const extra = attempt.filter((p) => !matched.has(p));
  // 一帧低置信度的清辅音可能是换气声。元音、连续多音或清晰的插入仍需复核多读。
  const inserted = extra.length > 1 || extra.some((p) => vowel(p.phone) || p.confidence >= 0.55);
  const review = reviewWords(evidence, plan, baseline, recording, inserted);
  for (const { index } of issues) {
    if (evidence[index]) evidence[index].focus = true;
  }
  const alignment = [];
  // 听对比时还需要读错的音，不能只截取下面用于节奏分析的正确音素。
  const wordTimes = plan.map(() => ({ demo: [], mine: [], anchors: 0 }));
  for (const [i, label] of labels.map.entries()) {
    if (!label) continue;
    const ref = reference[i],
      user = map[i];
    const times = wordTimes[label.index];
    if (Number.isFinite(ref.time)) times.demo.push(ref.time);
    if (Number.isFinite(user?.time)) times.mine.push(user.time);
    if (!user || !Number.isFinite(ref.time) || !Number.isFinite(user.time)) continue;
    if (ref.confidence < 0.55 || user.confidence < 0.55) continue;
    if (distance(ref, label) > 0.2 || distance(ref, user) > 0.2) continue;
    times.anchors++;
    if (!evidence[label.index]?.credit) continue;
    alignment.push({ ...label, refTime: ref.time, userTime: user.time });
  }
  return {
    score,
    alignment,
    wordTimes,
    issueIndices: issues.slice(0, 3).map(({ index }) => index),
    problemIndices: [...new Set(issues.map(({ index }) => index))],
    issues: issues.slice(0, 3).map(({ word, expected, heard }) => ({ word, expected, heard })),
    review,
    warning: warnings[0],
    passed: score >= 85 && !issues.length && !review?.focus.some((item) => item.clear),
    evidence,
  };
}
