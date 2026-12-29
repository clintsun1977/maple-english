import assert from "node:assert/strict";
import test from "node:test";
import { VOCAB } from "../src/content/index.js";
import { KEY_OLD, LAST_KEY, USERS_KEY, parseState, slugOf, userKey } from "../src/core/profile.js";
import { bestOf, compare } from "../src/features/speaking/score.js";
import {
  ALL_WORDS,
  computeBase,
  examCards,
  keyOf,
  topicCards,
  VOCAB_SPLIT,
} from "../src/features/vocabulary/catalog.js";
import { dueCards, ivLabel, nextState, reviewQueue } from "../src/features/vocabulary/review.js";

const topics = ["slang", "chat", "firearms", "casi"];

test("网络语交替出题，沿用原来两组卡片和复习记录", () => {
  const all = topicCards("internet");
  const { slang, chat } = VOCAB_SPLIT.groups;
  assert.equal(all.length, slang.length + chat.length);
  assert.equal(new Set(all.map(keyOf)).size, all.length);
  assert.deepEqual(all.slice(0, 4), [slang[0], chat[0], slang[1], chat[1]]);
  const learned = { "chat:lol": { due: 1 }, "slang:meme": { due: 2 } };
  assert.deepEqual(reviewQueue(all, learned, 2).map(keyOf), [
    "chat:lol",
    "slang:meme",
    "slang:go viral",
    "chat:lmao",
  ]);
});

test("三种学习方向只改变顺序，每张普通词卡恰好出现一次，包含核心词", () => {
  const expected = new Set(VOCAB.filter((w) => !topics.includes(w.tag)).map(keyOf));
  for (const focus of ["balanced", "news", "life"]) {
    const words = computeBase(focus);
    assert.equal(words.length, expected.size);
    assert.deepEqual(new Set(words.map(keyOf)), expected);
    if (focus === "balanced") assert.equal(words[0].w, "federal");
    else assert.equal(words[0].tag, focus);
  }
});

test("四个专题可单独学习，已学专题即使到期也不进入综合练习", () => {
  const groups = VOCAB_SPLIT.groups;
  const allKeys = new Set(VOCAB.map(keyOf));
  assert.deepEqual(new Set(ALL_WORDS.map(keyOf)), allKeys);
  assert.equal(ALL_WORDS.length, allKeys.size);
  const cards = {};
  for (const tag of topics) {
    assert.ok(groups[tag].length > 0);
    assert.ok(groups[tag].every((w) => w.tag === tag));
    for (const card of groups[tag]) cards[keyOf(card)] = { due: 0 };
    assert.deepEqual(reviewQueue(groups[tag], cards, 0), groups[tag]);
  }
  for (const focus of ["balanced", "news", "life"]) {
    const words = computeBase(focus);
    assert.deepEqual(reviewQueue(words, cards, 0), []);
    assert.deepEqual(reviewQueue(words, cards, 15), words.slice(0, 15));
  }
});

test("枪牌和 CASI 的基础词与考试场景分别直达，合起来覆盖整个专题", () => {
  for (const tag of ["firearms", "casi"]) {
    const basics = examCards(tag, "basics");
    const scenes = examCards(tag);
    assert.ok(basics.length > 0 && basics.every((w) => !w.section));
    assert.ok(scenes.length > 0 && scenes.every((w) => w.section));
    const combined = [...basics, ...scenes];
    assert.equal(combined.length, VOCAB_SPLIT.groups[tag].length);
    assert.deepEqual(new Set(combined.map(keyOf)), new Set(VOCAB_SPLIT.groups[tag].map(keyOf)));
  }
});

test("复习按到期时间排序，穿插新词，今日额度耗尽后仍可复习", (t) => {
  t.mock.method(Date, "now", () => 100);
  const list = ["old", "new", "later", "first", "today", "another"].map((w) => ({ w }));
  const cards = { old: { due: 90 }, first: { due: 10 }, today: { due: 100 }, later: { due: 101 } };
  assert.deepEqual(reviewQueue(list, cards, 1).map(keyOf), ["first", "old", "new", "today"]);
  assert.deepEqual(reviewQueue(list, cards, -1).map(keyOf), ["first", "old", "today"]);
});

test("同形词、专题和俗语的复习进度互不影响", () => {
  const list = [
    { w: "pal", tag: "life" },
    { w: "PAL", tag: "firearms" },
    { w: "Pal", idiom: true },
  ];
  const cards = { pal: { due: 0 }, "i:pal": { due: Number.MAX_SAFE_INTEGER } };
  assert.deepEqual(reviewQueue(list, cards, 1).map(keyOf), ["pal", "firearms:pal"]);
});

test("连续记得会延长间隔，遗忘后一分钟到期并重新开始", (t) => {
  t.mock.method(Date, "now", () => 1000);
  const first = nextState(undefined, 2);
  const second = nextState(first, 2);
  const forgotten = nextState(second, 0);
  assert.deepEqual([first.iv, second.iv, forgotten.iv], [1, 3, 0]);
  assert.equal(forgotten.reps, 0);
  assert.equal(forgotten.lapses, 1);
  assert.equal(ivLabel(forgotten), "1分钟");
  const list = [{ w: "snow" }];
  const cards = { snow: forgotten };
  assert.deepEqual(dueCards(list, cards, 60999), []);
  assert.deepEqual(dueCards(list, cards, 61000), list);
  assert.equal(nextState(forgotten, 2).iv, 1);
});

test("评分接受大小写、缩写、数字、连字符和百分比的等价表达", () => {
  assert.equal(compare("Snowboard!", "snowboard").score, 100);
  assert.equal(compare("I’m 25% faster.", "I am twenty-five percent faster").score, 100);
  assert.equal(compare("Are you ready?", "").score, 0);
});

test("识别结果取最高分，标出原句漏词及实际说错的词", () => {
  const result = bestOf("Turn left now", ["Take a break", "turn right now"]);
  assert.equal(result.score, 67);
  assert.deepEqual(result.missed, ["left"]);
  assert.deepEqual(result.tOk, [true, false, true]);
  assert.deepEqual(result.uOk, [true, false, true]);
});

test("沿用第一版、用户名列表和最近登录记录的存储键", () => {
  assert.equal(KEY_OLD, "maple-en-v1");
  assert.equal(USERS_KEY, "maple-en-users");
  assert.equal(LAST_KEY, "maple-en-last");
  assert.equal(userKey(slugOf("  Maple   中 ")), "maple-en-v1:u:maple-+4e2d");
});

test("导入旧备份保留进度并补齐缺省设置，拒绝无效 JSON 或设置格式", () => {
  const old = { settings: { newPerDay: 7 }, cards: { snow: { iv: 3 } }, dictIdx: { 2: 9 } };
  const loaded = parseState(JSON.stringify(old));
  assert.deepEqual(loaded.cards, old.cards);
  assert.equal(loaded.settings.newPerDay, 7);
  assert.equal(loaded.settings.focus, "balanced");
  assert.deepEqual(loaded.dictIdx, { 1: 0, 2: 9, 3: 0 });
  assert.deepEqual(parseState({ settings: {} }).cards, {});
  assert.equal(parseState("{broken"), null);
  assert.equal(parseState({ settings: [] }), null);
  assert.equal(parseState({ settings: {}, custom: null }), null);
  assert.equal(parseState({ settings: {}, cards: [] }), null);
  assert.equal(parseState({ settings: {}, days: null }), null);
});
