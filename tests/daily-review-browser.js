// 构建电脑版后运行 node tests/daily-review-browser.js。使用模拟语音接口和有逾期词卡的旧档案。
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";
import { preview } from "vite";
import { dateKey } from "../src/core/dates.js";
import { LAST_KEY, userKey } from "../src/core/profile.js";
import { computeBase, keyOf } from "../src/features/vocabulary/catalog.js";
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

  const day = dateKey();
  // 旧档案已达新词目标，70 张综合词卡和 1 张专题词卡都已逾期。
  const cards = Object.fromEntries(
    computeBase("balanced")
      .slice(0, 70)
      .map((w, i) => [keyOf(w), { ef: 2.5, t0: 1000, due: 1000 + i, reps: 2, lapses: 0, iv: 2 }]),
  );
  cards["chat:lol"] = { ...cards.federal, due: 1 };
  await page.addInitScript(
    ({ cards, day, profileKey, lastKey }) => {
      HTMLMediaElement.prototype.play = async function () {
        this.onended?.();
      };
      if (!localStorage.getItem(profileKey))
        localStorage.setItem(
          profileKey,
          JSON.stringify({
            settings: { newPerDay: 15 },
            cards,
            days: { [day]: { nw: 15, rv: 0, dict: 0, speak: 0 } },
          }),
        );
      localStorage.setItem(lastKey, "review");
    },
    { cards, day, profileKey: userKey("review"), lastKey: LAST_KEY },
  );
  await page.goto(url + "#home");
  const tab = (name) => page.locator('#tabs [data-tab="' + name + '"]').tap();
  const goal = page.locator("#goals [data-go=vocab]");
  const update = async (s, v) => {
    await page.fill(s, String(v));
    await page.locator(s).blur();
  };
  const grade = async (q) => {
    await page.locator("#fReveal").tap();
    await page.locator('#vocabDock [data-q="' + q + '"]').tap();
  };
  const openChat = async () => {
    await tab("topics");
    await page.locator("#topicChoices [data-category=internet]").tap();
  };

  await goal.waitFor();
  assert.match(await goal.innerText(), /今日待复习 45/);
  await tab("vocab");
  assert.match(await page.innerText("#vocabQueueInfo"), /剩余 45 张/);
  await tab("settings");
  assert.equal(await page.inputValue("#setReviewPerDay"), "45");
  await update("#setNewPerDay", 3);
  assert.equal(await page.inputValue("#setReviewPerDay"), "9");
  await update("#setReviewPerDay", 2);
  await update("#setNewPerDay", 4);
  assert.equal(await page.inputValue("#setReviewPerDay"), "2");
  await page.reload();
  await page.waitForSelector("#setNewPerDay");
  assert.equal(await page.inputValue("#setReviewPerDay"), "2");
  await tab("vocab");
  assert.match(await page.innerText("#vocabQueueInfo"), /剩余 2 张/);
  // 忘记的词会在同一队列再出现一次，但只消耗一个复习名额。
  await grade(0);
  await grade(2);
  await grade(2);
  assert.match(await page.innerText("#flash"), /今天的复习已达上限/);
  await tab("home");
  assert.match(await goal.innerText(), /已复习 2 · 今日待复习 0/);
  assert.match(await goal.innerText(), /✅/);

  // 专题与综合练习共用复习量，恢复自动跟随时立即按新目标计算。
  await openChat();
  assert.match(await page.innerText("#flash"), /今天的复习已达上限/);
  await tab("settings");
  await page.locator("#resetReviewPerDay").tap();
  assert.equal(await page.inputValue("#setReviewPerDay"), "12");
  await tab("vocab");
  assert.match(await page.innerText("#vocabQueueInfo"), /剩余 10 张/);
  await openChat();
  assert.equal(await page.innerText("#flash .word"), "LOL");
  await grade(2);
  await tab("home");
  assert.match(await goal.innerText(), /已复习 3 · 今日待复习 9/);
  await tab("vocab");
  assert.match(await page.innerText("#vocabQueueInfo"), /剩余 9 张/);
  await tab("settings");
  await update("#setReviewPerDay", 0);
  await tab("vocab");
  assert.match(await page.innerText("#flash"), /今天的复习已达上限/);
  assert.deepEqual(errors, []);
  console.log(
    "PASS 复习量自动 45 和 9、手动与恢复、跨页即时生效、同日重试、专题共享复习量、刷新、首页完成状态",
  );
} finally {
  await browser?.close();
  await server.close();
}
