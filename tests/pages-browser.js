// npm run build:pages 后执行。也可以追加正式网址，验证真实的 HTTPS 部署。
import assert from "node:assert/strict";
import { chromium, devices, webkit } from "playwright-core";
import { preview } from "vite";

const published = "https://clintsun1977.github.io/maple-english/";
const target = process.argv[2];
if (target && target !== published) throw new Error("只允许测试 " + published);
const server = target
  ? null
  : await preview({
      configFile: false,
      base: "/maple-english/",
      build: { outDir: ".packaging/pages" },
      preview: { host: "127.0.0.1", port: 0 },
    });
const base = target || server.resolvedUrls.local[0];
const errors = [];
const requests = [];
const browser =
  process.env.MAPLE_WEBKIT === "1"
    ? await webkit.launch()
    : await chromium.launch({ channel: "chrome", chromiumSandbox: true });
try {
  const page = await browser.newPage({ ...devices["iPad Pro 11"] });
  page.setDefaultTimeout(target ? 120000 : 45000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error")
      errors.push(msg.text().slice(0, 200) + " " + msg.location().url.slice(0, 120));
  });
  page.on("response", (res) => {
    if (res.status() >= 400) errors.push(res.status() + " " + res.url());
  });
  page.context().on("request", (req) => {
    if (req.url().startsWith("blob:") || req.url().startsWith("data:")) return;
    requests.push(req.url());
    if (!req.url().startsWith(base) || req.url().includes("/api/") || req.method() !== "GET")
      errors.push("意外请求 " + req.url());
  });
  await page.addInitScript(() => {
    window.sounds = [];
    window.events = [];
    document.addEventListener("click", () => (window.tapped = performance.now()), true);
    const listeners = new WeakSet();
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (!listeners.has(this)) {
        listeners.add(this);
        this.addEventListener("playing", () => {
          if (this.src.startsWith("blob:"))
            window.sounds.push({
              rate: this.playbackRate,
              seconds: this.duration,
              delay: Math.round(performance.now() - window.tapped),
            });
        });
      }
      return play.call(this);
    };
    const worker = window.Worker;
    window.Worker = class extends worker {
      constructor(...args) {
        super(...args);
        this.addEventListener("message", ({ data }) => {
          if (data.type !== "progress") window.events.push([data.type, data.blob?.size, data.message]);
        });
      }
    };
  });
  const tap = (selector) => page.locator(selector).tap();
  async function listen(selector, label) {
    const count = await page.evaluate(() => window.sounds.length);
    await tap(selector);
    await page.waitForFunction((n) => window.sounds.length > n, count);
    const sound = await page.evaluate(() => window.sounds.at(-1));
    assert.ok(sound.seconds > 0.15);
    console.log(label, sound);
    return sound;
  }
  page.on("requestfailed", (r) => console.log("未完成", r.url().slice(0, 125), r.failure()?.errorText));
  await page.goto(base);
  await page.fill("#loginName", "ipad-test");
  await tap("#loginForm button");
  await page.waitForSelector("#home.active");
  assert.ok(!requests.some((url) => url.endsWith(".onnx")));
  await listen("#tabs [data-tab=vocab]", "单词");
  assert.equal(await page.innerText("#flash .word"), "federal");
  const first = await listen("#fReveal", "例句");
  assert.ok(first.seconds > 2);
  const replay = await listen("#flash [data-slow]", "慢听");
  assert.equal(replay.rate, 0.8);
  assert.equal(replay.seconds, first.seconds);
  await listen("#tabs [data-tab=firearms]", "枪牌考官口令");
  assert.equal(await page.innerText("#flash .word"), "walk me through");
  await listen("#examPreview", "枪牌考官例句");
  await tap("#examDialog");
  await listen("#dialog [data-play='0']", "考官模拟对话");
  await listen("#backToExam", "返回考官口令");
  assert.equal(await page.innerText("#deckCount"), "20");
  await listen("#tabs [data-tab=casi]", "CASI 短语");
  assert.equal(await page.innerText("#flash .word"), "show me");
  const snow = await listen("#fReveal", "CASI 例句");
  assert.equal(snow.rate, 1);
  assert.ok(snow.seconds > 2);
  assert.ok(await page.innerText("#flash .ex-zh"));
  assert.ok(await page.isVisible("#flash [data-repeat]"));
  assert.ok(!(await page.isVisible("#flash [data-shadow]")));
  await tap("#vocabDock [data-q='2']");
  assert.notEqual(await page.innerText("#flash .word"), "show me");
  await tap("#tabs [data-tab=listen]");
  await tap("#dictShow");
  assert.ok(await page.innerText("#dictResult .dict-en"));
  await tap("#dictNext");
  assert.ok(await page.isVisible("#dictPlay"));
  await tap("#tabs [data-tab=speak]");
  assert.ok(await page.isVisible("#playAll"));
  await tap("#tabs [data-tab=settings]");
  assert.ok(await page.isVisible("#btnExport"));
  assert.equal(await page.locator("#modelVoice option").count(), 6);
  await page.waitForFunction(() => window.events.some(([event]) => event === "ready" || event === "failed"));
  assert.match(await page.innerText("#speechNote"), /已就绪/);
  await page.selectOption("#modelVoice", "bm_george");
  const generated = await listen("#btnTestVoice", "切换英式男声，实时合成");
  assert.ok(generated.seconds > 1);
  assert.ok(
    await page.evaluate(() => window.events.some(([event, size]) => event === "audio" && size > 40000)),
  );
  await listen("#btnTestVoice", "同音色重播");
  assert.equal(await page.evaluate(() => window.events.filter(([type]) => type === "audio").length), 1);
  await tap("#btnStopVoice");
  await page.selectOption("#modelVoice", "af_bella");
  const weights = () => requests.filter((url) => url.endsWith(".onnx")).length;
  assert.equal(weights(), 1);
  await page.setViewportSize(devices["iPad Pro 11 landscape"].viewport);
  await page.reload();
  await page.waitForSelector("#settings.active");
  assert.equal(await page.innerText("#userName"), "ipad-test");
  await tap("#tabs [data-tab=learned]");
  assert.equal(await page.innerText("#learnedCount"), "1");
  assert.equal(await page.innerText("#learnedFlash .word"), "show me");
  await page.waitForFunction(() => window.events.some(([event]) => event === "ready"));
  assert.equal(weights(), 1, "刷新后不应再次下载模型");
  await tap("#tabs [data-tab=settings]");
  await page.selectOption("#modelVoice", "bm_george");
  await listen("#btnTestVoice", "刷新后重播");
  assert.equal(await page.evaluate(() => window.events.filter(([type]) => type === "audio").length), 0);
  assert.deepEqual(errors, []);
  console.log("PASS 词卡、例句、变速、听写、对话、后台合成与模型缓存", base);
} catch (err) {
  console.error(errors.slice(0, 6), await pageState());
  throw err;
} finally {
  await browser.close();
  await server?.close();
}
async function pageState() {
  return browser
    .contexts()[0]
    ?.pages()[0]
    ?.evaluate(() => ({
      status: document.querySelector("#speechNote")?.textContent,
      events: window.events,
      sounds: window.sounds,
      result: document.querySelector("#speechResult")?.textContent,
      toast: document.querySelector("#toast")?.textContent,
    }))
    .catch(() => null);
}
