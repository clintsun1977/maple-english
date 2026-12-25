import assert from "node:assert/strict";
import test from "node:test";
import { decodePhones, recognizePhones } from "../server/phones.js";

const labels = ["<pad>", "<s>", "</s>", "<unk>", "ɪ", "iː", "ʃ"];
function logits(rows) {
  return { data: Float32Array.from(rows.flat()), dims: [1, rows.length, labels.length] };
}

test("CTC 先合并重复帧，再删除空白和特殊符号，保留完整 IPA 单元及其最强帧时间", () => {
  const raw = logits([
    [0, 8, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 8],
    [0, 0, 0, 0, 1, 2, 0],
    [0, 0, 0, 0, 0, 9, 0],
    [0, 0, 0, 0, 0, 3, 0],
    [9, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 8, 0],
    [0, 0, 0, 8, 0, 0, 0],
    [0, 0, 8, 0, 0, 0, 0],
  ]);
  const phones = decodePhones(raw, labels);
  assert.deepEqual(
    phones.map((item) => item.phone),
    ["ʃ", "iː", "iː"],
  );
  assert.deepEqual(
    phones.map((item) => item.time),
    [0.0325, 0.0725, 0.1325],
  );
});

test("在原始所有标签上计算稳定的 softmax，候选跳过高概率空白", () => {
  const raw = logits([[9999, 0, 0, 0, 10000, 9998, 0]]);
  const [token] = decodePhones(raw, labels);
  const sum = 1 + Math.exp(-1) + Math.exp(-2);
  assert.equal(token.phone, "ɪ");
  assert.equal(token.alternative, "iː");
  assert.ok(Math.abs(token.confidence - 1 / sum) < 1e-10);
  assert.ok(Math.abs(token.alternativeConfidence - Math.exp(-2) / sum) < 1e-10);
});

test("拒绝词表错位与失效输出，静音、过长或已取消的录音不加载音素模型", async () => {
  assert.throws(() => decodePhones(logits([[1, 2, 3]]), labels));
  assert.throws(() => decodePhones(logits([[NaN, 0, 0, 0, 0, 0, 0]]), labels));
  const signal = new AbortController().signal;
  assert.deepEqual(await recognizePhones(new Float32Array(16000), signal), []);
  await assert.rejects(recognizePhones(new Float32Array(320001), signal), RangeError);
  await assert.rejects(recognizePhones(Float32Array.of(NaN), signal), RangeError);
  await assert.rejects(recognizePhones(new Float32Array(16000), AbortSignal.abort()), { name: "AbortError" });
});
