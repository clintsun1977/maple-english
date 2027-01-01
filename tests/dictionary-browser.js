// 构建后验证不同尺寸、查词与学习状态隔离。真实的网页语音验证见 pages-browser.js。
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";
import { preview } from "vite";
import { userKey } from "../src/core/profile.js";
import { voices } from "../src/speech/voices.js";
import { checkExampleLayout } from "./example-layout.js";

const server = await preview({
  configFile: false,
  preview: { host: "127.0.0.1", port: 0, open: false },
});
const url = server.resolvedUrls.local[0];
let browser;
try {
  browser =
    process.env.MAPLE_WEBKIT === "1"
      ? await webkit.launch()
      : await chromium.launch({ channel: "chrome", chromiumSandbox: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  page.setDefaultTimeout(30000);
  page.setDefaultNavigationTimeout(90000);
  const errors = [],
    speech = [];
  let downloads = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/*", (route) => {
    const req = route.request(),
      path = req.url();
    if (/^(blob|data):/.test(path)) return route.continue();
    if (/\/reference-.*\.js/.test(path)) downloads++;
    if (path === url + "api/speech") {
      if (req.method() === "GET") return route.fulfill({ json: { id: "kokoro", label: "Kokoro", voices } });
      speech.push(req.postDataJSON());
      return route.fulfill({ contentType: "audio/x-maple-test", body: req.postData() });
    }
    if (path === url + "api/listen") return route.fulfill({ json: { enabled: true, phonemes: true } });
    if (path === url + "api/coach") return route.fulfill({ json: { enabled: false } });
    if (path.startsWith(url) && req.method() === "GET") return route.continue();
    errors.push(path);
    return route.abort();
  });
  await page.addInitScript(() => {
    window.recordings = 0;
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: async () => {
          window.recordings++;
          throw new DOMException("denied", "NotAllowedError");
        },
      },
    });
    HTMLMediaElement.prototype.play = async function () {
      this.onerror = null;
      this.onended?.();
    };
  });
  const tap = (selector) => page.locator(selector).tap();
  const state = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), userKey("lookup-test"));
  const screenshot = async (name) => {
    if (process.env.MAPLE_SNAPSHOTS)
      await page.screenshot({ path: ".packaging/" + name + ".png", scale: "css" });
  };
  const query = async (text, term) => {
    await page.fill("#lookupQuery", text);
    await page.waitForFunction(
      (word) => document.querySelector("#lookupDetail h3")?.textContent === word,
      term,
    );
  };
  await page.goto(url + "#vocab");
  await page.fill("#loginName", "lookup-test");
  await tap("#loginForm button");
  await tap("#fReveal");
  await page.waitForSelector("#fEx");
  const card = await page.innerHTML("#flash");
  const initial = await state();
  assert.equal(downloads, 0);
  await screenshot("lookup-vocab");
  await tap("#openDictionary");
  await page.waitForSelector(".lookup-license");
  assert.equal(downloads, 1);
  assert.equal(await page.evaluate(() => document.activeElement.id), "lookupQuery");
  await screenshot("lookup-start");
  await query("PrEsEnT", "present");
  assert.equal(await page.locator(".lookup-sense").count(), 3);
  await screenshot("lookup");
  for (const width of [320, 375, 768, 1180]) {
    await page.setViewportSize({ width, height: 800 });
    await checkExampleLayout(page, "#lookupDetail .lookup-example");
    assert.ok(
      await page.evaluate(() =>
        [".topbar", "#lookupScroll", "#lookupForm"].every((s) => {
          const box = document.querySelector(s);
          return box.scrollWidth <= box.clientWidth + 1;
        }),
      ),
      String(width),
    );
  }
  await screenshot("lookup-tablet");
  await tap('#lookupDetail [aria-label="听动词读音"]');
  assert.equal(await page.innerText("#lookupDetail .pronunciation-guide strong"), "ZENT");
  await tap('#lookupDetail [data-relation="synonyms"]');
  await page.waitForSelector("#relationList .related-word");
  assert.match(await page.innerText("#relationList"), /show/);
  assert.doesNotMatch(await page.innerText("#relationList"), /gift/);
  await tap("#wordRelations button.primary");
  if (await page.locator("#lookupDetail [data-word-practice]").isVisible()) {
    assert.equal(await page.evaluate(() => window.recordings), 0);
    await tap("#lookupDetail [data-word-practice]");
    await page.waitForSelector("#shadowActivity:text('未获得麦克风权限')");
    assert.match(await page.innerText("#shadowTarget"), /present/i);
    await tap("#shadowDemo");
    await tap("#shadowFinish");
    await tap("#lookupEx0Actions [data-shadow]");
    await page.waitForSelector("#shadowActivity:text('未获得麦克风权限')");
    assert.match(await page.innerText("#shadowTarget"), /present/i);
    await tap("#shadowFinish");
    assert.equal(await page.evaluate(() => window.recordings), 2);
  }
  assert.equal(await page.locator("#lookupDetail [data-tip], #lookupEx0Tip").count(), 0);
  await tap("#lookupEx0Actions [data-slow]");
  await tap("#lookupDetail .syllable:first-child");
  await tap('#lookupDetail [aria-label="听名词读音"]');
  await tap('#lookupDetail [data-example="0"] .example-play');
  await query("ran", "run");
  assert.ok(speech.some((r) => r.wordIpa === "prɪˈzɛnt"));
  assert.ok(speech.some((r) => r.wordIpa === "ˈprɛzənt"));
  assert.ok(speech.some((r) => /\bpresent\b/.test(r.text)));
  assert.match(await page.innerText(".lookup-form-word"), /ran.*原形/);
  await tap("[data-form]");
  await tap("[data-more]");
  assert.equal(await page.locator(".lookup-row").count(), 39);
  assert.ok(speech.some((r) => r.text === "ran"));
  await query("手枪", "handgun");
  await query("laughing out loud", "LOL");
  await query("break a leg", "break a leg");
  await query("CASI", "CASI");
  await page.fill("#lookupQuery", "presnet");
  await page.waitForSelector("#lookupStatus:text('你想查')");
  await tap(".lookup-row:first-of-type");
  assert.equal(await page.textContent("#lookupDetail h3"), "present");
  await tap("[data-back]");
  await page.fill("#lookupQuery", "<img src=x onerror=alert()>");
  await page.waitForSelector("#lookupContent h3:text('没有找到')");
  assert.equal(await page.locator("#lookupContent img").count(), 0);
  await tap("#closeDictionary");
  assert.equal(await page.innerHTML("#flash"), card);
  assert.deepEqual(await state(), initial);
  assert.equal(new URL(page.url()).hash, "#vocab");
  await tap('#tabs [data-tab="home"]');
  await tap("#openDictionary");
  await query("serendipity", "serendipity");
  await page.waitForSelector("#lookupDetail .generated-ipa");
  assert.ok((await page.locator("#lookupDetail .syllable").count()) >= 4);
  assert.ok(await page.isVisible("#lookupDetail [data-example]"));
  await tap("[data-save-word]");
  assert.equal((await state()).custom.at(-1).w, "serendipity");
  await tap("#closeDictionary");
  await tap("#openDictionary");
  await query("serendipity", "serendipity");
  assert.equal(await page.innerText("#lookupDetail .lookup-source"), "我的生词");
  await query("house", "house");
  await tap("[data-save-word]");
  await tap("#closeDictionary");
  await tap("#openDictionary");
  await query("house", "house");
  assert.equal(await page.innerText("#lookupDetail .lookup-source"), "我的生词");
  assert.deepEqual(await page.locator("#lookupDetail .pos-ipa").allTextContents(), ["/haʊs/", "/haʊz/"]);
  assert.deepEqual(await page.locator("#lookupDetail [data-read-form]").allTextContents(), [
    "housed",
    "houses",
    "housing",
  ]);
  await query("cinnamon", "cinnamon");
  await page.waitForSelector("#lookupDetail .example-credit");
  await page.waitForSelector("#lookupDetail .generated-ipa");
  assert.equal(await page.locator(".lookup-sense").count(), 2);
  await screenshot("lookup-dictionary");
  await tap("[data-save-word]");
  assert.match((await state()).custom.at(-1).ex, /cinnamon/i);
  await tap("#closeDictionary");
  await tap("#openDictionary");
  await query("cinnamon", "cinnamon");
  assert.ok(await page.isVisible("#lookupDetail .example-credit"));
  assert.equal(await page.locator(".lookup-sense").count(), 2);
  assert.equal(downloads, 1);
  await tap("#closeDictionary");
  await tap("#btnSwitchUser");
  await page.fill("#loginName", "other");
  await tap("#loginForm button");
  await tap("#openDictionary");
  await query("serendipity", "serendipity");
  assert.equal(await page.innerText("#lookupDetail .lookup-source"), "日常英语");
  await query("cinnamon", "cinnamon");
  assert.equal(await page.innerText("#lookupDetail .lookup-source"), "英汉词典");
  await tap("#closeDictionary");
  // 网页首次使用时词典资源如果不可用，查阅和点读已加载的课程仍应可用。
  await page.route("**/reference-*.js", (route) => route.abort());
  await page.reload();
  await page.waitForSelector("#home.active");
  await tap("#openDictionary");
  await page.waitForSelector("#lookupStatus [data-retry]");
  await query("present", "present");
  assert.equal(await page.locator(".lookup-sense").count(), 3);
  assert.deepEqual(errors, []);
  console.log("PASS 查词、词性发音、例句、变形、拼写提示、按需加载、进度与账号隔离、手机和平板布局");
} finally {
  await browser?.close();
  await server.close();
}
