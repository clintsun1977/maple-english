import test from "node:test";
import assert from "node:assert/strict";
import reference, { notice } from "../src/content/dictionary/reference.js";
import { parts } from "../src/content/pos/index.js";
import { partIpa } from "../src/content/senses/sounds.js";
import { validWordIpa } from "../server/word-ipa.js";
import { ALL_WORDS, IDIOM_LIST } from "../src/features/vocabulary/catalog.js";
import { courseIndex, everydayIndex, referenceIndex, search } from "../src/features/dictionary/search.js";

const everyday = everydayIndex();
const lessons = [...courseIndex([...ALL_WORDS, ...IDIOM_LIST]), ...everyday];
const dictionary = referenceIndex(reference, lessons);
const find = (q) => search(lessons, q, dictionary);

test("查词跨课程、专题、缩写全称与俗语，精确结果排在前面", () => {
  for (const [query, headword] of [
    [" Ｐｒｅｓｅｎｔ！ ", "present"],
    ["礼物", "present"],
    [" figure-out ", "figure out"],
    ["手枪", "handgun"],
    ["casi", "CASI"],
    ["l.o.l.", "LOL"],
    ["laughing  out loud", "LOL"],
    ["break a leg!", "break a leg"],
    ["政府", "government"],
    ["毛衣", "sweater"],
    ["Serendipity", "serendipity"],
  ]) {
    const { hits, exact } = find(query);
    assert.equal(exact?.word, headword, query);
    assert.equal(hits[0], exact);
  }
  assert.deepEqual(
    find("present").exact.senses.map((s) => s.pos),
    ["n", "adj", "v"],
  );
  assert.ok(find("颁发").hits.some((hit) => hit.word === "present"));
  assert.ok(find("break a leg").exact.card.idiom);
  assert.equal(find("handgun").exact.card.tag, "firearms");
  assert.equal(find("casi").exact.card.tag, "casi");
  assert.equal(find("meme").exact.card.tag, "slang");
});

test("词形还原覆盖复数、时态与不规则变化，直接词条依旧优先", () => {
  for (const [form, word] of Object.entries({
    ran: "run",
    running: "run",
    went: "go",
    took: "take",
    cats: "cat",
    were: "be",
    children: "child",
    skiing: "ski",
    walked: "walk",
    presented: "present",
  })) {
    const r = find(form);
    assert.equal(r.exact?.word, word, form);
    assert.ok(r.roots.includes(r.exact));
  }
  assert.equal(find("funding").exact.word, "funding");
  assert.ok(find("saw").hits.some((hit) => hit.word === "saw" && hit.zh.includes("锯子")));
  assert.ok(find("句号").hits.some((hit) => hit.word === "period"));
  assert.ok(find("period").exact.card);
});

test("拼写建议只在没有匹配时出现，空白和无关符号不列出全词典", () => {
  for (const q of ["presnet", "presnt", "pressent", "prezent"]) {
    const r = find(q);
    assert.equal(r.suggested, true, q);
    assert.ok(
      r.hits.some((hit) => hit.word === "present"),
      q,
    );
    assert.ok(!r.exact);
  }
  for (const q of ["   ", "...", "---", "<img src=x>", "zzzxxxqqq"]) assert.deepEqual(find(q).hits, []);
});

test("个人词库与公共索引相互独立，补充词典不可用时仍能查课程和生词", () => {
  const [entry] = courseIndex([
    {
      w: "MapleTest",
      zh: "家庭生词",
      tag: "mine",
      pos: "n",
      ex: "MapleTest",
      senses: [{ pos: "v", zh: "测试第二义", ex: "MapleTest" }],
    },
  ]);
  assert.equal(search([entry, ...lessons], "测试第二义").exact, entry);
  assert.equal(search(lessons, "LOL").exact.word, "LOL");
  assert.deepEqual(find("MapleTest").hits, []);
});

test("补充词典含许可与有效释义，日常双语示例按词性区分", () => {
  assert.match(notice, /MIT License/);
  assert.match(notice, /Copyright \(c\) 2025 Linwei/);
  assert.ok(dictionary.words.length > 40000);
  for (const { word, zh } of dictionary.words) assert.ok(word && /[一-鿿]/.test(zh), word);
  for (const { word, senses } of everyday) {
    assert.equal(new Set(senses.map((s) => s.pos)).size, senses.length, word);
    for (const { pos, zh, ex, exZh } of senses) {
      const ipa = partIpa({ w: word, tag: "mine" }, pos);
      assert.ok(parts[pos] && zh && exZh && ex.toLowerCase().includes(word.toLowerCase()), word);
      if (ipa) assert.ok(validWordIpa(ipa), word);
    }
  }
  for (const w of ["use", "address", "house"]) {
    const card = { w, tag: "mine" };
    assert.notEqual(partIpa(card, "n"), partIpa(card, "v"));
  }
});
