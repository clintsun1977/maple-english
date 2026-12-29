import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT, parseState } from "../src/core/profile.js";

test("新档案和旧版默认档案均按 0.8 倍速朗读，例句跟随全局", () => {
  const original = { settings: { rate: 0.95, naturalExamples: true }, cards: { federal: { iv: 7 } } };
  const migrated = parseState(original);
  for (const { settings } of [DEFAULT, parseState({ settings: {} }), migrated]) {
    assert.equal(settings.rate, 0.8);
    assert.equal(settings.naturalExamples, false);
  }
  assert.equal(original.settings.rate, 0.95);
  assert.deepEqual(migrated.cards, original.cards);
});

test("旧版自定语速保留，新版选回 0.95 倍速或例句原速也能随备份恢复", () => {
  const old = parseState({ settings: { rate: 1.15, naturalExamples: true } });
  assert.equal(old.settings.rate, 1.15);
  assert.equal(old.settings.naturalExamples, true);
  for (const naturalExamples of [true, false]) {
    const profile = parseState({ settings: { rate: 0.95, naturalExamples: true } });
    Object.assign(profile.settings, { rate: 0.95, naturalExamples });
    const restored = parseState(JSON.stringify(profile));
    assert.equal(restored.settings.rate, 0.95);
    assert.equal(restored.settings.naturalExamples, naturalExamples);
  }
});
