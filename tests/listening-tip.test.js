import assert from "node:assert/strict";
import test from "node:test";
import { listeningTip } from "../src/features/vocabulary/listening-tip.js";

test("常见问句优先练一个具体的连读点", () => {
  assert.match(listeningTip("Can I get a refund if I keep the receipt?"), /Can I/);
  assert.match(listeningTip("When did you get back?"), /did you/);
  assert.match(listeningTip("Could you do the demonstration again at a slower speed?"), /could you/);
});

test("四个专题的首句均有对应的提示，兼容弯引号", () => {
  assert.match(listeningTip("What’s the difference between a PAL and a course report?"), /difference/);
  assert.match(listeningTip("I'm taking the CASI Level 1 course this winter."), /taking/);
  assert.match(listeningTip("Someone turned my cat's photo into a meme."), /into a/);
  assert.match(listeningTip("LOL, I just waved at my own reflection."), /waved at/);
});

test("不跨标点或在单词内部匹配，未命中时给出节奏提示", () => {
  assert.match(listeningTip("How old is the American inventor?  "), /问句/);
  assert.match(listeningTip("Yes, I can. I will."), /节拍/);
});
