import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { EXAMS, isExam } from "../src/content/topics.js";
import { answerHints } from "../src/content/scenarios/answer-hints.js";
import {
  computeBase,
  examCards,
  extraOf,
  matchesWord,
  pronunciation,
} from "../src/features/vocabulary/catalog.js";
import { clipKey, sample, voices, partnerVoice } from "../src/speech/voices.js";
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
  assert.equal(new Set(VOCAB.map(vocabKey)).size, 7390);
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
  assert.deepEqual(counts, { firearms: 420, casi: 440, slang: 148, chat: 148 });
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
  assert.equal(SCENARIOS.length, 138);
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

test("考试专栏每组 20 张，考官与学员轮流对话，词卡能从整句查到", () => {
  for (const [tag, { sections }] of Object.entries(EXAMS)) {
    assert.equal(examCards(tag).length, 380, tag);
    assert.equal(Object.keys(sections).length, 19, tag);
    assert.equal(SCENARIOS.filter((scene) => scene.cat === tag).length, 19, tag);
    for (const section of Object.keys(sections)) {
      const cards = examCards(tag, section);
      assert.equal(cards.length, 20);
      for (const card of cards) {
        assert.doesNotMatch(card.w, /[A-Z]{2}|[A-Z]\./);
        assert.ok(!extraOf(card).say);
        assert.ok(card.ex.toLowerCase().includes(card.w.toLowerCase()), card.w);
        assert.ok(matchesWord(card, card.ex.toLowerCase()));
        assert.ok(matchesWord(card, extraOf(card).exZh));
      }
      const scene = SCENARIOS.find((s) => s.id === tag + "-" + section);
      assert.ok(scene, tag + "-" + section);
      assert.equal(scene.cat, tag);
      assert.equal(scene.lines.length, scene.oral ? 20 : 8);
      scene.lines.forEach(({ who }, i) => assert.equal(who, i % 2 ? "you" : "them"));
    }
  }
  const shared = Object.keys(EXAMS).map((tag) => examCards(tag).find((card) => card.w === "show me"));
  assert.notEqual(vocabKey(shared[0]), vocabKey(shared[1]));
});

test("新考官问答的每一轮都对应两张词卡，题号和跟读行号一致", () => {
  for (const tag of Object.keys(EXAMS)) {
    const groups = SCENARIOS.filter((s) => s.cat === tag && s.oral);
    assert.equal(groups.length, 5);
    const unique = new Set();
    for (const scene of groups) {
      assert.equal(answerHints[scene.id].length, 10);
      assert.ok(answerHints[scene.id].every((hint) => hint.trim()));
      const cards = examCards(tag, scene.id.slice(tag.length + 1));
      scene.lines.forEach((line, i) => {
        const card = cards[i];
        assert.equal(card.line, i);
        assert.equal(line.en, card.ex);
        assert.equal(line.zh, extraOf(card).exZh);
        if (line.who === "them") assert.match(line.en, /\?$/);
        unique.add(line.en);
      });
    }
    assert.equal(unique.size, 100);
  }
});

const recordings = new URL("../server/recordings/", import.meta.url);
function readClips() {
  return JSON.parse(readFileSync(new URL("../server/recordings.json", import.meta.url), "utf8"));
}
function checkRecording(clips, voice, text) {
  const key = clipKey(voice, text);
  const file = clips[key];
  assert.match(file || "", /^[a-f0-9]{16}\.m4a$/, key);
  assert.ok(statSync(new URL(file, recordings)).size > 512, key);
  return file;
}

test("两个考场专栏所有词、例句和对话都有可直接播放的默认音频", () => {
  const clips = readClips();
  const cards = VOCAB.filter((w) => w.section);
  const lines = SCENARIOS.filter((s) => isExam(s.cat)).flatMap((s) => s.lines.map((l) => l.en));
  for (const text of [...cards.flatMap((w) => [w.w, w.ex]), ...lines]) {
    checkRecording(clips, "af_bella", text);
  }
});

test("默认双人音色覆盖考场全段和每个生活场景的前两句", () => {
  const clips = readClips();
  for (const scene of SCENARIOS) {
    const lines = isExam(scene.cat) || scene === SCENARIOS[0] ? scene.lines : scene.lines.slice(0, 2);
    for (const { who, en } of lines) {
      checkRecording(clips, who === "them" ? partnerVoice("af_bella") : "af_bella", en);
    }
  }
});

test("网络用语分组、例句、全称搜索和实际朗读文本均可用", () => {
  const clips = readClips();
  for (const tag of ["chat", "slang"]) {
    const cards = VOCAB.filter((w) => w.tag === tag);
    const groups = new Map();
    for (const w of cards) {
      assert.ok(w.group && !w.section);
      groups.set(w.group, (groups.get(w.group) || 0) + 1);
      const x = extraOf(w);
      assert.ok(w.ex.toLowerCase().includes(w.w.toLowerCase()), w.w);
      assert.ok(matchesWord(w, w.ex.toLowerCase()) && matchesWord(w, x.exZh), w.w);
      if (tag === "chat") {
        assert.ok(x.say && w.ex.includes(w.w) && matchesWord(w, x.en.toLowerCase()), w.w);
      }
      checkRecording(clips, "af_bella", pronunciation(w));
      checkRecording(clips, "af_bella", w.ex.replace(w.w, pronunciation(w)));
    }
    assert.deepEqual([...groups.values()], [40, ...Array(9).fill(12)]);
  }
  const qa = VOCAB.find((w) => w.tag === "chat" && w.w === "Q&A");
  assert.ok(matchesWord(qa, "qa"));
  assert.equal(pronunciation(qa), "Q and A");
});

test("六种音色的试听和综合、枪牌、单板首卡均有独立录音", () => {
  const clips = readClips();
  const texts = [sample];
  for (const card of [computeBase("balanced")[0], examCards("firearms")[0], examCards("casi")[0]]) {
    const word = pronunciation(card);
    texts.push(word, card.ex.replace(card.w, word));
  }
  assert.equal(voices.length, 6);
  for (const text of texts) {
    const files = voices.map(({ id }) => checkRecording(clips, id, text));
    assert.equal(new Set(files).size, voices.length, text);
  }
});
