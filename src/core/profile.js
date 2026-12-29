const KEY_OLD = "maple-en-v1"; // 第一版（无用户名）的存储键
const USERS_KEY = "maple-en-users",
  LAST_KEY = "maple-en-last";
const DEFAULT = {
  updatedAt: 0,
  settings: {
    rate: 0.8,
    naturalExamples: false,
    playbackVersion: 2,
    newPerDay: 15,
    reviewPerDay: null, // 自动跟随新词目标，只有手动设置时才保存具体数量。
    dictGoal: 10,
    speakGoal: 10,
    focus: "balanced",
    idiomPerDay: 5,
  },
  cards: {}, // 单词复习状态 key -> {ef, iv, reps, due, lapses, t0, lastStudy}
  custom: [], // 自己添加的生词
  days: {}, // 'YYYY-MM-DD' -> {nw, rv, dict, speak}
  dictIdx: { 1: 0, 2: 0, 3: 0 },
  dictStats: { n: 0, sum: 0 },
  speakStats: { n: 0, sum: 0 },
  shadow: {}, // 每句的练习次数、匹配率和通过状态，不保存录音或识别文字。
  pronunciation: {}, // 按练习日汇总发音项目的次数、差异数，以及今日专项进度。
  sceneDone: {}, // 情景 id -> 最近练习日期
};
const userKey = (slug) => KEY_OLD + ":u:" + slug;
// 名字转成存储路径可用的字符（中文等转成 +4e2d 形式）
const slugOf = (name) =>
  name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_\-~:@]/g, (c) => "+" + c.codePointAt(0).toString(16))
    .slice(0, 180) || "user";
function parseState(raw) {
  try {
    const o = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!o?.settings) return null;
    // 老备份缺少的字段由默认值补齐，拒绝显式传入损坏的容器。
    for (const [key, value] of Object.entries(DEFAULT)) {
      if (!Object.hasOwn(o, key) || typeof value !== "object") continue;
      if (!o[key] || typeof o[key] !== "object" || Array.isArray(o[key]) !== Array.isArray(value))
        return null;
    }
    if (o.custom?.some((item) => typeof item?.w !== "string")) return null;
    const state = deepMerge(structuredClone(DEFAULT), o);
    // 旧版把 0.95× 和例句原速写入每个档案。只迁移一次，以后用户选回 0.95× 也保留。
    if (!o.settings.playbackVersion && (o.settings.rate == null || o.settings.rate === 0.95)) {
      state.settings.rate = DEFAULT.settings.rate;
      state.settings.naturalExamples = DEFAULT.settings.naturalExamples;
    }
    return state;
  } catch {
    /* ignore */
  }
  return null;
}
function deepMerge(a, b) {
  for (const k of Object.keys(b)) {
    if (["__proto__", "prototype", "constructor"].includes(k)) continue;
    if (
      b[k] &&
      typeof b[k] === "object" &&
      !Array.isArray(b[k]) &&
      a[k] &&
      typeof a[k] === "object" &&
      !Array.isArray(a[k])
    )
      deepMerge(a[k], b[k]);
    else a[k] = b[k];
  }
  return a;
}

export { KEY_OLD, USERS_KEY, LAST_KEY, DEFAULT, userKey, slugOf, parseState };
