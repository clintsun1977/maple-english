import assert from "node:assert/strict";
import { test } from "node:test";
import { DICTATION, SCENARIOS } from "../src/content/index.js";
import { EXAMS } from "../src/content/topics.js";
import { extraOf, VOCAB_SPLIT } from "../src/features/vocabulary/catalog.js";
import {
  examListening,
  listeningAudio,
  listeningIndex,
  normalListening,
} from "../src/features/listening-sets.js";
import { parseState } from "../src/core/profile.js";

const categories = ["casi", "firearms"];
const exams = SCENARIOS.filter((s) => categories.includes(s.cat)).flatMap((s) => s.lines);
const examText = new Set(exams.map((l) => l.en));

test("三种学习方向每一级前十句均有双人考场问答，穿插后不重复，原有听写仍占多数", () => {
  for (const focus of ["balanced", "news", "life"]) {
    const sets = normalListening(focus);
    assert.equal(sets.length, 3);
    for (const { lines } of sets) {
      assert.equal(new Set(lines.map((line) => line.en)).size, lines.length);
      assert.equal(new Set(lines.map((line) => line.key)).size, lines.length);
      const questions = lines.filter((line) => line.source);
      assert.ok(questions.length < lines.length / 2);
      assert.deepEqual(
        lines.slice(0, 10).map((line) => line.source),
        [
          undefined,
          undefined,
          undefined,
          "casi",
          "casi",
          undefined,
          undefined,
          undefined,
          "firearms",
          "firearms",
        ],
      );
      for (const [index, line] of lines.entries()) {
        if (!line.source || line.who !== "them") continue;
        const response = lines[index + 1];
        assert.equal(response.who, "you");
        assert.equal(response.source, line.source);
        assert.equal(response.section, line.section);
        assert.equal(response.en, exams[exams.findIndex((l) => l.en === line.en) + 1].en);
      }
    }
    const all = sets.flatMap((set) => set.lines.filter((line) => line.source).map((line) => line.en));
    assert.deepEqual(new Set(all), examText);
    if (focus !== "life") assert.equal(all.length, examText.size);
  }
});

test("旧听写任意位置迁移后仍是同一句，跟读历史键不变，新进度优先", () => {
  const sets = [...normalListening("balanced"), normalListening("life")[1]];
  const oldScene = [
    ...new Set(
      SCENARIOS.flatMap((s) => s.lines)
        .map((line) => line.en)
        .filter((text) => text.split(/\s+/).length >= 5),
    ),
  ];
  for (const set of sets) {
    const legacy =
      set.legacyKey === "life2"
        ? oldScene
        : DICTATION.filter((d) => d.lv === Number(set.legacyKey)).map((d) => d.en);
    for (const [i, en] of legacy.entries()) {
      const position = listeningIndex(set, { [set.legacyKey]: legacy.length + i });
      assert.equal(set.lines[position].en, en);
      assert.equal(set.lines[position].key, `dict:${set.legacyKey}:${i}`);
    }
    assert.equal(listeningIndex(set, { [set.legacyKey]: 4, [set.key]: 0 }), 0);
    assert.equal(listeningIndex(set, { [set.key]: set.lines.length + 3 }), 3);
    assert.equal(listeningIndex(set, { [set.key]: -1 }), 0);
  }
});

test("两套听写保留各场景全部原句、角色、翻译，词卡例句使用原读法", () => {
  for (const source of categories) {
    const [all, cards, ...scenes] = examListening[source];
    assert.equal(all.lines.length, 212);
    assert.equal(cards.lines.length, VOCAB_SPLIT.groups[source].length);
    assert.deepEqual(
      scenes.map((s) => s.section),
      Object.keys(EXAMS[source].sections),
    );
    assert.deepEqual(
      scenes.flatMap((s) => s.lines),
      all.lines,
    );
    for (const set of scenes) {
      const original = SCENARIOS.find((s) => s.id === source + "-" + set.section).lines;
      assert.deepEqual(
        set.lines.map(({ en, zh, who }) => ({ en, zh, who })),
        original,
      );
      for (const line of set.lines) assert.deepEqual(listeningAudio(line), { en: line.en, who: line.who });
    }
    for (const [i, card] of VOCAB_SPLIT.groups[source].entries()) {
      const line = cards.lines[i];
      const { say, exZh } = extraOf(card);
      assert.equal(line.en, card.ex);
      assert.equal(line.zh, exZh);
      assert.equal(listeningAudio(line).en, say ? card.ex.replace(card.w, say) : card.ex);
      if (Number.isInteger(card.line)) {
        assert.equal(line.who, card.line % 2 ? "you" : "them");
        assert.equal(
          line,
          all.lines.find((l) => l.en === line.en),
        );
      }
    }
  }
});

test("总练习、专题全部、每个场景、词卡例句分开记录，备份恢复不覆盖彼此", () => {
  const sets = [
    ...normalListening("balanced"),
    normalListening("life")[1],
    ...examListening.casi,
    ...examListening.firearms,
  ];
  assert.equal(new Set(sets.map((set) => set.key)).size, sets.length);
  const dictIdx = Object.fromEntries(sets.map((s, i) => [s.key, i % s.lines.length]));
  const dictSection = { casi: "demo", firearms: "cards" };
  const restored = parseState(JSON.stringify({ settings: {}, dictIdx, dictSection }));
  assert.deepEqual(restored.dictSection, dictSection);
  for (const set of sets) assert.equal(listeningIndex(set, restored.dictIdx), dictIdx[set.key]);
});
