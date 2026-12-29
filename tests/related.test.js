import assert from "node:assert/strict";
import test from "node:test";
import common from "../src/content/dictionary/relations-common.js";
import data from "../src/content/dictionary/relations.js";
import { parts } from "../src/content/pos/index.js";
import { relatedWords } from "../src/features/dictionary/related.js";

test("查词关系按词性选义，切换后不会把礼物、展示和在场的混在一起", async () => {
  const noun = await relatedWords("   PRESENT ", "n");
  const verb = await relatedWords("present", "v");
  const adj = await relatedWords("present", "adj");
  assert.deepEqual(noun.synonyms[0], { word: "gift", zh: "礼物" });
  assert.equal(verb.synonyms[0].word, "show");
  assert.ok(!verb.synonyms.some(({ word }) => word === "gift"));
  assert.ok(adj.antonyms.some(({ word }) => word === "absent"));
  assert.equal((await relatedWords("fast", "n")).antonyms.length, 0);
  assert.equal((await relatedWords("fast", "adv")).antonyms[0].word, "slowly");
});

test("优先教材和常用义项，补充词典可查询同义词集与直接反义词", async () => {
  assert.equal((await relatedWords("federal", "adj")).synonyms[0].word, "national");
  assert.equal((await relatedWords("serendipity")).synonyms[0].zh, "意外之喜");
  assert.ok((await relatedWords("sofa", "n")).synonyms.some(({ word }) => word === "couch"));
  assert.ok((await relatedWords("ascend", "v")).antonyms.some(({ word }) => word === "descend"));
  assert.ok((await relatedWords("abundant", "adj")).antonyms.some(({ word }) => word === "scarce"));
  for (const word of [null, " ", "unlisted-maple-test"]) {
    assert.deepEqual(await relatedWords(word), { synonyms: [], antonyms: [] });
  }
});

test("本地关系包保留授权，词性和中文释义有效，同一义项无自指或重复", () => {
  const [licenses, rows] = data.split("\n---\n");
  assert.match(licenses, /WordNet 3\.0 Copyright 2006 by Princeton University/);
  assert.match(licenses, /Francis Bond, Shan Wang/);
  assert.match(licenses, /Copyright \(c\) 2025 Linwei/);
  assert.ok(rows.split("\n").length > 10000);
  for (const table of [common, rows]) {
    const seen = new Set();
    for (const row of table.trim().split("\n")) {
      const [word, pos, same, opposite, extra] = row.split("|");
      const key = word + "|" + pos;
      assert.ok(word && Object.hasOwn(parts, pos) && !seen.has(key), row);
      seen.add(key);
      assert.ok(!extra && (same || opposite), row);
      const targets = new Set([word]);
      for (const entries of [same, opposite]) {
        if (!entries) continue;
        for (const pair of entries.split(";")) {
          const [name, zh, rest] = pair.split("=");
          assert.ok(name && !targets.has(name) && /[一-鿿]/.test(zh) && !rest, row);
          targets.add(name);
        }
      }
    }
  }
});
