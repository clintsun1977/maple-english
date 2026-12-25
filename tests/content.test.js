import assert from "node:assert/strict";
import test from "node:test";
import {
  VOCAB,
  VOCAB_INITIAL,
  VOCAB_TOPICS,
  EXTRA,
  vocabKey,
  DICTATION,
  SCENARIOS,
  SCENE_CATS,
  IDIOMS,
  IDIOM_CATS,
  ORIGINS,
} from "../src/content/index.js";

test("词库按原学习顺序加载，每张词卡都有释义、音标和双语例句", () => {
  assert.equal(VOCAB_INITIAL, 124);
  assert.equal(VOCAB[0].w, "federal");
  assert.equal(VOCAB[VOCAB_INITIAL].w, "apartment");
  assert.equal(new Set(VOCAB.map(vocabKey)).size, 6414);
  for (const word of VOCAB) {
    const key = vocabKey(word);
    const info = EXTRA[key];
    assert.ok(word.zh && word.ex && info?.ipa && info.en && info.exZh, key);
  }
});

test("四个专题独立计数，缩写保留英文全称和朗读提示", () => {
  const counts = {};
  for (const tag of Object.keys(VOCAB_TOPICS)) {
    const words = VOCAB.filter((word) => word.tag === tag);
    counts[tag] = words.length;
    assert.equal(new Set(words.map(vocabKey)).size, words.length);
  }
  assert.deepEqual(counts, { firearms: 40, casi: 60, slang: 40, chat: 40 });
  assert.equal(EXTRA["chat:lol"].en, "laughing out loud");
  assert.equal(EXTRA["chat:lol"].say, "L O L");
});

test("同形的通用词与专题词分别保留原学习键和释义", () => {
  assert.equal(vocabKey({ w: "Pal", tag: "life" }), "pal");
  assert.equal(vocabKey({ w: "PAL", tag: "firearms" }), "firearms:pal");
  assert.match(EXTRA.pal.en, /friend/);
  assert.equal(EXTRA["firearms:pal"].en, "Possession and Acquisition Licence");
  assert.match(EXTRA.salty.en, /salt/);
  assert.match(EXTRA["slang:salty"].en, /annoyed/);
});

test("俗语保留原分类、来源和双语例句", () => {
  assert.equal(new Set(IDIOMS.map((item) => item.w.toLowerCase())).size, 2015);
  for (const item of IDIOMS) {
    assert.ok(item.idiom && IDIOM_CATS[item.tag] && ORIGINS[item.w.toLowerCase()], item.w);
    assert.ok(item.zh && item.en && item.ex && item.exZh, item.w);
  }
});

test("三级听写和情景对话完整，情景 ID 可继续关联学习进度", () => {
  assert.equal(DICTATION.length, 1004);
  assert.deepEqual(
    [1, 2, 3].map((level) => DICTATION.filter((line) => line.lv === level).length),
    [363, 347, 294],
  );
  assert.ok(DICTATION.every((line) => line.en && line.zh));
  assert.equal(SCENARIOS.length, 100);
  assert.equal(new Set(SCENARIOS.map((scene) => scene.id)).size, SCENARIOS.length);
  const categories = new Set(SCENE_CATS.map(([tag]) => tag));
  for (const scene of SCENARIOS) {
    assert.ok(scene.id && categories.has(scene.cat) && scene.lines.length, scene.id);
    assert.ok(
      scene.lines.every((line) => ["them", "you"].includes(line.who) && line.en && line.zh),
      scene.id,
    );
  }
});
