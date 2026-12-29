import test from "node:test";
import assert from "node:assert/strict";
import corpus from "../src/content/dictionary/usage.js";
import reference from "../src/content/dictionary/reference.js";
import { sensesFor } from "../src/content/senses/index.js";
import { partIpa } from "../src/content/senses/sounds.js";
import { courseIndex, everydayIndex } from "../src/features/dictionary/search.js";
import { dictionarySenses, lookupSenses, studyCard, usageFor } from "../src/features/dictionary/study.js";
import { selectedWordPlan } from "../src/features/shadow/phone-units.js";

test("同一词性合并，保存和恢复时不把语料重复分配给多个词义", async () => {
  const item = { word: "cinnamon", zh: "n. 肉桂；adj. 肉桂色的" };
  assert.deepEqual(dictionarySenses("n. 展示；vt. 展现；vi. 出现；v. 展现"), [
    { pos: "n", zh: "展示", ex: "" },
    { pos: "v", zh: "展现；出现", ex: "" },
  ]);
  const card = studyCard(item, lookupSenses(item));
  Object.assign(card, await usageFor("Cinnamon"));
  assert.match(card.ex, /cinnamon/i);
  assert.ok(card.source);
  const [saved] = courseIndex([JSON.parse(JSON.stringify(card))]);
  assert.deepEqual(
    saved.senses.map((s) => [s.pos, s.zh, s.ex]),
    [
      ["n", "肉桂", card.ex],
      ["adj", "肉桂色的", ""],
    ],
  );
  assert.equal(saved.card.source, card.source);
});

test("查阅旧版生词时不改写原卡，有自填例句时保留原文", async () => {
  const old = { w: "house", zh: "n. 房子；vt. 安置", ex: "", pos: "", tag: "mine" };
  const [item] = courseIndex([Object.freeze(old)]);
  const senses = lookupSenses(item);
  const view = studyCard(item, senses);
  Object.assign(view, await usageFor(view.w));
  assert.equal(old.ex, "");
  assert.equal(view.pos, "n");
  assert.deepEqual(
    senses.map((s) => partIpa(view, s.pos)),
    ["haʊs", "haʊz"],
  );
  const [own] = courseIndex([{ ...old, ex: "I like this house." }]);
  assert.equal(lookupSenses(own), own.senses);
});

test("语料源、词头和例句互相对应，无例句时明确标成发音练习", async () => {
  const words = new Set();
  for (const line of reference.split("\n")) {
    const [word, zh] = line.split("|");
    assert.ok(dictionarySenses(zh).length, word);
    words.add(word.toLowerCase());
  }
  const seen = new Set();
  for (const row of corpus.split("\n")) {
    const [word, ex, zh, source] = row.split("\t");
    assert.ok(words.has(word) && !seen.has(word), word);
    seen.add(word);
    assert.ok(ex.toLowerCase().includes(word), word);
    assert.match(source, /^(CC0 )?#\d+/);
    if (zh) assert.match(source, / & #\d+/);
  }
  const fallback = await usageFor("invented-sample-word");
  assert.equal(fallback.practiceLine, true);
  assert.match(fallback.ex, /invented-sample-word/);
  assert.ok(!fallback.source);
});

test("词性读音和跟读计划对应，短语仍走原有分词流程", () => {
  const card = { w: "present", tag: "mine", fromDictionary: true };
  const plan = (pos) => selectedWordPlan(card.w, partIpa(card, pos))[0];
  assert.deepEqual(plan("n"), { word: "present", ipa: "pɹɛzənt", primary: 1 });
  assert.deepEqual(plan("adj"), plan("n"));
  assert.deepEqual(plan("v"), { word: "present", ipa: "pɹɪzɛnt", primary: 2 });
  assert.equal(selectedWordPlan("present"), undefined);
  assert.equal(selectedWordPlan("a present", "ˈprɛzənt"), undefined);
});

test("常用词的每种用法都附有中英例句，加入生词后词性一致", () => {
  const items = everydayIndex();
  assert.ok(items.length >= 269);
  for (const item of items) {
    const card = studyCard(item, lookupSenses(item));
    assert.deepEqual(sensesFor(card), item.senses, item.word);
    for (const sense of item.senses) assert.ok(sense.pos && sense.zh && sense.ex && sense.exZh, item.word);
  }
});
