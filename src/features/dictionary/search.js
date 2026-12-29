import { sensesFor } from "../../content/senses/index.js";
import { extraOf } from "../vocabulary/catalog.js";
import examples from "../../content/dictionary/common.js";
import daily from "../../content/dictionary/daily.js";

export function normalize(text) {
  return String(text || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[‐‑–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[“"‘]+|[”"’?!。！？,，]+$/g, "")
    .replace(/\./g, "");
}

const compact = (s) => s.replace(/[- '&]/g, "");

// 课程、个人生词和补充词典共享检索顺序。例句只在查看词条时显示，
// 避免搜一个短词时，结果全是例句里碰巧出现了它的其他单词。
function entry(word, zh, fields) {
  const key = normalize(word);
  return { word, key, simple: compact(key), zh, ...fields };
}

export function courseIndex(cards) {
  return cards.map((card) => {
    const extra = extraOf(card);
    const senses = sensesFor(card, extra);
    const zh = senses
      .map((s) => s.zh)
      .filter(Boolean)
      .join("；");
    return entry(card.w, zh, { card, senses, alias: extra.say ? normalize(extra.en) : "" });
  });
}

// 这些词只供查阅，未主动保存时不进入学习队列。
export function everydayIndex() {
  const groups = new Map();
  for (const row of [...examples.trim().split("\n"), ...daily.trim().split("\n")]) {
    const [word, pos, zh, ex, exZh] = row.split("|");
    if (!groups.has(word)) groups.set(word, []);
    groups.get(word).push({ pos, zh, ex, exZh });
  }
  return Array.from(groups, ([word, senses]) => entry(word, senses.map((s) => s.zh).join("；"), { senses }));
}

export function referenceIndex(data, lessons) {
  const byKey = new Map();
  for (const item of lessons) if (!byKey.has(item.key)) byKey.set(item.key, item);
  const words = [];
  const roots = new Map();
  const formsByKey = new Map();
  for (const line of data.split("\n")) {
    const [word, zh, forms] = line.split("|");
    const item = entry(word, zh);
    const existing = byKey.get(item.key);
    // 同名课程常常只教一个义项。保留词典释义，中文反查别的词义时也能命中。
    if (!existing || existing.card || existing.zh !== zh) {
      item.inCourse = Boolean(existing);
      words.push(item);
    }
    if (!forms) continue;
    const target = existing || item;
    target.forms = forms.split(" ");
    formsByKey.set(item.key, target.forms);
    item.forms = target.forms;
    for (const form of target.forms) {
      if (!roots.has(form)) roots.set(form, []);
      roots.get(form).push(existing || item);
    }
  }
  return { words, roots, formsByKey };
}

// 允许一次相邻字母调换、漏写、多写或写错，只作建议，不自动改写输入。
function closeSpelling(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}

export function search(words, input, reference) {
  const q = normalize(input);
  const plain = compact(q);
  if (!plain) return { hits: [] };
  const chinese = /[\u3400-\u9fff]/.test(q);
  const roots = reference?.roots.get(q) || [];
  const buckets = Array.from({ length: 6 }, () => []);
  const phrase = " " + q;
  const sources = reference ? [words, reference.words] : [words];
  for (const source of sources) {
    for (const item of source) {
      const { key, simple, alias, zh } = item;
      if (key === q && !item.senses && roots.length) buckets[3].unshift(item);
      else if (key === q) buckets[0].push(item);
      else if (simple === plain || alias === q) buckets[1].push(item);
      else if (roots.includes(item)) buckets[2].push(item);
      else if (chinese) {
        if (!zh.includes(q)) continue;
        const meanings = zh.replace(/\b[a-z]+\. /gi, "").split(/[，,；;、]/);
        if (meanings.includes(q)) buckets[1].push(item);
        else if (meanings.some((s) => s.startsWith(q))) buckets[3].push(item);
        else buckets[5].push(item);
      } else if (key.startsWith(q) || simple.startsWith(plain)) buckets[3].push(item);
      else if (key.includes(phrase) || alias?.startsWith(q)) buckets[4].push(item);
      else if (q.length >= 2 && (key.includes(q) || alias?.includes(q))) buckets[5].push(item);
    }
  }
  const hits = buckets.flat();
  const exact = buckets[0][0] || buckets[1][0] || buckets[2][0];
  if (hits.length || !/^[a-z]{4,28}$/.test(q)) return { hits, exact, roots };
  for (const source of sources) {
    for (const item of source) {
      if (closeSpelling(q, item.key)) hits.push(item);
      if (hits.length === 6) return { hits, suggested: true };
    }
  }
  return { hits, suggested: !!hits.length };
}
