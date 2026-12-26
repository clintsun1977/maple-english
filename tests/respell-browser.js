// 构建电脑版后运行。语音接口返回原请求，便于核对播放器确实收到了完整词和慢速倍率。
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";
import { preview } from "vite";
import { voices } from "../src/speech/voices.js";

const server = await preview({
  configFile: false,
  build: { outDir: process.env.MAPLE_TEST_DIST || "dist" },
  preview: { host: "127.0.0.1", port: 0, open: false },
});
const url = server.resolvedUrls.local[0];
const errors = [];
let browser;
try {
  browser =
    process.env.MAPLE_WEBKIT === "1"
      ? await webkit.launch()
      : await chromium.launch({ channel: "chrome", chromiumSandbox: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 780 }, hasTouch: true });
  page.setDefaultTimeout(10000);
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", (route) => {
    const request = route.request();
    const path = request.url();
    if (/^(blob|data):/.test(path)) return route.continue();
    if (path === url + "api/speech") {
      return request.method() === "GET"
        ? route.fulfill({ json: { id: "kokoro", label: "Kokoro", voices } })
        : route.fulfill({ contentType: "audio/x-maple-test", body: request.postData() });
    }
    if (path === url + "api/listen" && request.method() === "GET")
      return route.fulfill({ json: { enabled: true, phonemes: true } });
    if (path === url + "api/coach" && request.method() === "GET")
      return route.fulfill({ json: { enabled: false } });
    if (path.startsWith(url) && request.method() === "GET") return route.continue();
    errors.push(path);
    return route.abort();
  });
  await page.addInitScript(() => {
    window.slowWords = [];
    HTMLMediaElement.prototype.play = async function () {
      if (Math.abs(this.playbackRate - 0.7) < 0.001) {
        const request = await (await fetch(this.src)).json();
        window.slowWords.push(request.text);
      }
      this.onended?.();
    };
  });

  const tap = (selector) => page.locator(selector).tap();
  const capture = async (name) => {
    if (process.env.MAPLE_SNAPSHOTS)
      await page.screenshot({ path: ".packaging/respell-" + name + ".png", scale: "css" });
  };
  const guide = async (card, word, spoken = word) => {
    assert.equal(await page.innerText(card + " .word"), word);
    const button = page.locator(card + " button.pronunciation-guide");
    await button.waitFor();
    if (word === "federal") {
      assert.match(await button.locator("strong").first().innerText(), /fed/i);
      assert.match(await button.innerText(), /fed.*er.*l/is);
    }
    assert.ok(
      await button.evaluate((el) => {
        const box = el.getBoundingClientRect();
        return box.left >= 0 && box.right <= innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1;
      }),
      word + " 的分音节提示应在屏幕内完整显示",
    );
    const count = await page.evaluate(() => window.slowWords.length);
    await button.tap();
    await page.waitForFunction((before) => window.slowWords.length > before, count);
    assert.equal(await page.evaluate(() => window.slowWords.at(-1)), spoken);
  };

  await page.goto(url + "#vocab");
  await page.fill("#loginName", "word-guide");
  await tap("#loginForm button");
  await page.waitForSelector("#fReveal");
  await guide("#flash", "federal");
  await capture("federal");
  assert.ok(await page.isVisible("#fReveal"));
  await tap("#btnAddWord");
  await page.fill("#addW", "Steven");
  const previewSounds = page.locator("#addReading .pronunciation-sounds");
  await previewSounds.waitFor();
  assert.equal(await previewSounds.innerText(), "STEE·vuhn");
  await capture("steven");
  await tap("#addReading .pronunciation-guide");
  await page.waitForFunction(() => window.slowWords.at(-1) === "Steven");
  await page.fill("#addW", "Canada");
  await page.waitForFunction(
    () => document.querySelector("#addReading .pronunciation-sounds")?.textContent === "KAN·uh·duh",
  );
  await page.fill("#addW", "lol");
  await page.waitForFunction(
    () => document.querySelector("#addReading .pronunciation-sounds")?.textContent === "el oh EL",
  );
  await tap("#addReading .pronunciation-guide");
  await page.waitForFunction(() => window.slowWords.at(-1) === "L O L");
  await page.fill("#addW", "");
  assert.equal(await page.locator("#addReading button").count(), 0);
  await tap('#addDlg button[value="cancel"]');
  await tap('#vocabMode [data-mode="listen"]');
  assert.equal(await page.locator("#flash .pronunciation-guide").count(), 0);
  assert.doesNotMatch(await page.innerText("#flash"), /fed/i);
  await tap("#fReveal");
  await guide("#flash", "federal");
  await capture("revealed");
  await tap('#vocabDock [data-q="2"]');
  assert.equal(await page.locator("#flash .pronunciation-guide").count(), 0);

  await tap('#tabs [data-tab="learned"]');
  await guide("#learnedFlash", "federal");
  await tap("#lReveal");
  await guide("#learnedFlash", "federal");

  await tap('#tabs [data-tab="vocab"]');
  await tap('#vocabMode [data-mode="read"]');
  await tap('#studyTopics [data-topic="chat"]');
  await guide("#flash", "LOL", "L O L");
  await page.setViewportSize({ width: 1180, height: 820 });
  await tap("#fReveal");
  await guide("#flash", "LOL", "L O L");
  await capture("chat");
  assert.deepEqual(errors, []);
  console.log("PASS 新词音节和重音、听词隐藏、已学复习、缩写慢听及窄屏显示");
} finally {
  await browser?.close();
  await server.close();
}
