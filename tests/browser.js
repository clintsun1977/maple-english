// npm run test:browser 仅用本地模型和模拟的本机语音接口，不会调用外部语音服务。
import assert from "node:assert/strict";
import { testShadow } from "./shadow-browser.js";
import { chromium } from "playwright-core";
import { preview } from "vite";
import { installed } from "../server/model-files.js";
import { SCENARIOS } from "../src/content/index.js";
import { computeBase, examCards, VOCAB_SPLIT } from "../src/features/vocabulary/catalog.js";

import { createServer } from "node:http";
import { once } from "node:events";

// Claude 只连本机的 Messages 替身，即使开发机已经配置了密钥。
const coachCalls = [];
const upstream = createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  coachCalls.push(JSON.parse(Buffer.concat(chunks)));
  const attempt = coachCalls.at(-1).messages[0].content.startsWith("{");
  const hints = attempt
    ? {
        tip: "先听清原句里的 federal，注意第一个音节。",
        drill: "单独练习 federal government 两遍，再连上后半句。",
      }
    : {
        stress: ["Show", "turns", "speed"],
        linking: "轻读 me，接到 a。",
        intonation: "说到 speed 时收低。",
      };
  res.end(
    JSON.stringify({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(hints) }] }),
  );
});
upstream.listen(0, "127.0.0.1");
await once(upstream, "listening");
process.env.ANTHROPIC_API_KEY = "test-local-only";
process.env.ANTHROPIC_MODEL = "claude-sonnet-5-6";
process.env.ANTHROPIC_MESSAGES_URL = `http://127.0.0.1:${upstream.address().port}/v1/messages`;
process.env.TTS_PROVIDER = "kokoro";
let browser, server;
try {
  server = await preview({ preview: { port: 4173, open: false } });
  browser = await chromium.launch({ channel: "chrome", chromiumSandbox: true });
  await testShadow(browser, server.resolvedUrls.local[0], coachCalls);
  coachCalls.length = 0;
  const page = await browser.newPage({ viewport: { width: 1194, height: 834 } });
  const errors = [];
  const requests = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  page.on("request", (req) => {
    if (req.method() === "POST" && req.url().endsWith("/api/speech")) requests.push(req.postDataJSON());
  });
  await page.addInitScript(() => {
    window.playback = [];
    localStorage.setItem("maple-en-speech-source", "browser");
    window.spoken = [];
    const urls = new Map();
    const makeURL = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (blob) => {
      const url = makeURL(blob);
      if (blob.type === "audio/x-maple-test") urls.set(url, blob);
      return url;
    };
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const stub = urls.get(this.src);
      if (stub)
        return stub.text().then((text) => {
          window.spoken.push({ text, rate: this.playbackRate });
          this.onended?.();
        });
      this.addEventListener("playing", () => window.playback.push(this.playbackRate), { once: true });
      return play.call(this);
    };
    window.speechSynthesis.speak = () => {
      window.attemptedBrowserVoice = true;
    };
  });
  page.setDefaultNavigationTimeout(90000);
  page.setDefaultTimeout(30000);
  const click = (sel) => page.locator(sel).first().click();
  const text = (sel) => page.locator(sel).first().innerText();
  const tab = (name) => click("#tabs [data-tab=" + name + "]");
  const generalSize = String(computeBase("balanced").length);
  const topicTags = ["internet", "firearms", "casi"];
  async function checkInternet(kind) {
    assert.equal(new URL(page.url()).hash, "#vocab/" + kind);
    assert.equal(await text("#internetTitle"), "网络语");
    assert.ok(await page.isVisible('#tabs [data-tab="topics"][aria-current="page"]'));
    assert.ok(await page.isVisible('#studyTopics [data-topic="internet"][aria-pressed="true"]'));
    assert.equal(await page.isVisible("#topicGroup"), kind !== "internet");
    assert.equal(await text("#deckCount"), kind === "internet" ? "296" : "148");
  }
  async function openTopic(tag) {
    await tab("topics");
    assert.equal(new URL(page.url()).hash, "#topics");
    if (["internet", "slang", "chat"].includes(tag)) {
      await click('#topicChoices [data-category="internet"]');
      await checkInternet("internet");
      if (tag !== "internet") {
        await click(`#internetKinds [data-kind="${tag}"]`);
        await checkInternet(tag);
      }
      return;
    }
    await click(`#topicChoices [data-category="${tag}"]`);
    assert.equal(new URL(page.url()).hash, "#" + tag);
    assert.ok(await page.isVisible('#tabs [data-tab="topics"][aria-current="page"]'));
  }
  async function checkWordOptions() {
    assert.deepEqual(
      await page.locator("#studyTopics button").evaluateAll((buttons) => buttons.map((b) => b.dataset.topic)),
      ["all", "core", "casi", "firearms", "internet"],
    );
    assert.equal(await text("#studyTopics [data-topic=internet]"), "网络语");
    for (const tag of [...topicTags, "slang", "chat"]) {
      assert.equal(
        await page.locator(`#deckFilters [data-f="${tag}"], #tabs [data-tab="${tag}"]`).count(),
        0,
      );
    }
    assert.ok(await page.isVisible('#tabs [data-tab="vocab"] + [data-tab="topics"]'));
  }
  async function checkExamLayout(expectedRows) {
    const buttons = await page.locator("#examSections button").evaluateAll((items) =>
      items.map((item) => ({
        top: item.offsetTop,
        fits: item.scrollWidth <= item.clientWidth && item.offsetHeight >= 44,
      })),
    );
    const rows = new Map();
    for (const { top, fits } of buttons) {
      assert.ok(fits, "考试场景按钮应易于点按且文字不溢出");
      rows.set(top, (rows.get(top) || 0) + 1);
    }
    assert.deepEqual([...rows.values()], expectedRows);
  }
  const login = async (name) => {
    await page.fill("#loginName", name);
    await click("#loginForm button");
    await page.waitForSelector("#login", { state: "hidden" });
  };
  const fakeLocalAudio = (route) =>
    route.request().method() === "GET"
      ? installed()
        ? route.continue()
        : route.fulfill({
            json: { id: "kokoro", label: "Kokoro", voices: [{ id: "af_bella", label: "Bella" }] },
          })
      : route.fulfill({ contentType: "audio/x-maple-test", body: route.request().postDataJSON().text });
  if (!installed()) await page.route("**/api/speech", fakeLocalAudio);
  await page.goto(server.resolvedUrls.local[0] + "#settings");
  await login("test-user");
  await page.waitForSelector("#speechSource");
  await page.waitForSelector("#coachStatus:not(:empty)");
  assert.match(await text("#coachStatus"), /claude-sonnet-5-6/);
  assert.equal(await page.inputValue("#setRate"), "0.8");
  assert.equal(await page.inputValue("#exampleRate"), "global");
  if (installed()) {
    assert.equal(await page.inputValue("#speechSource"), "kokoro");
    assert.equal(await page.locator("#modelVoice option").count(), 6);
    assert.match(await text("#partnerVoice option:checked"), /Michael/);
    assert.equal(await page.locator('#partnerVoice [value="af_bella"]').count(), 0);
    await click("#btnTestVoice");
    await page.waitForFunction(() => document.querySelector("#speechResult").textContent === "试听完成");
    assert.equal(requests.length, 1);
    assert.equal(requests[0].voice, "af_bella");
    assert.equal(await page.evaluate(() => window.playback[0]), 0.8);
    await click("#btnTestVoice");
    await page.waitForFunction(() => window.playback.length >= 2);
    await click("#btnStopVoice");
    assert.equal(requests.length, 1, "replay must use the cache");
    await page.selectOption("#modelVoice", "am_michael");
    await tab("listen");
    await click("#dictSlow");
    await page.waitForFunction(() => window.playback.length >= 3);
    assert.ok(Math.abs((await page.evaluate(() => window.playback.at(-1))) - 0.7) < 0.001);
    assert.equal(requests.at(-1).voice, "am_michael");
    await click("#dictNext");
    await tab("settings");
    await page.route("**/api/speech", (r) => r.fulfill({ status: 502, body: "{}" }));
    await click("#btnTestVoice");
    await page.waitForFunction(() =>
      document.querySelector("#speechResult").textContent.includes("朗读失败"),
    );
    assert.ok(!(await page.evaluate(() => window.attemptedBrowserVoice)));
    await page.unroute("**/api/speech");
    await page.selectOption("#modelVoice", "am_fenrir");
    await page.selectOption("#exampleRate", "natural");
    await tab("vocab");
    await click("#fReveal");
    await page.waitForFunction(() => window.playback.at(-1) === 1);
    assert.equal(requests.at(-1).voice, "am_fenrir");
    assert.ok(requests.at(-1).text.includes("federal government"));
    const count = requests.length;
    await click("#flash [data-slow]");
    await page.waitForFunction(() => window.playback.at(-1) === 0.8);
    assert.equal(requests.length, count, "slow listening must use the original audio");
    await tab("settings");
    await page.selectOption("#exampleRate", "global");
    console.log(
      "PASS Kokoro playback, replay cache, voice selection, slow audio, cancellation, no browser fallback",
    );
  } else console.log("Kokoro not installed. Skipping live model checks.");
  assert.equal(await page.locator("#speechSource option[value=browser]").count(), 0);
  if (installed()) await page.route("**/api/speech", fakeLocalAudio);
  if (installed()) {
    await page.selectOption("#partnerVoice", "bf_emma");
    const before = requests.length;
    await click("#btnTestPair");
    await page.waitForFunction(() => window.spoken.length >= 2);
    assert.deepEqual(
      requests.slice(before).map((r) => r.voice),
      ["bf_emma", "am_fenrir"],
    );
    await page.reload();
    await page.waitForSelector("#settings.active");
    assert.equal(await page.inputValue("#partnerVoice"), "bf_emma");
    await page.selectOption("#modelVoice", "af_bella");
    await page.selectOption("#partnerVoice", "");
    await openTopic("casi");
    await click("#examSections [data-section=intake]");
    await click("#examQA");
    await page.waitForFunction(
      () => window.spoken.at(-1)?.text === document.querySelector("#qaQuestion").textContent,
    );
    assert.equal(requests.at(-1).voice, "am_michael");
    await click("#qaReveal");
    await page.waitForFunction(
      () => window.spoken.at(-1)?.text === document.querySelector("#qaAnswer .qa-line").textContent,
    );
    assert.equal(requests.at(-1).voice, "af_bella");
    await click("#qaNext");
    await page.waitForFunction(
      () => window.spoken.at(-1)?.text === document.querySelector("#qaQuestion").textContent,
    );
    assert.equal(requests.at(-1).voice, "am_michael");
    await tab("settings");
    await page.selectOption("#modelVoice", "am_fenrir");
    console.log("PASS 双人试听、音色记忆、考官追问和学员回答");
  }
  await tab("vocab");
  await checkWordOptions();
  assert.equal(await text("#deckCount"), generalSize);
  await click("#studyTopics [data-topic=core]");
  assert.equal(new URL(page.url()).hash, "#vocab/core");
  assert.equal(await text("#deckCount"), String(VOCAB_SPLIT.groups.core.length));
  assert.equal(await text("#flash .word"), VOCAB_SPLIT.groups.core[0].w);
  for (const tag of ["casi", "firearms"]) {
    await click(`#studyTopics [data-topic="${tag}"]`);
    assert.equal(new URL(page.url()).hash, "#" + tag);
    await click("#examBasics");
    const basics = examCards(tag, "basics");
    assert.equal(new URL(page.url()).hash, "#" + tag + "/basics");
    assert.equal(await text("#deckCount"), String(basics.length));
    assert.equal(await text("#flash .word"), basics[0].w);
    await click("#studyTopics [data-topic=all]");
    assert.equal(new URL(page.url()).hash, "#vocab");
  }
  await click("#studyTopics [data-topic=internet]");
  await checkInternet("internet");
  assert.deepEqual(await page.locator("#internetKinds button").allTextContents(), ["全部", "流行语", "缩写"]);
  assert.equal(await text("#flash .word"), "meme");
  assert.deepEqual((await page.locator("#deckList .deckitem b[data-say]").allTextContents()).slice(0, 4), [
    "meme",
    "LOL",
    "go viral",
    "LMAO",
  ]);
  await tab("topics");
  assert.deepEqual(
    await page
      .locator("#topicChoices button")
      .evaluateAll((buttons) => buttons.map((b) => b.dataset.category)),
    topicTags,
  );
  for (const [tag, word, n] of [
    ["firearms", "walk me through", 380],
    ["casi", "show me", 380],
    ["slang", "meme", 148],
    ["chat", "LOL", 148],
  ]) {
    await openTopic(tag);
    if (tag === "firearms" || tag === "casi") await checkExamLayout([5, 5, 5, 5]);
    assert.equal(await text("#flash .word"), word);
    assert.equal(await page.locator("#deckList .deckitem").count(), n);
    await click("#fReveal");
    assert.ok(await text("#flash .ex-zh"));
    if (tag === "casi") {
      // 翻卡前刚读过短语 show me，等例句实际播放后再测语速。
      const example = "Show me a few beginner turns at walking speed.";
      await page.waitForFunction((line) => window.spoken.at(-1)?.text === line, example);
      const first = await page.evaluate(() => window.spoken.at(-1));
      assert.equal(first.rate, 0.8);
      assert.equal(first.text, example);
      await click("#flash [data-repeat]");
      await page.waitForFunction(() =>
        document.querySelector("#flash [data-repeat]").textContent.includes("轮到你"),
      );
      await click("#flash [data-repeat]");
      const before = await page.evaluate(() => window.spoken.length);
      await click("#flash [data-repeat]");
      await page.waitForSelector('#flash [data-repeat][aria-pressed="false"]');
      assert.equal(await page.evaluate(() => window.spoken.length), before + 2);
      await click("#flash [data-tip]");
      assert.ok((await text("#fExTip")).includes("show"));
      assert.equal(coachCalls.length, 0);
      await click("#fExTip .coach-request button");
      await page.waitForSelector("#fExTip mark");
      assert.equal(await text("#fExTip mark"), "Show");
      assert.equal(coachCalls.length, 1);
      assert.equal(coachCalls[0].model, "claude-sonnet-5-6");
      assert.equal(coachCalls[0].messages[0].content, example);
      assert.equal(await text("#fExTip [lang=en]"), coachCalls[0].messages[0].content);
      const beforeReplay = await page.evaluate(() => window.spoken.length);
      await click("#fExPlay");
      await page.waitForFunction((n) => window.spoken.length > n, beforeReplay);
      assert.deepEqual(await page.evaluate(() => window.spoken.at(-1)), first);
      await click('#vocabMode [data-mode="read"]');
      await click("#fReveal");
      await click("#flash [data-tip]");
      await page.waitForSelector("#fExTip mark");
      assert.equal(coachCalls.length, 1, "reviewing a sentence must reuse the existing advice");
      console.log("PASS example speed, repeat, cancellation, optional mock Claude guidance");
    }
    if (tag === "chat") await page.waitForFunction(() => window.spoken.at(-1)?.text.startsWith("L O L,"));
    await click('#vocabDock [data-q="2"]');
  }
  for (const [tag, group, word] of [
    ["chat", "游戏组队", "GLHF"],
    ["chat", "日常短信", "WYD"],
    ["slang", "评论反应", "I'm dead"],
    ["slang", "短视频日常", "photo dump"],
    ["chat", "二手交易", "ISO"],
    ["slang", "群聊接话", "bet"],
  ]) {
    await openTopic(tag);
    assert.equal(await page.locator("#topicGroup option").count(), 11);
    await page.selectOption("#topicGroup", group);
    assert.equal(await text("#flash .word"), word);
    assert.equal(await page.locator("#deckList .deckitem").count(), 12);
    await click("#fReveal");
    // 例句开头可能大写，保留句子本身的拼写。
    assert.equal((await text("#fEx mark")).toLowerCase(), word.toLowerCase());
    if (word === "WYD") {
      await page.waitForFunction(() => window.spoken.at(-1)?.text.startsWith("W Y D "));
      await click("#vocab details summary");
      await page.fill("#deckSearch", "what are you doing");
      assert.equal(await page.locator("#deckList .deckitem").count(), 1);
      assert.match(await text("#deckList"), /WYD/);
      await click("#vocab details summary");
    }
  }
  await page.selectOption("#topicGroup", "");
  assert.equal(await page.locator("#deckList .deckitem").count(), 148);
  await click("#internetKinds [data-kind=internet]");
  await checkInternet("internet");
  assert.equal(await text("#flash .word"), "go viral", "两个子库与网络语共用已学词进度");
  await click("#backToTopics");
  assert.equal(new URL(page.url()).hash, "#topics");
  await tab("vocab");
  assert.ok(await page.isHidden("#topicGroup"));
  await tab("learned");
  assert.equal(await text("#learnedInfo"), "第 1 / 4 个");
  await click("#lReveal");
  await click("#learnedFlash [data-slow]");
  await page.waitForFunction(() => Math.abs(window.spoken.at(-1)?.rate - 0.8) < 0.001);
  await tab("speak");
  const line = await text("#dialog .line .en");
  await click("#dialog [data-play]");
  await page.waitForFunction((expected) => window.spoken.at(-1)?.text === expected, line);
  await tab("listen");
  await click("#dictShow");
  assert.ok(await text("#dictResult .dict-en"));
  await tab("settings");
  // 新版手动选择旧默认 0.95× 后，备份、导入和重新登录都应保留该值。
  await page.locator("#setRate").evaluate((slider) => {
    slider.value = "0.95";
    slider.dispatchEvent(new Event("input", { bubbles: true }));
  });
  assert.equal(await text("#rateVal"), "0.95×");
  const download = page.waitForEvent("download");
  await click("#btnExport");
  const backup = await (await download).path();
  await click("#btnSwitchUser");
  await login("another");
  await tab("learned");
  assert.equal(await text("#learnedInfo"), "");
  await tab("settings");
  await page.setInputFiles("#importFile", backup);
  await page.waitForSelector("#home.active");
  await page.reload();
  await tab("learned");
  assert.equal(await text("#learnedInfo"), "第 1 / 4 个");
  await page.setViewportSize({ width: 390, height: 844 });
  await tab("vocab");
  await checkWordOptions();
  await openTopic("casi");
  await checkExamLayout([4, 4, 4, 4, 4]);
  assert.equal(await text("#flash .word"), "link your turns");
  await page.waitForFunction(() => window.spoken.at(-1)?.text === "link your turns");
  assert.equal(await page.evaluate(() => window.spoken.at(-1).rate), 0.95);
  await click("#fReveal");
  await page.waitForFunction(() => window.spoken.at(-1)?.text !== "link your turns");
  assert.equal(await page.evaluate(() => window.spoken.at(-1).rate), 0.95);
  await click("#flash [data-tip]");
  assert.equal(coachCalls.length, 1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await click("#examSections [data-section=feedback]");
  assert.match(page.url(), /#casi\/feedback$/);
  assert.equal(await text("#deckCount"), "20");
  assert.equal(await text("#flash .word"), "what did you notice");
  await click('#vocabMode [data-mode="listen"]');
  assert.equal(await text("#fPlay"), "🔊 重听整句");
  assert.equal(await page.locator("#flash .ex").count(), 0);
  await page.waitForFunction(() =>
    window.spoken.at(-1)?.text.toLowerCase().startsWith("what did you notice"),
  );
  await click("#fReveal");
  assert.equal((await text("#fEx mark")).toLowerCase(), "what did you notice");
  await click("#examDialog");
  assert.equal(await page.locator("#dialog .line").count(), 8);
  assert.equal(await text("#dialog .exam-role"), "考官");
  assert.ok(await page.isVisible('#scenes [data-s="casi-feedback"].active'));
  await click("#backToExam");
  assert.equal(await text("#examProgress"), "已学 0 / 20");
  await page.reload();
  await page.waitForSelector("#examHeader");
  assert.equal(await text("#flash .word"), "what did you notice");
  await openTopic("firearms");
  assert.equal(await text("#examProgress"), "已学 1 / 380");
  await checkExamLayout([4, 4, 4, 4, 4]);
  for (const [tag, sections] of [
    [
      "firearms",
      [
        "briefing",
        "comparison",
        "hazards",
        "reasoning",
        "wording",
        "notices",
        "range",
        "paperwork",
        "reporting",
      ],
    ],
    [
      "casi",
      [
        "equipment",
        "lift",
        "balance",
        "adaptation",
        "onefoot",
        "transition",
        "analysis",
        "delivery",
        "debrief",
      ],
    ],
  ]) {
    await openTopic(tag);
    for (const section of sections) {
      await click(`#examSections [data-section=${section}]`);
      assert.equal(new URL(page.url()).hash, `#${tag}/${section}`);
      assert.equal(await text("#deckCount"), "20");
      assert.equal(await text("#examProgress"), "已学 0 / 20");
      await click("#examDialog");
      assert.ok(await page.isVisible(`#scenes [data-s="${tag}-${section}"].active`));
      assert.equal(await page.locator("#dialog .line").count(), 8);
      await click("#backToExam");
      assert.equal(new URL(page.url()).hash, `#${tag}/${section}`);
    }
  }
  await page.setViewportSize({ width: 820, height: 1180 });
  for (const tag of ["casi", "firearms"]) {
    await openTopic(tag);
    await click("#examQA");
    assert.ok(await page.isHidden("#scenes"));
    assert.equal(await page.locator("#qaScene option").count(), 19);
    const groups = SCENARIOS.filter((s) => s.oral && s.cat === tag);
    for (const sc of groups) {
      await page.selectOption("#qaScene", sc.id);
      assert.equal(await text("#qaQuestion"), sc.lines[0].en);
      assert.ok(await page.isHidden("#qaAnswer"));
      await click("#qaHint summary");
      assert.ok(await page.isHidden("#qaAnswer"));
      await click("#qaReveal");
      assert.equal(await text("#qaAnswer .qa-line"), sc.lines[1].en);
      assert.ok(await page.isVisible("#qaRecord"));
      await click("#qaSlowAnswer");
      await page.waitForFunction((expected) => {
        const last = window.spoken.at(-1);
        return last?.text === expected && last.rate === 0.8;
      }, sc.lines[1].en);
      await click("#qaNext");
      assert.equal(await text("#qaQuestion"), sc.lines[2].en);
      assert.ok(await page.isHidden("#qaAnswer"));
      assert.ok(!(await page.locator("#qaHint").evaluate((el) => el.open)));
      await click("#qaPrev");
      assert.ok(await page.isDisabled("#qaPrev"));
    }
    for (let i = 0; i < 9; i++) await click("#qaNext");
    assert.equal(await text("#qaRound"), "第 10 / 10 问");
    await page.reload();
    await page.waitForSelector("#qaAgain");
    assert.equal(await text("#qaQuestion"), groups.at(-1).lines[18].en);
    await click("#qaAgain");
    await click("#qaScript");
    assert.equal(await page.locator("#dialog .line").count(), 20);
    await click("#startInterview");
    await click("#backToExam");
    assert.equal(await text("#examProgress"), "已学 0 / 20");
    assert.equal(await text("#deckCount"), "20");
    assert.match(await text("#flash .tagpill"), /考官提问/);
  }
  console.log("PASS 口试十组问答、提示、慢听、刷新与词卡跳转");
  await openTopic("firearms");
  await checkExamLayout([5, 5, 5, 5]);
  await click("#examSections [data-section=identify]");
  await click("#vocab details summary");
  await page.fill("#deckSearch", "dummy round");
  assert.ok((await text("#deckList")).includes("dummy round"));
  await tab("vocab");
  await checkWordOptions();
  assert.ok(await page.isVisible('#studyTopics [data-topic="all"][aria-pressed="true"]'));
  assert.equal(await text("#deckCount"), generalSize);
  assert.ok(await page.isHidden("#examHeader"));
  for (const [route, expected, activeTab, size] of [
    ["#vocab/internet", "#vocab/internet", "topics", 296],
    ["#vocab/slang", "#vocab/slang", "topics", VOCAB_SPLIT.groups.slang.length],
    ["#vocab/chat", "#vocab/chat", "topics", VOCAB_SPLIT.groups.chat.length],
    ["#vocab/core", "#vocab/core", "vocab", VOCAB_SPLIT.groups.core.length],
    ["#vocab/firearms", "#vocab", "vocab", generalSize],
    ["#vocab/casi", "#vocab", "vocab", generalSize],
    ["#casi", "#casi", "topics", 380],
    ["#firearms", "#firearms", "topics", 380],
    ["#casi/basics", "#casi/basics", "topics", examCards("casi", "basics").length],
    ["#firearms/basics", "#firearms/basics", "topics", examCards("firearms", "basics").length],
  ]) {
    await page.goto(server.resolvedUrls.local[0] + route);
    await page.reload();
    await page.waitForSelector("#vocab.active");
    assert.equal(new URL(page.url()).hash, expected);
    assert.ok(await page.isVisible(`#tabs [data-tab="${activeTab}"][aria-current="page"]`));
    assert.equal(await text("#deckCount"), String(size));
    if (expected.startsWith("#vocab/") && activeTab === "topics") {
      await checkInternet(expected.split("/")[1]);
    } else if (activeTab === "topics") {
      assert.ok(await page.isVisible("#examHeader"));
      assert.equal(
        await page.getAttribute("#examBasics", "aria-pressed"),
        String(expected.endsWith("/basics")),
      );
    } else {
      const tag = expected === "#vocab" ? "all" : "core";
      assert.ok(await page.isVisible(`#studyTopics [data-topic="${tag}"][aria-pressed="true"]`));
      assert.ok(await page.isHidden("#examHeader"));
    }
  }
  assert.deepEqual(errors, []);
  console.log("PASS profiles, export/import, vocabulary, speaking, listening and mobile");
} finally {
  await browser?.close();
  await server?.close();
  upstream.close();
}
