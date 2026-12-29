import assert from "node:assert/strict";
import test from "node:test";
import { parts, partOfSpeech } from "../src/content/pos/index.js";
import core from "../src/content/pos/core.js";
import general from "../src/content/pos/general.js";
import expressions from "../src/content/pos/expressions.js";
import { ALL_WORDS, keyOf } from "../src/features/vocabulary/catalog.js";

test("内置词卡逐个标注，词条键、拼写和大小写与教材一致", () => {
  const labels = new Map();
  for (const [tag, groups] of Object.entries({ general, core, ...expressions })) {
    for (const [code, words] of Object.entries(groups)) {
      assert.ok(Object.hasOwn(parts, code), code);
      for (const w of words) {
        const key = keyOf({ tag, w });
        assert.ok(!labels.has(key), key);
        labels.set(key, w);
      }
    }
  }
  assert.equal(labels.size, ALL_WORDS.length);
  for (const card of ALL_WORDS) {
    assert.equal(labels.get(keyOf(card)), card.w);
    assert.ok(partOfSpeech(card), card.w);
  }
});

test("词性取本句用法，区分同形词、缩写和短语", () => {
  for (const [id, code] of [
    ["federal", "adj"],
    ["cold", "n"],
    ["record", "v"],
    ["pretty", "adv"],
    ["present", "n"],
    ["pal", "n"],
    ["firearms:pal", "abbr"],
    ["chat:lol", "abbr"],
    ["slang:meme", "n"],
    ["look into", "vp"],
    ["casi:show me", "vp"],
  ]) {
    const card = ALL_WORDS.find((word) => keyOf(word) === id);
    assert.ok(card, id);
    assert.deepEqual(partOfSpeech(card), parts[code], id);
  }
});

test("生词可自选词性，无标注的旧档案和非法字段不显示标签", () => {
  const word = { w: "my example", tag: "mine" };
  assert.deepEqual(partOfSpeech({ ...word, pos: "np" }), parts.np);
  for (const pos of [undefined, "", "toString", "__proto__", ["v"], "<script>"])
    assert.equal(partOfSpeech({ ...word, pos }), undefined);
  assert.equal(partOfSpeech({ w: "present", idiom: true }), undefined);
});
