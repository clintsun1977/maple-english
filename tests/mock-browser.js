// 以本地合成的英语音轨替代麦克风。其余录音、转写、发音分析和播放走真实代码。
import assert from "node:assert/strict";
import { chromium, devices, webkit } from "playwright-core";
import { preview } from "vite";
import { localVoice } from "../server/local-voice.js";
import { papers } from "../src/content/mock/index.js";

const target = process.argv[2] || "desktop";
const published = "https://clintsun1977.github.io/maple-english/";
assert.ok(["desktop", "pages", published].includes(target));
const web = target !== "desktop";
process.env.TTS_PROVIDER = "kokoro";
process.env.ANTHROPIC_API_KEY = "";
const server =
  target === published
    ? null
    : await preview({
        ...(web && { configFile: false, base: "/maple-english/", build: { outDir: ".packaging/pages" } }),
        preview: { host: "127.0.0.1", port: 0, open: false },
      });
const url = server?.resolvedUrls.local[0] || published;
const synth = localVoice();
const errors = [];
let browser;
try {
  browser =
    process.env.MAPLE_WEBKIT === "1"
      ? await webkit.launch()
      : await chromium.launch({ channel: "chrome", chromiumSandbox: true });
  const page = await browser.newPage({ ...devices["iPad Pro 11"] });
  page.setDefaultTimeout(45000);
  const speech = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (/^(blob|data):/.test(r.url())) return;
    if (
      !r.url().startsWith(url) ||
      (web && (r.method() !== "GET" || r.url().includes("/api/"))) ||
      r.url().endsWith("/api/coach/mock")
    )
      errors.push(r.url());
    if (r.url().endsWith("/api/speech") && r.method() === "POST") speech.push(r.postDataJSON());
  });
  await page.addInitScript(() => {
    window.mic = { calls: 0, tracks: [], played: 0, ended: false };
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      this.muted = true;
      if (this.src.startsWith("blob:"))
        this.addEventListener("playing", () => window.mic.played++, { once: true });
      return play.call(this);
    };
    let ctx;
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        async getUserMedia() {
          const mic = window.mic;
          mic.calls++;
          if (mic.deny) throw new DOMException("denied", "NotAllowedError");
          ctx ??= new AudioContext();
          await ctx.resume();
          const output = ctx.createMediaStreamDestination();
          const src = ctx.createBufferSource();
          src.buffer = mic.buffer;
          src.connect(output);
          mic.ended = false;
          src.onended = () => {
            mic.ended = true;
          };
          src.start(ctx.currentTime + 0.25);
          mic.tracks.push(...output.stream.getTracks());
          return output.stream;
        },
      },
    });
  });
  const tap = (sel) => page.locator(sel).tap();
  const text = (sel) => page.innerText(sel);
  const snap = async (name) => {
    if (process.env.MAPLE_SNAPSHOTS) await page.screenshot({ path: ".packaging/mock-" + name + ".png" });
  };
  const noAnswer = async () => {
    assert.equal(await page.locator("#mockAnswer, #mockHeard, #mockVerdict, #mockModel").count(), 0);
    assert.equal(await page.isVisible("#mockRecord"), true);
  };
  const stopped = () => page.waitForFunction(() => window.mic.tracks.every((t) => t.readyState === "ended"));
  await page.goto(url + "#casi/mock");
  await page.fill("#loginName", "mock-boundary");
  await tap("#loginForm button");
  await page.waitForSelector("#mockQuestion");
  assert.equal(new URL(page.url()).hash, "#casi/mock");
  assert.ok(await page.isVisible('#tabs [data-tab="topics"][aria-current="page"]'));
  await noAnswer();
  await tap("#mockPlay");
  await page.waitForFunction(() => window.mic.played > 0);
  await snap("exam");
  if (web)
    await page.waitForFunction(
      () => document.querySelector("#shadowStatus").textContent.includes("评分已就绪"),
      null,
      { timeout: 240000 },
    );
  assert.equal(await page.evaluate(() => window.mic.calls), 0);
  await page.evaluate(() => (window.mic.deny = true));
  await tap("#mockRecord");
  await page.waitForFunction(() => document.querySelector("#mockStatus").textContent.includes("麦克风权限"));
  await noAnswer();

  for (const category of ["casi", "firearms"]) {
    const question = await text("#mockQuestion");
    const item = papers[category].find((q) => q.question.en === question);
    assert.ok(item, question);
    const sample = await synth.request({
      text: item.answer.en,
      voice: "am_fenrir",
      signal: new AbortController().signal,
    });
    await page.evaluate(
      async (wav) => {
        const decoder = new OfflineAudioContext(1, 1, 24000);
        window.mic.buffer = await decoder.decodeAudioData(
          Uint8Array.from(atob(wav), (c) => c.charCodeAt(0)).buffer,
        );
        window.mic.deny = false;
      },
      Buffer.from(await sample.arrayBuffer()).toString("base64"),
    );
    await tap("#mockRecord");
    await page.waitForSelector("#mockRecord.recording");
    await page.waitForFunction(() => window.mic.ended);
    await noAnswer();
    const played = await page.evaluate(() => window.mic.played);
    await tap("#mockRecord");
    await page.waitForSelector("#mockAnswer");
    await page.waitForFunction((before) => window.mic.played > before, played);
    await stopped();
    assert.equal(await text("#mockAnswer"), item.answer.en);
    if (!web) assert.ok(speech.some((s) => s.text === item.answer.en && s.voice === "af_bella"));
    const heard = await text("#mockHeard");
    assert.ok(
      (await page.locator("#mockVerdict").boundingBox()).y >=
        (await page.locator(".topbar").boundingBox()).height - 1,
    );
    console.log(category, item.id, heard, await text("#mockVerdict"), await text("#mockSounds"));
    await snap(category);
    await tap("#mockMine");
    await page.waitForFunction(() => document.querySelector("#mockMine").textContent.includes("停止"));
    await tap("#mockEdit");
    await page.fill("#mockText", item.answer.en);
    await tap("#mockRecheck");
    await page.waitForSelector("#mockEditBox[hidden]", { state: "attached" });
    assert.equal(await text("#mockVerdict"), "要点齐全");
    assert.match(await text("#mockSounds"), /已核对 [1-9]/);
    assert.equal(
      await page.evaluate(() =>
        Object.values(localStorage).some((value) => value.includes("blob:") || value.includes("data:audio")),
      ),
      false,
    );
    if (category === "casi") {
      await tap("#mockNext");
      await noAnswer();
      for (let i = 0; i < 4; i++) await tap("#mockSkip");
      assert.equal(await page.locator(".mock-summary li").count(), 5);
      await tap("#mockFix");
      await noAnswer();
      assert.match(await text(".mock-head"), /1 \/ 4/);
      await tap("#mockExit");
      await page.setViewportSize({ width: 375, height: 780 });
      await tap('#tabs [data-tab="topics"]');
      await tap('#topicChoices [data-category="firearms"]');
      assert.equal(new URL(page.url()).hash, "#firearms");
      await tap("#examMock");
      assert.equal(new URL(page.url()).hash, "#firearms/mock");
      await noAnswer();
    } else {
      await tap("#mockRetry");
      await noAnswer();
      assert.equal(await text("#mockQuestion"), question);
      await tap("#mockRecord");
      await page.waitForSelector("#mockRecord.recording");
      await tap('#tabs [data-tab="home"]');
      await stopped();
      assert.equal(await text("#mock"), "");
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  }
  assert.deepEqual(errors, []);
  console.log("PASS 模拟考试、独立录音、校对重评、示范与切题清理", target);
} finally {
  await browser?.close();
  await server?.close();
}
