import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { Readable } from "node:stream";
import test from "node:test";
import { speechRoute } from "../server/speech-route.js";
import { generateSpeech, validWordIpa } from "../server/word-ipa.js";

test("不同词性的整词按指定的重音和音素一次合成，保留用户音色", async () => {
  const voice = "bm_george";
  const calls = [];
  const model = {
    tokenizer: (phones) => ({ input_ids: phones }),
    generate_from_ids: (ids, options) => calls.push([ids, options]),
    generate: () => assert.fail("整词音标不能交回拼写预测"),
  };
  for (const [wordIpa, phones] of [
    ["ˈprɛzənt", "pɹˈɛzənt"],
    ["prɪˈzɛnt", "pɹɪzˈɛnt"],
    ["ˈrɛkərd", "ɹˈɛkɚd"],
    ["rɪˈkɔrd", "ɹɪkˈoːɹd"],
    ["ˈpɜrfɪkt", "pˈɜːfɪkt"],
    ["pɚˈfɛkt", "pɚfˈɛkt"],
    ["ˈgrædʒuˌeɪt", "ɡɹˈædʒuːˌeɪt"],
    ["ˌkɑnˈtrækt", "kˌɑːntɹˈækt"],
    ["lɪv", "lˈɪv"],
    ["laɪv", "lˈaɪv"],
    ["lid", "lˈiːd"],
    ["kloʊs", "klˈoʊs"],
    ["kloʊz", "klˈoʊz"],
    ["bɝd", "bˈɜːd"],
  ]) {
    calls.length = 0;
    assert.ok(validWordIpa(wordIpa), wordIpa);
    await generateSpeech(model, { wordIpa, voice });
    assert.deepEqual(calls, [[phones, { voice, speed: 1 }]], wordIpa);
  }
});

test("整词音标要求单词边界和唯一主重音，不能与文本或独立音节混用", async () => {
  for (const invalid of [
    null,
    42,
    [],
    "",
    "ˈ",
    "st",
    "present",
    "ˈprɛ.zənt",
    "/prɪˈzɛnt/",
    "prɛzənt",
    "ˈprɛˈzənt",
    "ˌprɛzənt",
    "ˈˌprɛzənt",
    "ˈprɛzəntˈ",
    "lɪv laɪv",
    "lɪv\n",
    "aɪ!".repeat(30),
    "ˈl" + "i".repeat(64),
  ])
    assert.equal(validWordIpa(invalid), false, String(invalid));
  const request = { wordIpa: "ˈprɛzənt", voice: "af_bella" };
  for (const extra of [{ text: "present" }, { syllable: "ˈprɛz" }, { voice: "unknown" }, { wordIpa: null }])
    await assert.rejects(generateSpeech({}, { ...request, ...extra }), TypeError);
});

async function post(route, body, accept = "audio/wav") {
  const req = Readable.from([Buffer.from(JSON.stringify(body))]);
  req.method = "POST";
  req.url = "/api/speech";
  req.socket = { remoteAddress: "127.0.0.1" };
  req.headers = {
    host: "localhost",
    origin: "http://localhost",
    "content-type": "application/json",
    accept,
  };
  const res = new EventEmitter();
  res.setHeader = res.end = () => {};
  res.writeHead = (status) => (res.status = status);
  await route(req, res);
  return res.status;
}

test("整词音标仅发给本机 Kokoro，保留旧音节接口的格式限制", async () => {
  const calls = [];
  const local = {
    id: "kokoro",
    voices: [{ id: "af_bella" }, { id: "bm_george" }],
    request: ({ voice, wordIpa, text }) => {
      calls.push({ voice, wordIpa, text });
      return new Response("sample", { headers: { "Content-Type": "audio/wav" } });
    },
  };
  const route = speechRoute(local);
  const body = { voice: "bm_george", wordIpa: "prɪˈzɛnt" };
  assert.equal(await post(route, body, "audio/mp4"), 200);
  assert.equal(calls.length, 0, "网页可直接使用对应词性的课程示范");
  assert.equal(await post(route, body), 200);
  for (const invalid of [
    { ...body, text: "present" },
    { ...body, syllable: "ˈzɛnt" },
    { ...body, voice: "unknown" },
    { ...body, wordIpa: "present" },
    { voice: body.voice, syllable: body.wordIpa },
  ])
    assert.equal(await post(route, invalid), 400);
  const remote = { id: "external", voices: [{ id: "other" }], request: () => assert.fail("不允许外发") };
  const request = { ...body, voice: "other" };
  assert.equal(await post(speechRoute(remote), request), 503);
  assert.equal(await post(speechRoute(remote, "", local), request), 200);
  assert.deepEqual(calls, [
    { ...body, text: undefined },
    { ...body, voice: "af_bella", text: undefined },
  ]);
});
