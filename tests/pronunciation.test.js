import assert from "node:assert/strict";
import test from "node:test";
import { forKokoro } from "../server/pronunciation.js";

test("金额量级在 dollars 前面，普通价格和作定语的金额交给原模型", () => {
  assert.equal(
    forKokoro("The startup raised $10 million in venture capital."),
    "The startup raised 10 million dollars in venture capital.",
  );
  assert.equal(
    forKokoro("The plaintiff is asking for $2 million."),
    "The plaintiff is asking for 2 million dollars.",
  );
  assert.equal(forKokoro("A $10 million deal costs $25 to file."), "A $10 million deal costs $25 to file.");
});

test("加拿大电话、道路及多伦多昵称只在明确语境下转换", () => {
  assert.equal(forKokoro("Stay calm and call 911."), "Stay calm and call nine one one.");
  assert.equal(forKokoro("Call 811 to talk to a nurse."), "Call eight one one to talk to a nurse.");
  assert.equal(forKokoro("911, what's your emergency?"), "nine one one, what's your emergency?");
  assert.equal(forKokoro("Highway 401, past Yonge Street."), "Highway four oh one, past Young Street.");
  assert.equal(forKokoro("Welcome to the 6ix."), "Welcome to the Six.");
  const other = "Unit 401, 911 Main Street. Call 8110 to reach us.";
  assert.equal(forKokoro(other), other);
});

test("常用单位区分单复数，负温度和连字符分别处理", () => {
  assert.equal(forKokoro("20 cm of snow, 1 km away."), "20 centimetres of snow, 1 kilometre away.");
  assert.equal(forKokoro("50 GB of data."), "50 gigabytes of data.");
  assert.equal(forKokoro("1.1 km, 120,000 km."), "1.1 kilometres, 120,000 kilometres.");
  assert.equal(forKokoro("My snow boots are good to -40."), "My snow boots are good to minus forty.");
  const other = "30-40 km/h, -40.5 degrees, 2 GB/s.";
  assert.equal(forKokoro(other), other);
});

test("句中缩写不插入停顿，句末缩写保留标点", () => {
  assert.equal(forKokoro("The U.S. dollar fell in B.C."), "The U S dollar fell in B C.");
  assert.equal(forKokoro("Is it from B.C., or the U.S.?"), "Is it from B C, or the U S?");
  assert.equal(forKokoro("I moved to B.C. Then I left."), "I moved to B C. Then I left.");
  assert.equal(forKokoro("The CRA sent me a letter."), "The C R A sent me a letter.");
  assert.equal(forKokoro("Call IT support."), "Call I T support.");
  assert.equal(forKokoro("The G7 leaders discussed trade."), "The G seven leaders discussed trade.");
});

test("不机械拆开专有词、其他缩写或已处理的读音", () => {
  const original = "NATO, PAL, SIN, U.S.A., Cassie, C F S C. I CAN DO IT!";
  assert.equal(forKokoro(original), original);
  const spoken = forKokoro("The CRA and the RCMP are in B.C.");
  assert.equal(forKokoro(spoken), spoken);
});
