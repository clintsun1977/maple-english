import assert from "node:assert/strict";
import test from "node:test";
import { questionTone } from "../src/speech/question.js";

test("一般疑问句、口语确认和附加问句用升调，间接问句按主句判断", () => {
  const texts = [
    "Could you rephrase that?",
    "From this angle, can you tell whether there's a rifle inside?",
    "Can you tell me in your own words how you slowed down?",
    "Do you know where the community centre is?",
    "How about ten o'clock?",
    "Just to confirm, you want me to describe the problem out loud?",
    "It’s really cold today, isn’t it?",
    "You are next, right?",
    "Really?!",
    "Any coughing or trouble breathing?",
    "Do you have any prior experience with skateboarding or surfing?",
    "If you need a break or a drink, can you signal me?",
  ];
  for (const text of texts) assert.equal(questionTone(text), "rise", text);
});

test("特殊疑问和完整选择问句在末尾回落，识别前置条件和缩写", () => {
  const texts = [
    "Where's the pressure as you finish the turn?",
    "If the wording changed to select all that apply, how would you answer?",
    "At what point in this drill do you flatten the board?",
    "And what's the reason for your visit?",
    "How would you use S.A.F.E. to introduce a new skill?",
    "How much is 2.5 metres in feet?",
    "Was that before or after the board started to point downhill?",
    "Could you string together a few turns, or did you stop after each one?",
    "Window or aisle seat?",
  ];
  for (const text of texts) assert.equal(questionTone(text), "fall", text);
});

test("复合话轮只看最后一句，避免改动陈述句或问号后的回答", () => {
  assert.equal(questionTone("How do the replacement glasses feel? Are they snug enough?"), "rise");
  assert.equal(questionTone("Watch this rider link six turns. What will you focus on first?"), "fall");
  assert.equal(questionTone("“What would you check first?”  "), "fall");
  assert.equal(questionTone("Would you like a bag? They're twenty-five cents each."), null);
  assert.equal(questionTone("What a great day!"), null);
  assert.equal(questionTone("Tell me how you would explain that."), null);
  assert.equal(questionTone(""), null);
  assert.equal(questionTone("?"), null);
});
