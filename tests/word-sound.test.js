import assert from "node:assert/strict";
import test from "node:test";
import { KokoroTTS } from "kokoro-js";
import { validSyllable } from "../server/syllable.js";
import { generateSpeech, validWordIpa } from "../server/word-ipa.js";
import { wordLines } from "../server/word-lines.js";
import { recording } from "../server/recordings.js";
import { voices } from "../src/speech/voices.js";
import { ALL_WORDS, extraOf, keyOf, wordAudio } from "../src/features/vocabulary/catalog.js";
import { respell } from "../src/features/vocabulary/respell.js";
import { sensesFor } from "../src/content/senses/index.js";
import first from "../src/content/senses/sounds-am.js";
import last from "../src/content/senses/sounds-nz.js";
import { partIpa } from "../src/content/senses/sounds.js";

const cards = new Map(ALL_WORDS.map((w) => [keyOf(w), w]));

test("变音词按各自词库键覆盖每个词性，整词和拆读都能合成", () => {
  const seen = new Set();
  for (const table of [first, last]) {
    for (const row of table.trim().split("\n")) {
      const [key, ...entries] = row.split("|");
      assert.ok(cards.has(key) && !seen.has(key), key);
      seen.add(key);
      const card = cards.get(key);
      const senses = sensesFor(card, extraOf(card));
      assert.deepEqual(
        entries.map((e) => e.split("=")[0]),
        senses.map((s) => s.pos),
        key,
      );
      assert.equal(partIpa(card), partIpa(card, senses[0].pos));
      assert.ok(new Set(senses.map((s) => partIpa(card, s.pos))).size > 1);
      for (const { pos } of senses) {
        const ipa = partIpa(card, pos);
        assert.ok(validWordIpa(ipa), row);
        const parts = respell(ipa).flat();
        assert.ok(parts.length && parts.every((p) => validSyllable(p.ipa)), row);
        if (parts.length > 1) assert.equal(parts.filter((p) => p.strong).length, 1, row);
        assert.deepEqual(wordAudio(card, pos), { wordIpa: ipa });
      }
    }
  }
});

test("present 在动词时切换主重音，live 和 close 即使只有一节也能变音", () => {
  const present = cards.get("present");
  assert.deepEqual(wordAudio(present, "n"), wordAudio(present, "adj"));
  assert.deepEqual(wordAudio(present, "v"), { wordIpa: "prɪˈzɛnt" });
  assert.deepEqual(
    respell(partIpa(present, "n"))
      .flat()
      .map((s) => s.text),
    ["PREZ", "uhnt"],
  );
  assert.deepEqual(
    respell(partIpa(present, "v"))
      .flat()
      .map((s) => s.text),
    ["prih", "ZENT"],
  );
  assert.equal(partIpa(cards.get("live"), "v"), "lɪv");
  assert.equal(partIpa(cards.get("live"), "adj"), "laɪv");
  assert.equal(partIpa(cards.get("close"), "adj"), "kloʊs");
  assert.equal(partIpa(cards.get("close"), "v"), "kloʊz");
  assert.equal(wordAudio(cards.get("federal")), "federal");
  assert.equal(wordAudio(cards.get("chat:lol")), "L O L");
  assert.equal(wordAudio({ tag: "mine", w: "present", pos: "n" }), "present");
});

test("默认声线的所有词性读音都有示范，同字不同音不会串用同一条录音", async () => {
  for (const card of ALL_WORDS.filter((w) => partIpa(w))) {
    const available = ["present", "record", "live"].includes(card.w) ? voices : voices.slice(0, 1);
    for (const { id } of available) {
      const sounds = new Map();
      for (const { pos } of sensesFor(card)) {
        const input = wordAudio(card, pos);
        const clip = await recording(input, id);
        assert.ok(clip?.length > 500, card.w + " " + pos);
        for (const [ipa, other] of sounds) assert.equal(clip.equals(other), ipa === input.wordIpa);
        sounds.set(input.wordIpa, clip);
      }
    }
  }
});

// 跑真实的 Kokoro 英文前端，只把最后推理换成返回模型将要收到的音素。
class InspectSpeech extends KokoroTTS {
  generate_from_ids(phones) {
    return phones;
  }
}
test("词性例句只改目标词的读音，保留复数、过去式词尾及其它单词的语音", async () => {
  const model = new InspectSpeech(null, (phones) => ({ input_ids: phones }));
  for (const [text, { key, pos, us, gb, suffix }] of wordLines) {
    const w = cards.get(key);
    assert.equal(sensesFor(w, extraOf(w)).find((s) => s.pos === pos)?.ex, text);
    const wordIpa = partIpa(w, pos);
    assert.ok(wordIpa);
    for (const [voice, from] of [
      ["af_bella", us],
      ["bm_george", gb],
    ]) {
      const original = await model.generate(text, { voice });
      assert.ok(original.includes(from), text);
      const target = await generateSpeech(model, { wordIpa, voice });
      assert.equal(
        await generateSpeech(model, { text, voice }),
        original.replace(from, target + suffix),
        text,
      );
    }
  }
  const result = await generateSpeech(model, { text: "Record your voice and listen.", voice: "af_bella" });
  assert.ok(result.startsWith("ɹɪkˈoːɹd "));
});
