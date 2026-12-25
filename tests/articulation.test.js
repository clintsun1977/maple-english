import assert from "node:assert/strict";
import test from "node:test";
import { articulationTip as tip } from "../src/features/shadow/articulation.js";

test("常见混淆按目标音给出不同的舌位、气流或嘴型练习", () => {
  assert.match(tip("θ", "s"), /门牙之间/);
  assert.match(tip("ð", "d"), /振动/);
  assert.match(tip("ɹ", "l"), /离开上齿龈/);
  assert.match(tip("l", "ɹ"), /轻抵上齿龈/);
  assert.match(tip("iː", "ɪ"), /抬高/);
  assert.match(tip("ɪ", "iː"), /降低/);
  assert.match(tip("v", "w"), /上门牙轻触下唇/);
  assert.match(tip("w", "v"), /双唇先收圆/);
});

test("兼容音长、重音、连结符及常见的词典和模型记法", () => {
  assert.equal(tip("/ˈi:/", "[ɪ]"), tip("iː", "ɪ"));
  assert.equal(tip("r", "ɫ"), tip("ɹ", "l"));
  for (const [a, b] of [
    ["t͡ʃ", "ʧ"],
    ["d͜ʒ", "dʒ"],
    ["ɡ", "g"],
    ["kʰ", "k"],
    ["ɚ", "ɜːɹ"],
    ["əʊ", "oʊ"],
  ]) {
    assert.equal(tip(a), tip(b));
    assert.notEqual(tip(a), tip(null));
  }
});

test("未识别到对应音时给出简短练习，未知符号不回显或断言漏读", () => {
  const common =
    "θ ð ɹ l ɾ p b t d k ɡ f v s z ʃ ʒ tʃ dʒ h m n ŋ w j iː ɪ ɛ æ ɑː ɔ ʊ uː ʌ ə ɚ eɪ aɪ ɔɪ oʊ aʊ ɑːɹ ɔːɹ ɛɹ ɪɹ ʊɹ əl";
  for (const symbol of common.split(" ")) {
    const cue = tip(symbol, "");
    assert.match(cue, /^先把这个词放慢，[^。]+。$/);
    assert.doesNotMatch(cue, /你|漏读|读错/);
    assert.equal(cue, tip(symbol, null));
  }
  assert.equal(tip("<unknown>", "x"), tip("constructor"));
  assert.match(tip(""), /慢听/);
});
