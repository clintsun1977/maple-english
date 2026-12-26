import { vocabKey } from "./topics.js";

// 各数据模块独立解析，不依赖网页加载次序或全局变量。
function rows(text) {
  return text.trim().split("\n")
    .map(line => line.split("|").map(field => field.trim()))
    .filter(([first]) => first);
}

export function parseWords(tag, text) {
  return rows(text).map(([w, zh, ex]) => ({ w, zh, ex, tag }));
}

export function parseDefinitions(text) {
  return Object.fromEntries(rows(text).map(([w, ipa, en, exZh]) =>
    [w.toLowerCase(), { ipa, en, exZh }]));
}

// 完整词卡按 单词|中文|音标|英文释义|例句|例句中文|可选朗读文本 编写。
export function parseCards(tag, text, section) {
  const words = [];
  const definitions = {};
  for (const [w, zh, ipa, en, ex, exZh, say] of rows(text)) {
    const word = { w, zh, ex, tag };
    if (section) word.section = section;
    words.push(word);
    definitions[vocabKey(word)] = { ipa, en, exZh, say };
  }
  return { words, definitions };
}

// 分组只影响选词范围，已有词卡沿用原专题的学习记录和朗读文本。
export function parseGroup(tag, group, text) {
  const cards = parseCards(tag, text);
  for (const word of cards.words) word.group = group;
  return cards;
}

export function parseIdioms(tag, text) {
  return rows(text).map(([w, zh, en, ex, exZh]) => ({ w, zh, en, ex, exZh, tag, idiom: true }));
}

export function parseOrigins(text) {
  return Object.fromEntries(rows(text).map(([w, origin]) => [w.toLowerCase(), origin]));
}

export function parseDictation(lv, text) {
  return rows(text).map(([en, zh]) => ({ lv, en, zh }));
}

// T 代表对方说的话，Y 代表学习者跟读的内容。
export function parseScenario(id, cat, title, icon, text) {
  const lines = rows(text).map(([line, zh]) => {
    const [, role, en] = line.match(/^([TY])\s+(.+)$/);
    return { who: role === "Y" ? "you" : "them", en, zh };
  });
  return { id, cat, title, icon, lines };
}
