import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT, parseState } from "../src/core/profile.js";
import { dateKey } from "../src/core/dates.js";
import { keyOf } from "../src/features/vocabulary/catalog.js";
import {
  dueCards,
  recordStudy,
  remainingReviews,
  reviewLimit,
  reviewQueue,
} from "../src/features/vocabulary/review.js";

const oldCard = (due) => ({ due, ef: 2.5, iv: 2, reps: 1, lapses: 0 });

test("复习默认随新词数变化，自定上限保存后可恢复自动模式", () => {
  assert.equal(reviewLimit(DEFAULT.settings), 45);
  const { settings } = parseState({ settings: { newPerDay: 7 } });
  assert.equal(reviewLimit(settings), 21);
  settings.newPerDay = 12;
  assert.equal(reviewLimit(settings), 36);
  settings.reviewPerDay = 19;
  const restored = parseState(JSON.stringify({ settings }));
  restored.settings.newPerDay = 30;
  assert.equal(reviewLimit(restored.settings), 19);
  restored.settings.reviewPerDay = null;
  assert.equal(reviewLimit(restored.settings), 90);
  assert.equal(remainingReviews({ reviewPerDay: 0 }, { rv: 3 }), 0);
});

test("缺课多天只排今天的复习量，优先最早到期的词，不删除未排到的进度", (t) => {
  const now = new Date(2026, 10, 29, 15).getTime();
  t.mock.method(Date, "now", () => now);
  const words = Array.from({ length: 80 }, (_, i) => ({ w: "word" + i }));
  const cards = Object.fromEntries(
    words.map((w, i) => [keyOf(w), oldCard(new Date(2026, 7, i + 1).getTime())]),
  );
  const snapshot = structuredClone(cards);
  const settings = { newPerDay: 15 };
  const day = { nw: 14, rv: 10 };
  const limit = remainingReviews(settings, day);
  const shuffled = [...words].reverse();
  assert.equal(limit, 35);
  assert.deepEqual(dueCards(shuffled, cards, now, limit), words.slice(0, 35));
  const next = { w: "new" };
  const queue = reviewQueue([...shuffled, next], cards, 1, limit);
  assert.deepEqual(queue.slice(0, 3), [words[0], words[1], next]);
  assert.equal(queue.length, 36);
  assert.deepEqual(cards, snapshot);
  for (const word of queue) recordStudy(word, cards, day, 2);
  assert.deepEqual(day, { nw: 15, rv: 45 });
  assert.deepEqual(reviewQueue(words, cards, 0, remainingReviews(settings, day)), []);
  assert.deepEqual(dueCards(words, cards, now, remainingReviews(settings, {})), words.slice(35));
});

test("同日忘词重试不重复扣额度，跨天按本地日历更新，综合和专题共用当日上限", (t) => {
  let now = new Date(2026, 11, 29, 23, 56).getTime();
  t.mock.method(Date, "now", () => now);
  const settings = { newPerDay: 5, reviewPerDay: 1 };
  const pal = { w: "pal" };
  const exam = { w: "PAL", tag: "firearms" };
  const fresh = { w: "family" };
  const cards = { pal: oldCard(1), "firearms:pal": oldCard(2) };
  const day = { nw: 0, rv: 0 };
  recordStudy(exam, cards, day, 0);
  recordStudy(fresh, cards, day, 0);
  const remaining = remainingReviews(settings, day);
  assert.equal(remaining, 0);
  assert.deepEqual(reviewQueue([pal, fresh, exam], cards, 0, remaining), []);
  now += 60000;
  assert.deepEqual(reviewQueue([pal, fresh, exam], cards, 0, remaining), [fresh, exam]);
  recordStudy(exam, cards, day, 0);
  recordStudy(fresh, cards, day, 2);
  assert.deepEqual(day, { nw: 1, rv: 1 });
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  assert.notEqual(dateKey(new Date(now)), dateKey(next));
  now = next.getTime();
  assert.deepEqual(reviewQueue([exam, pal], cards, 0, remainingReviews(settings, {})), [pal]);
  const tomorrow = { nw: 0, rv: 0 };
  recordStudy(exam, cards, tomorrow, 2);
  assert.deepEqual(tomorrow, { nw: 0, rv: 1 });
});

test("旧档当天新学的词不占名额，俗语保留单独的复习计数", () => {
  const cards = { maple: { ...oldCard(0), t0: Date.now() } };
  const day = { nw: 1, rv: 0 };
  const word = { w: "maple" };
  assert.deepEqual(reviewQueue([word], cards, 0, 0), [word]);
  recordStudy(word, cards, day, 2);
  const idiom = { ...word, idiom: true };
  recordStudy(idiom, cards, day, 0);
  recordStudy(idiom, cards, day, 2);
  assert.deepEqual(day, { nw: 1, rv: 0, nwI: 1, rvI: 1 });
});
