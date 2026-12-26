import test from "node:test";
import assert from "node:assert/strict";
import { parseState } from "../src/core/profile.js";
import { lessons, lessonById } from "../src/content/pronunciation.js";
import {
  dailyPlan,
  observations,
  recommendedTopic,
  recordAttempt,
  weekly,
} from "../src/features/pronunciation/history.js";
import { report } from "../src/features/pronunciation/report.js";
import { wordBreakdown } from "../src/features/shadow/phone-view.js";

const monday = new Date(2026, 11, 28, 12);
const sunday = new Date(2026, 11, 27, 23);
function read(heard = "") {
  const ok = heard === "s";
  const phones = [
    { expected: "k", heard: "k", state: "match" },
    { expected: "æ", heard: "ɛ", state: "uncertain" },
    { expected: "t", heard: "t", state: "match" },
    { expected: "s", heard, state: ok ? "match" : "issue" },
  ];
  return {
    score: 94,
    passed: ok,
    sounds: { score: 89, words: [{ word: "cats", index: 0, phones }] },
    rhythm: { practice: { stress: { total: 2, issues: 0 }, phrasing: { total: 3, issues: 0 } } },
    recording: { samples: [1234] },
    heard: "i see two cat",
  };
}

test("18 组专项有成对的示范，每个词都有包含这个词的练习句", () => {
  assert.equal(lessonById.size, 18);
  const examples = new Set();
  for (const lesson of lessons) {
    assert.equal(lesson.items.length, 2);
    assert.ok(lesson.cue.length > 10);
    for (const item of lesson.items) {
      assert.ok(item.ipa && item.meaning);
      assert.ok(
        item.line
          .toLowerCase()
          .split(/[^a-z]+/)
          .includes(item.word.toLowerCase()),
      );
      examples.add(item.line);
    }
  }
  assert.equal(examples.size, 36);
});

test("档案区分可靠音、词尾与韵律，待复测和不确定的音不进入统计", () => {
  const sample = read();
  assert.deepEqual(observations(sample), {
    plural: { total: 1, issues: 1 },
    stress: { total: 2, issues: 0 },
    phrasing: { total: 3, issues: 0 },
  });
  assert.equal(recommendedTopic(sample), "plural");
  assert.equal(observations({ ...sample, incomplete: true }).stress, undefined);
  assert.deepEqual(observations({ ...sample, review: true }), {});
  assert.deepEqual(observations({ ...sample, sounds: null }), {});
  assert.deepEqual(observations({ ...sample, score: 25 }), {});
  assert.equal(recommendedTopic(read("s")), undefined);
});

test("双向混淆优先推荐对应词对，普通词尾不推断为词形变化", () => {
  function topic(word, expected, heard) {
    const sample = read();
    sample.sounds.words = [{ word, phones: [{ expected, heard, state: "issue" }] }];
    return recommendedTopic(sample);
  }
  assert.equal(topic("vest", "v", "f"), "fv");
  assert.equal(topic("vest", "v", "w"), "vw");
  assert.equal(topic("sink", "s", "θ"), "th");
  assert.equal(topic("walked", "t", ""), "past");
  assert.equal(topic("bed", "d", ""), "coda");
  assert.notEqual(topic("this", "s", ""), "plural");
});

test("按本机周一划分统计，旧备份兼容、用户独立，导出只有汇总和编号", () => {
  const a = parseState({ settings: {} });
  const b = parseState({ settings: {} });
  a.pronunciation = recordAttempt(a.pronunciation, read(), undefined, sunday);
  a.pronunciation = recordAttempt(a.pronunciation, read("s"), "plural", monday);
  const text = JSON.stringify(a.pronunciation);
  assert.doesNotMatch(text, /cats|i see|recording|samples|1234/);
  const loaded = parseState(JSON.stringify(a));
  const { previous, current, lifetime } = weekly(loaded.pronunciation, monday);
  assert.deepEqual(previous.plural, { total: 1, issues: 1 });
  assert.deepEqual(current.plural, { total: 1, issues: 0 });
  assert.deepEqual(lifetime.plural, { total: 2, issues: 1 });
  assert.deepEqual(b.pronunciation, {});
  assert.doesNotMatch(report(loaded.pronunciation, "<script>alert(1)</script>"), /<script>/);
  const later = recordAttempt(a.pronunciation, read("s"), null, new Date(2027, 5, 1));
  assert.equal(Object.keys(later.days).length, 1);
  assert.equal(later.lifetime.plural.total, 3);
});

test("日练优先反复出现的问题，当天练习后固定，重复通过不累计，跨日更新", () => {
  let history = {};
  for (let i = 0; i < 3; i++) history = recordAttempt(history, read(), undefined, sunday);
  const plan = dailyPlan(history, monday);
  assert.equal(plan.ids[0], "plural");
  assert.equal(new Set(plan.ids).size, 3);
  history = recordAttempt(history, read(), "plural", monday);
  assert.deepEqual(history.plan.done, []);
  for (let i = 0; i < 2; i++) history = recordAttempt(history, read("s"), "plural", monday);
  assert.deepEqual(history.plan.ids, plan.ids);
  assert.deepEqual(history.plan.done, ["plural"]);
  assert.deepEqual(dailyPlan(history, new Date(2026, 11, 29)).done, []);
  const malformed = { plan: { ...plan, ids: ["<script>", "plural", "th"] } };
  assert.ok(dailyPlan(malformed, monday).ids.every((id) => lessonById.has(id)));
});

test("逐音素结果标出漏音并转义用户文本", () => {
  const { sounds } = read();
  sounds.words[0].word = "<i>cats</i>";
  sounds.evidence = [{ word: sounds.words[0].word, focus: true }];
  sounds.problemIndices = [0];
  const html = wordBreakdown(sounds);
  assert.match(html, /可能漏读/);
  assert.match(html, /&lt;i&gt;cats/);
  assert.doesNotMatch(html, /<i>cats/);
});
