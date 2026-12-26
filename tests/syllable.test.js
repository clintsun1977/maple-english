import assert from "node:assert/strict";
import test from "node:test";
import { generateSyllable, validSyllable } from "../server/syllable.js";
import { computeBase, extraOf } from "../src/features/vocabulary/catalog.js";
import { customReading, respell } from "../src/features/vocabulary/respell.js";

test("只接受一个规范化音节，双元音算一个元音核", () => {
  for (const ipa of ["ˈsti", "vən", "ˈfɛd", "ər", "əl", "ˈtʃeɪndʒ", "aɪ", "bɔɪ", "aʊt", "oʊ"])
    assert.equal(validSyllable(ipa), true, ipa);
  for (const ipa of [
    null,
    ["ə"],
    1,
    "",
    "ˈ",
    "st",
    "ˈˈsti",
    "stˈi",
    "stiː",
    "ˈstivən",
    "iə",
    "/i/",
    "ə\n",
    "i i",
    "$ə",
    "aɪ!",
    "s".repeat(1000) + "i",
  ])
    assert.equal(validSyllable(ipa), false, String(ipa));
});

test("内置词卡与美式自添词的每个音节都能单独播放", async () => {
  const readings = computeBase("balanced").map((card) => respell(extraOf(card).ipa));
  for (const word of ["Steven", "Canada", "Google", "bird", "federal", "snowboard", "responsibility"])
    readings.push(await customReading(word));
  for (const groups of readings) {
    assert.ok(groups.length);
    for (const { ipa } of groups.flat()) assert.ok(validSyllable(ipa), ipa);
  }
});

test("按 Kokoro 的重音位置与符号直接合成音素，保留弱读和音色", async () => {
  const voice = "af_bella";
  const model = {
    tokenizer: (phones) => ({ input_ids: { phones } }),
    generate_from_ids(ids, options) {
      assert.equal(options.voice, voice);
      assert.ok(options.speed > 0 && options.speed < 1);
      return ids;
    },
  };
  for (const [ipa, expected] of [
    ["ˈsti", "stˈiː"],
    ["vən", "vən"],
    ["ˈfɛd", "fˈɛd"],
    ["ər", "ɚ"],
    ["əl", "əl"],
    ["ˈgrin", "ɡɹˈiːn"],
    ["ˈbɝd", "bˈɜːd"],
    ["ˈbɜd", "bˈɜːd"],
    ["ˈtʃeɪndʒ", "tʃˈeɪndʒ"],
  ])
    assert.deepEqual(await generateSyllable(model, ipa, voice), { phones: expected });
  await assert.rejects(generateSyllable(model, "ˈstivən", voice), TypeError);
  await assert.rejects(generateSyllable(model, "vən", "../af_bella"), TypeError);
});

test("只修整孤立前元音的低能量起音，保留 STEE 的首辅音和弱读尾音", async () => {
  const input = new Float32Array(12000);
  input.fill(0.15, 500, 2400);
  input.fill(0.6, 2400, 7500);
  const model = {
    tokenizer: () => ({ input_ids: [] }),
    generate_from_ids: () => ({ audio: input.slice(), sampling_rate: 24000 }),
  };
  for (const ipa of ["i", "ˈɪ"]) {
    const { audio } = await generateSyllable(model, ipa, "af_bella");
    assert.equal(audio[1000], 0);
    assert.deepEqual(audio.slice(3000), input.slice(3000));
  }
  for (const ipa of ["ˈsti", "vən", "ɪn", "ər"]) {
    const { audio } = await generateSyllable(model, ipa, "af_bella");
    assert.deepEqual(audio, input);
  }
});
