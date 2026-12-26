import assert from "node:assert/strict";
import test from "node:test";
import { computeBase, extraOf } from "../src/features/vocabulary/catalog.js";
import { customReading, respell } from "../src/features/vocabulary/respell.js";

const display = (groups) => groups.map((group) => group.map((s) => s.text).join("·")).join(" ");

test("Steven 的 st 连读，长元音 ee 合在第一音节", () => {
  const expected = [
    [
      { text: "STEE", strong: true, ipa: "ˈsti" },
      { text: "vuhn", strong: false, ipa: "vən" },
    ],
  ];
  assert.deepEqual(respell("/ˈstiːvən/"), expected);
  assert.deepEqual(respell("stˈiːvən", true), expected);
});

test("词卡的双元音、卷舌、辅音群和主重音按读音分组", () => {
  for (const [ipa, expected] of [
    ["/ˈfɛdərəl/", "FED·er·uhl"],
    ["/prəˈvɪnʃəl/", "pruh·VIN·shuhl"],
    ["/ɪnˈstrʌktər/", "in·STRUHK·ter"],
    ["/əˈpɔɪntmənt/", "uh·POYNT·muhnt"],
    ["/ˌlɛdʒɪsˈleɪʃən/", "lej·is·LAY·shuhn"],
    ["/ˈtitʃər/", "TEE·cher"],
    ["/ˈsnoʊˌbɔrd/", "SNOH·bord"],
    ["/ˈfaɪərˌɑrm/", "FYE·er·arm"],
    ["/miːm/", "meem"],
    ["/ˈkæsi/", "KAS·ee"],
    ["/ˌɛl oʊ ˈɛl/", "el oh EL"],
    ["/kɔst əv ˈlɪvɪŋ/", "kawst uhv LIV·ing"],
  ])
    assert.equal(display(respell(ipa)), expected, ipa);
});

test("缺少读音、只有辅音或有未知音素时不显示残缺提示", () => {
  for (const ipa of [null, undefined, "", " ", "/st/", "/ˈɪz ?/", "/ɯ/"]) assert.deepEqual(respell(ipa), []);
});

test("个人生词可用本地美式发音词典拆读", async () => {
  for (const [word, expected] of [
    ["Steven", "STEE·vuhn"],
    ["important", "im·POR·tuhnt"],
    ["snowboard", "SNOH·bord"],
    ["Canada", "KAN·uh·duh"],
    ["", ""],
    ["无英文", ""],
  ])
    assert.equal(display(await customReading(word)), expected, word);
});

test("每张内置单词卡都按原音标保留分词和主重音", () => {
  const cards = computeBase("balanced");
  assert.ok(cards.length > 0);
  for (const word of cards) {
    const { ipa } = extraOf(word);
    const groups = respell(ipa);
    const parts = ipa.trim().split(/\s+/);
    const label = word.w + " " + ipa;
    assert.equal(groups.length, parts.length, label);
    groups.forEach((group, i) => {
      assert.ok(group.length, label);
      assert.equal(group.filter((s) => s.strong).length, parts[i].split("ˈ").length - 1, label);
      for (const { strong, text } of group) assert.match(text, strong ? /^[A-Z]+$/ : /^[a-z]+$/, label);
    });
  }
});
