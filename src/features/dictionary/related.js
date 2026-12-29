import { partCode } from "../../content/pos/index.js";
import { relationsFor } from "../../content/relations/index.js";
import common from "../../content/dictionary/relations-common.js";

const normalize = (text) => text.trim().replaceAll("’", "'").replace(/\s+/g, " ").toLowerCase();
const empty = () => ({ synonyms: [], antonyms: [] });

// 按词头建立索引，只拆分本次查阅的中文释义。
function indexRows(data) {
  const entries = new Map();
  for (const row of data.trim().split("\n")) {
    const [word, pos, same, opposite] = row.split("|");
    if (!entries.has(word)) entries.set(word, []);
    entries.get(word).push({ pos, same, opposite });
  }
  return entries;
}

const everyday = indexRows(common);
let expanded;
async function fullIndex() {
  const { default: data } = await import("../../content/dictionary/relations.js");
  return indexRows(data.split("\n---\n")[1]);
}

function matches(index, word, pos) {
  const rows = index.get(word) || [];
  return pos ? rows.filter((row) => row.pos === pos) : rows;
}

function merge(word, entries, rows) {
  const seen = new Set([word]);
  const result = empty();
  function add(kind, item) {
    const key = normalize(item.word);
    if (seen.has(key) || result[kind].length === 4) return;
    seen.add(key);
    result[kind].push({ ...item });
  }
  for (const kind of ["synonyms", "antonyms"]) {
    for (const item of entries[kind]) add(kind, item);
  }
  for (const { same, opposite } of rows) {
    for (const [kind, text] of [
      ["synonyms", same],
      ["antonyms", opposite],
    ]) {
      if (!text || entries[kind].length) continue;
      for (const pair of text.split(";")) {
        const [word, zh] = pair.split("=");
        add(kind, { word, zh });
      }
    }
  }
  return result;
}

// 教材的关系按主例句选义。查看另一种词性时不能照搬，例如 present 作动词时不是 gift。
export async function relatedWords(input, pos) {
  if (typeof input !== "string" || !input.trim()) return empty();
  const word = normalize(input);
  const selected = matches(everyday, word, pos);
  if (selected.length) return merge(word, empty(), selected);
  const card = { w: word };
  const entries = !pos || pos === partCode(card) ? await relationsFor(card) : empty();
  if (entries.synonyms.length && entries.antonyms.length) return entries;
  let index;
  try {
    expanded ??= fullIndex();
    index = await expanded;
  } catch {
    // 首次离线打开时，已载入的教材仍可使用。
    expanded = undefined;
    return entries;
  }
  return merge(word, entries, matches(index, word, pos));
}
