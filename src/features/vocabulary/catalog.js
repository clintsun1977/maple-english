import { VOCAB, VOCAB_INITIAL, VOCAB_TOPICS, IDIOMS, EXTRA, vocabKey } from "../../content/index.js";
import { otherSenses, primaryMeaning } from "../../content/senses/index.js";
import { partIpa } from "../../content/senses/sounds.js";
const keyOf = (w) => (w.idiom ? "i:" + w.w.toLowerCase() : vocabKey(w));
const extraOf = (w) => (w.idiom ? w : EXTRA[keyOf(w)] || {});
const pronunciation = (w) => extraOf(w).say || w.w;
export function wordAudio(w, pos) {
  const wordIpa = partIpa(w, pos);
  return wordIpa ? { wordIpa } : pronunciation(w);
}
function matchesWord(w, q) {
  if (!q || w.w.toLowerCase().includes(q) || (primaryMeaning(w) || "").toLowerCase().includes(q)) return true;
  const x = extraOf(w);
  const more = otherSenses(w);
  const matches = (text) => typeof text === "string" && text.toLowerCase().includes(q);
  if (more.some(({ zh, ex, exZh }) => matches(zh) || matches(ex) || matches(exZh))) return true;
  if ((w.section || w.group || more.length) && (matches(w.ex) || matches(x.exZh) || matches(w.exZh)))
    return true;
  return x.say && (x.en.toLowerCase().includes(q) || w.w.replace(/[.;&]/g, "").toLowerCase().includes(q));
}
// 词库分组：基础词单独放最前，其余按类别分组，核心词用固定种子打乱
const VOCAB_SPLIT = (() => {
  const seen = new Set();
  const initial = [],
    groups = {};
  VOCAB.forEach((w, i) => {
    const k = keyOf(w);
    if (seen.has(k)) return;
    seen.add(k);
    if (i < VOCAB_INITIAL) initial.push(w);
    else (groups[w.tag] ||= []).push(w);
  });
  if (groups.core) {
    // 固定种子洗牌，保证每次打开顺序一致
    let seed = 20261121;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    const a = groups.core;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
  }
  return { initial, groups };
})();

// 合并练习只改变出题顺序，保留原来的分组、读法与学习记录键。
export const isInternetTopic = (tag) => ["internet", "slang", "chat"].includes(tag);
const { slang, chat } = VOCAB_SPLIT.groups;
const internetWords = [];
for (let i = 0; i < Math.max(slang.length, chat.length); i++) {
  if (slang[i]) internetWords.push(slang[i]);
  if (chat[i]) internetWords.push(chat[i]);
}
export const topicCards = (tag) => (tag === "internet" ? internetWords : VOCAB_SPLIT.groups[tag]);

// 术语和缩写有自己的基础词组，场景练习仍从第一句考官口令开始。
export function examCards(tag, section = "all") {
  if (section === "basics") return VOCAB_SPLIT.groups[tag].filter((w) => !w.section);
  return VOCAB_SPLIT.groups[tag].filter((w) => w.section && (section === "all" || w.section === section));
}
// 学习方向：决定新词出现顺序。均衡=各类按比例穿插；新闻/生活为主=该类出现得更早更密
const FOCUS = { balanced: "⚖️ 均衡", news: "📰 新闻为主", life: "🏠 生活为主" };
const FOCUS_NOTE = {
  balanced: "综合练习包含生活、新闻、口语和核心词。网络语、枪牌和 CASI 可在单词页上方或「专题」里单独练习。",
  news: "新词以新闻时事词为主，其次是核心词；听写默认从新闻短句开始。适合想尽快听懂 CBC 新闻。",
  life: "新词以加拿大生活词和口语短语为主；听写换成日常短句、生活对话和新闻短句三级。适合先解决日常交流。",
};
const FOCUS_RATE = {
  news: { news: 3, core: 2, phrasal: 0.6, life: 0.6 },
  life: { life: 3, phrasal: 1.2, core: 1.5, news: 0.4 },
};
const ALL_WORDS = [...VOCAB_SPLIT.initial, ...Object.values(VOCAB_SPLIT.groups).flat()];
const generalGroups = Object.entries(VOCAB_SPLIT.groups).filter(([tag]) => !Object.hasOwn(VOCAB_TOPICS, tag));
function computeBase(focus) {
  const { initial } = VOCAB_SPLIT;
  const rate = FOCUS_RATE[focus];
  // 选了侧重时，入门词也按各自分类参与加权穿插（同类内仍排在前面）
  let groups = Object.fromEntries(generalGroups);
  if (rate) {
    groups = {};
    for (const w of initial) (groups[w.tag] ||= []).push(w);
    for (const [t, g] of generalGroups) (groups[t] ||= []).push(...g);
  }
  const spread = Object.entries(groups).flatMap(([tag, g]) => {
    const weight = rate ? rate[tag] || 0.1 : g.length;
    return g.map((w, i) => ({ w, pos: (i + 0.5) / weight }));
  });
  spread.sort((a, b) => a.pos - b.pos);
  const words = spread.map((x) => x.w);
  return rate ? words : [...initial, ...words];
}
// 俗语库（去重）
const IDIOM_LIST = (() => {
  const seen = new Set();
  return IDIOMS.filter((w) => {
    const k = keyOf(w);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
})();
const TAGS = {
  news: "新闻",
  life: "生活",
  phrasal: "短语/口语",
  core: "核心词",
  ...VOCAB_TOPICS,
  mine: "我的生词",
};

export {
  keyOf,
  extraOf,
  pronunciation,
  matchesWord,
  VOCAB_SPLIT,
  ALL_WORDS,
  FOCUS,
  FOCUS_NOTE,
  computeBase,
  IDIOM_LIST,
  TAGS,
};
