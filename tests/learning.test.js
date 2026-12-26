import assert from "node:assert/strict";
import test from "node:test";
import { VOCAB } from "../src/content/index.js";
import { KEY_OLD, LAST_KEY, USERS_KEY, parseState, slugOf, userKey } from "../src/core/profile.js";
import { bestOf, compare } from "../src/features/speaking/score.js";
import { computeBase, keyOf } from "../src/features/vocabulary/catalog.js";
import { dueCards, ivLabel, nextState, reviewQueue } from "../src/features/vocabulary/review.js";

test("三种学习方向只改变顺序，每张词卡恰好出现一次", () => {
  const expected = new Set(VOCAB.map(keyOf));
  for (const focus of ["balanced", "news", "life"]) {
    const words = computeBase(focus);
    assert.equal(words.length, expected.size);
    assert.deepEqual(new Set(words.map(keyOf)), expected);
    if (focus === "balanced") assert.equal(words[0].w, "federal");
    else assert.equal(words[0].tag, focus);
  }
});

test("各方向从首批综合新词就穿插流行语和缩写，专题学过的词不会重复算新词", () => {
  const slang = VOCAB.filter((w) => w.tag === "slang");
  const chat = VOCAB.filter((w) => w.tag === "chat");
  const internet = (list) => list.filter((w) => w.tag === "slang" || w.tag === "chat");
  for (const focus of ["balanced", "news", "life"]) {
    const words = computeBase(focus);
    const first = reviewQueue(words, {}, 15);
    assert.deepEqual(internet(first).map(keyOf), ["slang:meme", "chat:lol"]);
    assert.deepEqual(
      internet(words),
      slang.flatMap((w, i) => [w, chat[i]]),
    );
    const seen = { "slang:meme": { due: Number.MAX_SAFE_INTEGER }, "chat:lol": { due: 0 } };
    assert.deepEqual(internet(reviewQueue(words, seen, 15)).map(keyOf), ["chat:lol"]);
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
