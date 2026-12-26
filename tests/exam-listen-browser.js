// 构建桌面版后运行。只替换本机语音接口和麦克风，检查真正送到播放器的角色、句子和语速。
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";
import { preview } from "vite";
import { SCENARIOS } from "../src/content/index.js";
import { VOCAB_SPLIT, extraOf } from "../src/features/vocabulary/catalog.js";
import { voices } from "../src/speech/voices.js";

const server = await preview({
  configFile: false,
  build: { outDir: process.env.MAPLE_TEST_DIST || "dist" },
  preview: { host: "127.0.0.1", port: 0, open: false },
});
const url = server.resolvedUrls.local[0];
const errors = [];
const topics = ["casi", "firearms"];
const scenes = SCENARIOS.filter((s) => topics.includes(s.cat));
const examLines = new Map(scenes.flatMap((s) => s.lines.map((line) => [line.en, { ...line, topic: s.cat }])));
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
    window.spoken = [];
    Object.defineProperty(navigator, "mediaDevices", {
      value: {
        async getUserMedia() {
          throw new DOMException("test", "NotAllowedError");
        },
      },
    });
    HTMLMediaElement.prototype.play = async function () {
      const request = await (await fetch(this.src)).json();
      window.spoken.push({ ...request, rate: this.playbackRate });
      this.onended?.();
    };
  });
  const tap = (sel) => page.locator(sel).tap();
  const fits = async () =>
    assert.ok(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= window.innerWidth &&
          [...document.querySelectorAll("#listen button, #listen select")]
            .filter((el) => el.offsetWidth)
            .every((el) => el.scrollWidth <= el.clientWidth + 1),
      ),
      "听写按钮和选择栏应完整显示",
    );
  const speech = async (sel, expected, expectedRate = 0.95) => {
    const before = await page.evaluate(() => window.spoken.length);
    await tap(sel);
    await page.waitForFunction((n) => window.spoken.length > n, before);
    const { voice, text, rate } = await page.evaluate(() => window.spoken.at(-1));
    const line = expected || examLines.get(text);
    if (line) {
      assert.equal(text, line.en);
      assert.equal(voice, line.who === "them" ? "am_michael" : "af_bella", text);
    }
    assert.ok(Math.abs(rate - expectedRate) < 0.001, sel + " playback rate " + rate);
    return line;
  };
  const reveal = async (line) => {
    assert.equal(await page.locator("#dictResult .dict-en").count(), 0);
    await tap("#dictShow");
    assert.equal(await page.innerText("#dictResult .dict-en"), line.en);
    assert.equal(await page.innerText("#dictResult .dict-zh"), line.zh);
    assert.ok(await page.isVisible("#dictResult [data-shadow]"));
  };

  for (const topic of topics) {
    const group = scenes.filter((s) => s.cat === topic);
    const [question, answer] = group[0].lines;
    const open = async () => {
      await page.waitForSelector("#listen.active");
      assert.equal(new URL(page.url()).hash, "#listen/" + topic);
      await fits();
    };
    await page.goto(url + "#listen/" + topic);
    if (topic === "casi") {
      await page.fill("#loginName", "exam-listening");
      await tap("#loginForm button");
    } else await page.reload();
    await open();
    assert.match(await page.innerText("#dictProgress"), /1 \/ 212/);
    await speech("#dictPlay", question);
    await speech("#dictSlow", question, 0.665);
    await reveal(question);
    await speech("#dRe", question);
    await speech("#dReSlow", question, 0.665);
    await tap("#dictResult [data-shadow]");
    await page.waitForFunction(() =>
      document.querySelector("#shadowActivity").textContent.includes("麦克风权限"),
    );
    assert.equal(await page.innerText("#shadowTarget"), question.en);
    await speech("#shadowDemo", question, 1);
    await tap("#shadowFinish");
    await speech("#dictNext", answer);
    await speech("#dictSlow", answer, 0.665);
    await reveal(answer);
    await speech("#dictResult .dict-en", answer);
    await fits();
    const scene = group.at(-1);
    const section = scene.id.slice(topic.length + 1);
    await page.selectOption("#dictScene", section);
    await speech("#dictPlay", scene.lines[0]);
    await speech("#dictNext", scene.lines[1]);
    await page.reload();
    await open();
    assert.equal(await page.inputValue("#dictScene"), section);
    await speech("#dictPlay", scene.lines[1]);
    await page.selectOption("#dictScene", "cards");
    assert.match(await page.innerText("#dictProgress"), topic === "casi" ? /1 \/ 440/ : /1 \/ 420/);
    const card = VOCAB_SPLIT.groups[topic][0];
    const details = extraOf(card);
    await speech("#dictPlay", { en: card.ex.replace(card.w, details.say) });
    await reveal({ en: card.ex, zh: details.exZh });
    await page.selectOption("#dictScene", "");
    await speech("#dictPlay", answer);
    console.log("PASS", topic, "听写入口、角色音色、跟读、场景与刷新进度");
  }
  // 从同一页直接切换专题时，各自的进度仍保留，iPad 横屏右侧操作区不能遮住题目。
  await page.setViewportSize({ width: 1180, height: 820 });
  for (const topic of topics) {
    await tap('#dictSources [data-source="' + topic + '"]');
    assert.equal(new URL(page.url()).hash, "#listen/" + topic);
    await fits();
    const card = await page.locator("#listen .dict-card").boundingBox();
    const dock = await page.locator("#dictDock").boundingBox();
    assert.ok(dock.x >= card.x + card.width && dock.y + dock.height <= page.viewportSize().height);
    await speech("#dictPlay", scenes.find((s) => s.cat === topic).lines[1]);
  }
  await page.setViewportSize({ width: 375, height: 780 });
  await tap('#dictSources [data-source="all"]');
  for (const focus of ["balanced", "news", "life"]) {
    if (focus !== "balanced") {
      await tap('#tabs [data-tab="home"]');
      await tap('#focusSeg [data-focus="' + focus + '"]');
      await tap('#tabs [data-tab="listen"]');
    }
    await fits();
    const played = [];
    for (let i = 0; i < 10; i++) {
      const line = await speech(i === 0 ? "#dictPlay" : "#dictNext");
      if (line) {
        played.push([line.topic, line.who]);
        const context = await page.innerText("#dictContext");
        assert.match(context, line.topic === "casi" ? /CASI/ : /枪牌/);
        assert.match(context, line.who === "them" ? /考官/ : /回答/);
        await reveal(line);
      }
    }
    assert.deepEqual(
      played,
      topics.flatMap((topic) => [
        [topic, "them"],
        [topic, "you"],
      ]),
    );
    console.log("PASS", focus, "综合听写前十句含两组双人考场对话");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
