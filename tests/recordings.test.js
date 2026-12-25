import assert from "node:assert/strict";
import test from "node:test";
import { readRecording } from "../src/speech/recordings.js";

test("翻卡中断播放时，进行中和刚完成的预取都可供下一次点播使用", async (t) => {
  globalThis.document = { baseURI: "https://example.test/" };
  globalThis.Audio = class {
    canPlayType() {
      return "probably";
    }
  };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.Audio;
  });
  const started = Promise.withResolvers();
  const response = Promise.withResolvers();
  let requests = 0;
  t.mock.method(globalThis, "fetch", async (url) => {
    if (url.pathname.endsWith(".json")) return Response.json({ demo: "1234567890abcdef.m4a" });
    requests++;
    started.resolve();
    return response.promise;
  });
  const first = new AbortController();
  const play = () => readRecording("af_bella", "demo", new AbortController().signal, false);
  const warm = readRecording("af_bella", "demo", first.signal, "recorded");
  await started.promise;
  first.abort();
  const next = play();
  response.resolve(new Response("demo"));
  await warm;
  assert.equal(await (await next).text(), "demo");
  assert.equal(await (await play()).text(), "demo");
  assert.equal(requests, 1);
});
