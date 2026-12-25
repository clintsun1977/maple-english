import assert from "node:assert/strict";

// Kokoro 的单声道 24 kHz Float32 WAV，按 3:2 下采样到网页使用的 16 kHz 单声道。
export function samples16k(wav) {
  assert.equal(wav.toString("ascii", 0, 4), "RIFF");
  assert.equal(wav.toString("ascii", 8, 16), "WAVEfmt ");
  assert.equal(wav.readUInt16LE(20), 3);
  assert.equal(wav.readUInt16LE(22), 1);
  assert.equal(wav.readUInt32LE(24), 24000);
  assert.equal(wav.readUInt16LE(34), 32);
  assert.equal(wav.toString("ascii", 36, 40), "data");
  assert.equal(wav.readUInt32LE(40), wav.length - 44);
  const samples = new Float32Array(Math.floor((wav.length - 44) / 6));
  for (let i = 0; i < samples.length; i++) {
    const offset = 44 + Math.floor(i * 1.5) * 4;
    const value = wav.readFloatLE(offset);
    samples[i] = i % 2 ? (value + wav.readFloatLE(offset + 4)) / 2 : value;
  }
  return samples;
}
