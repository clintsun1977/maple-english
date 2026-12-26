import assert from "node:assert/strict";
import { test } from "node:test";
import { papers } from "../src/content/mock/index.js";
import casi from "../src/content/mock/casi.js";
import firearms from "../src/content/mock/firearms.js";
import { drawQuestions, gradeAnswer } from "../src/features/mock/grading.js";
import { EXAMS } from "../src/content/topics.js";
import { readFileSync } from "node:fs";
import { clipKey } from "../src/speech/voices.js";

const recordings = JSON.parse(readFileSync(new URL("../server/recordings.json", import.meta.url)));
for (const [category, dataset] of Object.entries({ casi, firearms })) {
  const pool = papers[category];
  test(category + " 每道模拟题均有本地双人示范、独立情境及可验证的答题要点", () => {
    assert.ok(pool.length >= 50);
    assert.equal(new Set(pool.map((q) => q.id)).size, pool.length);
    for (const [i, q] of pool.entries()) {
      assert.ok(q.scene.startsWith(category + "-"));
      assert.ok(EXAMS[category].sections[q.scene.slice(category.length + 1)]);
      assert.ok(q.context.trim());
      assert.equal(q.question.who, "them");
      assert.equal(q.answer.who, "you");
      assert.ok(recordings[clipKey("am_michael", q.question.en)]);
      assert.ok(recordings[clipKey("af_bella", q.answer.en)]);
      assert.ok(q.points.length && q.points.length <= 3);
      for (const pattern of [
        q.reject,
        q.negatives,
        ...q.points.map(([, alternatives]) => alternatives),
      ].filter(Boolean)) {
        for (const phrase of pattern.split("|")) assert.match(phrase, /^[a-z0-9]+\*?( [a-z0-9]+\*?)*$/, q.id);
      }
      for (const sample of [q.answer.en, ...dataset[i].examples]) {
        const result = gradeAnswer(q, sample);
        assert.equal(result.status, "complete", q.id + " " + sample);
        assert.ok(result.points.every((p) => p.hit));
      }
      for (const sample of [
        ...dataset[i].wrong,
        q.question.en,
        "I like coffee and chocolate.",
        "I don't know.",
        " ",
      ]) {
        assert.notEqual(gradeAnswer(q, sample).status, "complete", q.id + " " + sample);
      }
    }
  });
  test(category + " 每组五道不重复的独立题，重开一轮避开上轮", () => {
    const before = pool.slice();
    const first = drawQuestions(pool);
    const second = drawQuestions(pool, first);
    for (const exam of [first, second]) {
      assert.equal(exam.length, 5);
      assert.equal(new Set(exam.map((q) => q.scene)).size, 5);
    }
    assert.equal(new Set(first.concat(second)).size, 10);
    assert.deepEqual(pool, before);
  });
}

test("允许自由改写和正常的否定短语，整词区分、漏答、反义和复读分别处理", () => {
  const q = papers.casi.find((q) => q.id === "casi-demo/4");
  assert.equal(gradeAnswer(q, "I'll stay here till you give me the signal.").status, "complete");
  assert.equal(gradeAnswer(q, "I've got a signal.").status, "partial");
  assert.equal(gradeAnswer(q, "My takeaway was great.").status, "missed");
  assert.equal(gradeAnswer(q, "I’m not going to wait for your signal.").status, "review");
  assert.equal(gradeAnswer(q, q.question.en).status, "review");
  const q2 = papers.casi.find((q) => q.id === "casi-linked/1");
  assert.equal(gradeAnswer(q2, "Um... faster.").status, "review");
  const q3 = papers.firearms.find((q) => q.id === "firearms-clarify/1");
  assert.equal(gradeAnswer(q3, "I didn’t catch that, could you say it again?").status, "complete");
  assert.equal(gradeAnswer(q3, "I didn’t catch that. You shouldn't repeat it.").status, "review");
});
