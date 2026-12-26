import { VOCAB, VOCAB_INITIAL, VOCAB_TOPICS, IDIOMS, EXTRA, vocabKey } from "../../content/index.js";
import { mixInternet } from "../internet-mix.js";
const keyOf = (w) => (w.idiom ? "i:" + w.w.toLowerCase() : vocabKey(w));
const extraOf = (w) => (w.idiom ? w : EXTRA[keyOf(w)] || {});
const pronunciation = (w) => extraOf(w).say || w.w;
function matchesWord(w, q) {
  if (!q || w.w.toLowerCase().includes(q) || (w.zh || "").toLowerCase().includes(q)) return true;
  const x = extraOf(w);
  if ((w.section || w.group) && (w.ex.toLowerCase().includes(q) || x.exZh.includes(q))) return true;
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

// 考场练习只收录带场景的听说词卡，原课程术语和缩写仍可在总词库查阅。
export function examCards(tag, section = "all") {
  return VOCAB_SPLIT.groups[tag].filter((w) => w.section && (section === "all" || w.section === section));
}
// 学习方向：决定新词出现顺序。均衡=各类按比例穿插；新闻/生活为主=该类出现得更早更密
const FOCUS = { balanced: "⚖️ 均衡", news: "📰 新闻为主", life: "🏠 生活为主" };
const FOCUS_NOTE = {
  balanced: "综合练习穿插生活、新闻、口语、核心词、考场英语、网络流行语和缩写。",
  news: "新词以新闻时事词为主，其次是核心词；听写默认从新闻短句开始。适合想尽快听懂 CBC 新闻。",
  life: "新词以加拿大生活词和口语短语为主；听写换成日常短句、生活对话和新闻短句三级。适合先解决日常交流。",
};
const FOCUS_RATE = {
  news: { news: 3, core: 2, phrasal: 0.6, life: 0.6 },
  life: { life: 3, phrasal: 1.2, core: 1.5, news: 0.4 },
};
function computeBase(focus) {
  const {
      initial,
      groups: { slang, chat, ...g0 },
    } = VOCAB_SPLIT,
    rate = FOCUS_RATE[focus];
  // 选了侧重时，入门词也按各自分类参与加权穿插（同类内仍排在前面）
  let groups = g0;
  if (rate) {
    groups = {};
    for (const w of initial) (groups[w.tag] ||= []).push(w);
    for (const [t, g] of Object.entries(g0)) (groups[t] ||= []).push(...g);
  }
  // 新闻和生活模式下，降低专题词的出现频率，避免冲淡原有的学习方向。
  const spread = Object.entries(groups).flatMap(([tag, g]) => {
    const weight = rate ? rate[tag] || 0.1 : g.length;
    return g.map((w, i) => ({ w, pos: (i + 0.5) / weight }));
  });
  spread.sort((a, b) => a.pos - b.pos);
  const words = spread.map((x) => x.w);
  // 不让入门词或方向权重把两类网络词推到数十张之后。
  return mixInternet(rate ? words : [...initial, ...words], slang, chat, 3, 8);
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
  FOCUS,
  FOCUS_NOTE,
  computeBase,
  IDIOM_LIST,
  TAGS,
};
