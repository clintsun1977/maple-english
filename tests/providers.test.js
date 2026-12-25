import assert from "node:assert/strict";
import test from "node:test";
import { createProvider } from "../server/providers.js";

const key = "test-key-never-public";
const azure = { TTS_PROVIDER: "azure", AZURE_SPEECH_REGION: "canadacentral", AZURE_SPEECH_KEY: key };
const eleven = { TTS_PROVIDER: "elevenlabs", ELEVENLABS_VOICE_ID: "a1-b_2", ELEVENLABS_API_KEY: key };
const custom = {
  TTS_PROVIDER: "compatible",
  TTS_ENDPOINT: "https://speech.example/v1/audio/speech",
  TTS_MODEL: "test-tts",
  TTS_VOICE: "Canadian",
};

// 捕获原始请求，不访问任何网络服务。
async function capture(t, env, text, index = 0) {
  const provider = createProvider(env);
  assert.equal(provider.id, env.TTS_PROVIDER);
  assert.ok(!JSON.stringify(provider).includes(key));
  const response = new Response(new Uint8Array([1, 2, 3]), { headers: { "Content-Type": "audio/mpeg" } });
  const mockFetch = t.mock.method(globalThis, "fetch", async () => response);
  const { signal } = new AbortController();
  const voice = provider.voices[index].id;
  assert.equal(await provider.request({ text, voice, signal }), response);
  assert.equal(mockFetch.mock.callCount(), 1);
  const [url, options] = mockFetch.mock.calls[0].arguments;
  mockFetch.mock.restore();
  assert.equal(options.signal, signal);
  assert.equal(options.redirect, "error");
  assert.equal(options.method, "POST");
  assert.ok(!url.includes(key));
  assert.ok(!options.body.includes(key));
  return { url, headers: new Headers(options.headers), body: options.body };
}

test("不配置语音服务时可离线使用，各服务缺少参数时提示配置错误", () => {
  assert.equal(createProvider({}), null);
  assert.equal(createProvider({ TTS_PROVIDER: "  " }), null);
  for (const env of [azure, eleven, custom]) {
    for (const name of Object.keys(env).filter((k) => k !== "TTS_PROVIDER")) {
      assert.throws(() => createProvider({ ...env, [name]: "  " }), new RegExp(name));
    }
  }
});

test("验证配置时错误消息不回显地址、凭据或配置值", () => {
  for (const env of [
    { TTS_PROVIDER: key },
    { ...azure, AZURE_SPEECH_REGION: key + ".example/path" },
    { ...eleven, ELEVENLABS_VOICE_ID: "../" + key },
    { ...custom, TTS_ENDPOINT: "bad-url-" + key },
    { ...custom, TTS_ENDPOINT: "https://user:" + key + "@speech.example/" },
    { ...custom, TTS_ENDPOINT: custom.TTS_ENDPOINT + "?api_key=" + key },
    { ...custom, TTS_API_KEY: key + "\nInjected: unexpected" },
  ]) {
    assert.throws(
      () => createProvider(env),
      (err) => {
        assert.match(err.message, /\p{Script=Han}/u);
        assert.ok(!err.message.includes(key));
        return true;
      },
    );
  }
});

test("Azure 使用指定加拿大发音，SSML 中的特殊字符不可插入标签", async (t) => {
  const request = await capture(t, azure, 'A & B <break/> "I\'m here"', 1);
  assert.equal(request.url, "https://canadacentral.tts.speech.microsoft.com/cognitiveservices/v1");
  assert.equal(request.headers.get("ocp-apim-subscription-key"), key);
  assert.equal(request.headers.get("content-type"), "application/ssml+xml");
  assert.match(request.headers.get("x-microsoft-outputformat"), /mp3$/);
  assert.match(
    request.body,
    /<voice name="en-CA-LiamNeural">A &amp; B &lt;break\/&gt; &quot;I&apos;m here&quot;<\/voice>/,
  );
  assert.match((await capture(t, azure, "Hello")).body, /en-CA-ClaraNeural/);
});

test("ElevenLabs 请求使用配置的音色及默认或指定的模型", async (t) => {
  const { url, headers, body } = await capture(t, eleven, "BRB");
  assert.equal(url, "https://api.elevenlabs.io/v1/text-to-speech/a1-b_2?output_format=mp3_44100_128");
  assert.equal(headers.get("xi-api-key"), key);
  assert.deepEqual(JSON.parse(body), { text: "BRB", model_id: "eleven_multilingual_v2" });
  const override = await capture(t, { ...eleven, ELEVENLABS_MODEL: "eleven_flash_v2_5" }, "Hi");
  assert.equal(JSON.parse(override.body).model_id, "eleven_flash_v2_5");
});

test("兼容接口保留原文，密钥只通过 Bearer 请求头发送", async (t) => {
  const input = "“Ready?”\nGo!";
  const { url, headers, body } = await capture(t, { ...custom, TTS_API_KEY: key }, input);
  assert.equal(url, custom.TTS_ENDPOINT);
  assert.equal(headers.get("authorization"), "Bearer " + key);
  assert.deepEqual(JSON.parse(body), { model: "test-tts", input, voice: "Canadian", response_format: "mp3" });
  for (const host of ["localhost", "127.0.0.1", "[::1]"]) {
    const TTS_ENDPOINT = "http://" + host + ":8080/tts";
    const local = await capture(t, { ...custom, TTS_ENDPOINT }, input);
    assert.equal(local.url, TTS_ENDPOINT);
    assert.equal(local.headers.has("authorization"), false);
  }
});

test("拒绝回环以外的 HTTP、其他协议、Messages 端点及 Claude 文本模型", () => {
  for (const TTS_ENDPOINT of [
    "http://localhost.example/tts",
    "http://127.0.0.1.example/tts",
    "http://192.168.0.2/tts",
    "file:///tmp/speech.mp3",
    "ftp://localhost/speech",
  ])
    assert.throws(() => createProvider({ ...custom, TTS_ENDPOINT }), /HTTPS|地址/);
  for (const TTS_ENDPOINT of [
    "https://api.anthropic.com/v1/messages",
    "https://proxy.example/v1/messages/?beta=1",
  ]) {
    assert.throws(() => createProvider({ ...custom, TTS_ENDPOINT }), /Messages/);
  }
  for (const TTS_MODEL of ["haiku", "claude-haiku-4-5", "anthropic/claude-sonnet", "sonnet5.6"]) {
    assert.throws(() => createProvider({ ...custom, TTS_MODEL }), /Claude/);
  }
});
