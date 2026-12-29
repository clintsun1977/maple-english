import assert from "node:assert/strict";
import test from "node:test";
import { ALL_WORDS, extraOf, keyOf, matchesWord } from "../src/features/vocabulary/catalog.js";
import { partCode, parts } from "../src/content/pos/index.js";
import first from "../src/content/senses/core-ak.js";
import last from "../src/content/senses/core-lz.js";
import general from "../src/content/senses/general.js";
import topics from "../src/content/senses/topics.js";
import { sensesFor, otherSenses } from "../src/content/senses/index.js";

const cards = new Map(ALL_WORDS.map((w) => [keyOf(w), w]));
const usages = (word) => sensesFor(cards.get(word), extraOf(cards.get(word)));

test("每条补充用法都能找到原卡，且每个词性只有一组独立的释义和双语例句", () => {
  const rows = [first, last, general, topics].flatMap((table) => table.trim().split("\n").filter(Boolean));
  const overrides = new Set();
  for (const row of rows) {
    const fields = row.split("|");
    const [key, , , , , primary] = fields;
    assert.ok(cards.has(key), key);
    assert.ok(fields.length === 5 || fields.length === 6, row);
    if (primary) {
      assert.equal(overrides.has(key), false, key);
      overrides.add(key);
      assert.equal(usages(key)[0].zh, primary);
    }
  }
  let total = 0;
  for (const [key, w] of cards) {
    const senses = usages(key);
    if (senses.length === 1) continue;
    total += senses.length - 1;
    assert.equal(senses[0].pos, partCode(w), key);
    assert.equal(senses[0].ex, w.ex, key);
    assert.equal(new Set(senses.map((s) => s.pos)).size, senses.length, key);
    assert.equal(new Set(senses.map((s) => s.ex)).size, senses.length, key);
    for (const { pos, zh, ex, exZh } of senses) {
      assert.ok(Object.hasOwn(parts, pos), key);
      assert.match(zh, /\p{Script=Han}/u, key);
      assert.match(ex, /[a-z]/i, key);
      assert.match(exZh, /\p{Script=Han}/u, key);
      if (pos !== partCode(w)) assert.ok(ex.toLowerCase().includes(w.w.toLowerCase()), key);
    }
  }
  assert.equal(total, rows.length);
});

test("拆分混写释义，查找补充用法时保留原学习卡和专题范围", () => {
  const present = usages("present");
  assert.deepEqual(
    present.map((s) => s.pos),
    ["n", "adj", "v"],
  );
  assert.equal(present[0].zh, "礼物；现在");
  assert.match(present[1].zh, /在场/);
  assert.match(present[2].zh, /展示/);
  assert.ok(matchesWord(cards.get("present"), "在场的"));
  assert.ok(matchesWord(cards.get("present"), "our findings"));
  assert.ok(matchesWord(cards.get("demographic"), "特定人群"));
  assert.deepEqual(
    usages("light").map((s) => s.pos),
    ["adj", "n", "v", "adv"],
  );
  assert.equal(usages("record")[0].pos, "v");
  assert.equal(usages("federal").length, 1);
  assert.ok(usages("slang:cringe").length > 1);
  assert.deepEqual(otherSenses({ w: "present", idiom: true }), []);
});

test("自添词只使用自己填写的用法，旧备份不需要补填词性", () => {
  const old = { w: "present", zh: "礼物", ex: "Here's a present.", tag: "mine" };
  assert.deepEqual(otherSenses(old), []);
  const verb = { pos: "v", zh: "展示", ex: "I will present my design." };
  const card = {
    ...old,
    pos: "n",
    senses: [
      null,
      verb,
      verb,
      { ...verb, pos: "n" },
      { ...verb, pos: "constructor" },
      { ...verb, pos: "adj", ex: "" },
    ],
  };
  assert.deepEqual(otherSenses(card), [verb]);
  assert.ok(matchesWord(card, "展示"));
});
