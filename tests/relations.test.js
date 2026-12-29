import assert from "node:assert/strict";
import test from "node:test";
import { relationsFor } from "../src/content/relations/index.js";
import groups from "../src/content/relations/groups.js";
import contexts from "../src/content/relations/contexts.js";
import dictionary from "../src/content/relations/dictionary.js";
import foundation from "../src/content/relations/foundation.js";
import phrasal from "../src/content/relations/phrasal.js";
import verbs from "../src/content/relations/verbs.js";
import chat from "../src/content/relations/chat.js";
import slang from "../src/content/relations/slang.js";
import life from "../src/content/relations/life.js";
import { computeBase, examCards, VOCAB_SPLIT } from "../src/features/vocabulary/catalog.js";

const hasWord = (items, match) => items.some(({ word }) => word === match);

test("starter cards, phrasal expressions, online vocabulary and exam basics have related expressions", async () => {
  const { phrasal, slang, chat } = VOCAB_SPLIT.groups;
  for (const card of [
    ...computeBase("balanced").slice(0, 500),
    ...phrasal,
    ...slang,
    ...chat,
    ...examCards("casi", "basics"),
    ...examCards("firearms", "basics"),
  ]) {
    assert.ok((await relationsFor(card)).synonyms.length, card.w);
  }
});

test("common words have both similar and contrasting terms with Chinese meanings", async () => {
  for (const [w, same, opposite] of [
    ["  HaPpY ", "glad", "sad"],
    ["good", "great", "bad"],
    ["important", "significant", "unimportant"],
    ["big", "large", "small"],
    ["fast", "quick", "slow"],
    ["light", "lightweight", "heavy"],
    ["available", "free", "unavailable"],
    ["federal", "national", "non-federal"],
  ]) {
    const { synonyms, antonyms } = await relationsFor({ w });
    assert.ok(hasWord(synonyms, same), w);
    assert.ok(hasWord(antonyms, opposite), w);
  }
});

test("card sense wins over generic word groups and has no invented opposite", async () => {
  const provincial = await relationsFor({ w: "provincial", tag: "news" });
  assert.ok(hasWord(provincial.synonyms, "province-level"));
  assert.deepEqual(provincial.antonyms, []);
  assert.ok(hasWord((await relationsFor({ w: "riding" })).synonyms, "constituency"));
  assert.ok(hasWord((await relationsFor({ w: "subway" })).synonyms, "metro"));
  assert.ok(hasWord((await relationsFor({ w: "investigate" })).synonyms, "look into"));
});

test("a topic can teach a distinct meaning for the same spelling", async () => {
  const ordinary = await relationsFor({ w: "pal" });
  const topic = await relationsFor({ w: "PAL", tag: "firearms" });
  assert.ok(hasWord(ordinary.synonyms, "friend"));
  assert.ok(!hasWord(topic.synonyms, "friend"));
  assert.ok(hasWord(topic.synonyms, "Possession and Acquisition Licence"));
  assert.ok(hasWord((await relationsFor({ w: "  Go   Viral ", tag: "slang" })).synonyms, "spread rapidly"));
});

test("unknown words, idioms and invalid cards have empty results", async () => {
  for (const card of [undefined, {}, { w: 3 }, { w: "___" }, { w: "fast", idiom: true }]) {
    assert.deepEqual(await relationsFor(card), { synonyms: [], antonyms: [] });
  }
});

test("all offline relations have a Chinese gloss and no duplicates or self-references", async () => {
  const ids = new Set();
  for (const group of groups.trim().split("\n")) {
    for (const side of group.split("|")) {
      for (const word of side.slice(0, side.lastIndexOf(" ")).split(",")) ids.add(word);
    }
  }
  for (const rows of [contexts, dictionary, foundation, phrasal, verbs, life, chat, slang]) {
    for (const row of rows.trim().split("\n")) {
      if (row) ids.add(row.split("|")[0]);
    }
  }
  for (const id of ids) {
    const [tag, w] = id.includes(":") ? id.split(":") : [undefined, id];
    const { synonyms, antonyms } = await relationsFor({ w, tag });
    const seen = new Set([w.toLowerCase()]);
    for (const { word, zh } of [...synonyms, ...antonyms]) {
      assert.ok(word.trim() && !/\p{Script=Han}/u.test(word), id + " " + word);
      assert.match(zh, /\p{Script=Han}/u, id + " " + zh);
      assert.ok(!seen.has(word.toLowerCase()), id + " " + word);
      seen.add(word.toLowerCase());
    }
  }
});
