// npm run build:pages 后执行。也可以追加正式网址，验证真实的 HTTPS 部署。
import assert from "node:assert/strict";
import { chromium, devices, webkit } from "playwright-core";
import { preview } from "vite";
import { userKey } from "../src/core/profile.js";
import { checkExampleLayout } from "./example-layout.js";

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
    window.ttsVoices = [];
    window.wordIpas = [];
    const send = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (data, ...rest) {
      if (data?.voice && data?.text) window.ttsVoices.push(data.voice);
      if (data?.voice && data?.wordIpa) window.wordIpas.push(data.wordIpa);
      return send.call(this, data, ...rest);
    };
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
        if (!new URL(args[0], document.baseURI).pathname.endsWith("/worker.js")) return;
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
  async function listenTopic(tag, label) {
    await tap("#tabs [data-tab=topics]");
    const sound = await listen(`#topicChoices [data-category=${tag}]`, label);
    assert.equal(new URL(page.url()).hash, tag === "internet" ? "#vocab/internet" : "#" + tag);
    return sound;
  }
  page.on("requestfailed", (r) => console.log("未完成", r.url().slice(0, 125), r.failure()?.errorText));
  await page.goto(base);
  await page.fill("#loginName", "ipad-test");
  await tap("#loginForm button");
  await page.waitForSelector("#home.active");
  assert.ok(await page.isVisible("#shadowSetup"), "首页应显示跟读准备状态");
  const weights = () => requests.filter((url) => url.endsWith(".onnx")).length;
  const runtimes = () => requests.filter((url) => url.endsWith(".wasm")).length;
  const packs = () => requests.filter((url) => /\/course-[a-f0-9]+\.bin$/.test(url)).length;
  const generatedCount = () => page.evaluate(() => window.events.filter(([type]) => type === "audio").length);
  await listen("#tabs [data-tab=vocab]", "单词");
  assert.ok(await page.isVisible("#tabs [data-tab=vocab] + [data-tab=topics]"));
  assert.deepEqual(
    await page.locator("#studyTopics button").evaluateAll((buttons) => buttons.map((b) => b.dataset.topic)),
    ["all", "core", "casi", "firearms", "internet"],
  );
  assert.equal(await page.locator("#deckFilters [data-f=casi], #deckFilters [data-f=firearms]").count(), 0);
  assert.equal(await page.innerText("#flash .word"), "federal");
  const first = await listen("#fReveal", "例句");
  assert.equal(first.rate, 0.8);
  assert.ok(first.seconds > 2);
  const replay = await listen("#flash [data-slow]", "慢听");
  assert.equal(replay.rate, 0.8);
  assert.equal(replay.seconds, first.seconds);
  await listen("#studyTopics [data-topic=firearms]", "枪牌考官口令");
  assert.equal(new URL(page.url()).hash, "#firearms");
  assert.equal(await page.innerText("#flash .word"), "walk me through");
  await checkExampleLayout(page, "#examPreview");
  await listen("#examPreview .example-play", "枪牌考官例句");
  await tap("#deckTitle");
  await checkExampleLayout(page, "#deckList .exam-line");
  await listen("#deckList .exam-entry:first-child .example-play", "词库考场例句");
  await tap("#deckTitle");
  await tap("#examDialog");
  await listen("#dialog [data-play='0']", "考官模拟对话");
  await listen("#backToExam", "返回考官口令");
  assert.equal(await page.innerText("#deckCount"), "20");
  await listen("#examSections [data-section=briefing]", "枪牌新场景");
  assert.equal(await page.innerText("#flash .word"), "safety briefing");
  await listen("#examPreview", "考前说明例句");
  await listen("#examSections [data-section=reporting]", "事件陈述词卡");
  assert.equal(await page.innerText("#flash .word"), "firsthand account");
  await listen("#examPreview", "事件陈述例句");
  await tap("#examDialog");
  await listen("#dialog [data-play='0']", "事件陈述对话");
  await listen("#backToExam", "返回事件陈述");
  await listen("#studyTopics [data-topic=casi]", "CASI 短语");
  assert.equal(new URL(page.url()).hash, "#casi");
  await listen("#examSections [data-section=equipment]", "CASI 新场景");
  assert.equal(await page.innerText("#flash .word"), "equipment check");
  await listen("#examPreview", "装备调整例句");
  await listen("#examSections [data-section=transition]", "单板换刃时机");
  assert.equal(await page.innerText("#flash .word"), "transition");
  await listen("#examPreview", "换刃时机例句");
  await listen("#examSections [data-section=all]", "返回 CASI");
  assert.equal(new URL(page.url()).hash, "#casi");
  assert.equal(await page.innerText("#flash .word"), "show me");
  const snow = await listen("#fReveal", "CASI 例句");
  assert.equal(snow.rate, 0.8);
  assert.ok(snow.seconds > 2);
  assert.ok(await page.innerText("#flash .ex-zh"));
  assert.ok(await page.isVisible("#flash [data-repeat]"));
  assert.ok(await page.isVisible("#flash [data-shadow]"));
  assert.ok(
    requests.some((url) => url.endsWith("/web-voice/listen.js")),
    "打开网页应自动准备跟读",
  );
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
  assert.match(await page.innerText("#partnerVoice option:checked"), /Emma/);
  await listen("#btnTestVoice", "英式男声试听");
  assert.equal(await generatedCount(), 0, "示范、考场练习和音色试听应全部命中现成录音");
  const files = requests.filter((url) => url.endsWith(".m4a"));
  assert.equal(files.length, new Set(files).size, "提前取用和立即点播应共用一次请求");
  await tap("#btnStopVoice");
  await tap("#tabs [data-tab=speak]");
  await tap("#scenes [data-c=firearms]");
  const generated = await listen("#dialog [data-play='0']", "英式女声考官，实时合成");
  assert.deepEqual(await page.evaluate(() => window.ttsVoices), ["bf_emma"]);
  assert.ok(generated.seconds > 1);
  assert.ok(
    await page.evaluate(() => window.events.some(([event, size]) => event === "audio" && size > 40000)),
  );
  await listen("#dialog [data-play='0']", "同音色重播");
  assert.equal(await generatedCount(), 1);
  await tap("#tabs [data-tab=settings]");
  await page.selectOption("#modelVoice", "af_bella");
  assert.equal(weights(), 1);
  assert.equal(runtimes(), 1);
  await page.waitForFunction(() =>
    document.querySelector("#speechNote").textContent.includes("模型和课程示范已保存在这台设备"),
  );
  assert.equal(packs(), 1);
  const beforeReload = requests.filter((url) => url.endsWith(".m4a")).length;
  await page.setViewportSize(devices["iPad Pro 11 landscape"].viewport);
  await page.reload();
  await page.waitForSelector("#settings.active");
  assert.equal(await page.innerText("#userName"), "ipad-test");
  await listen("#tabs [data-tab=learned]", "重新打开已学词卡");
  assert.equal(await page.innerText("#learnedCount"), "1");
  assert.equal(await page.innerText("#learnedFlash .word"), "show me");
  await listenTopic("casi", "刷新后进入 CASI");
  await listen("#examSections [data-section=debrief]", "首次点播已下载的考场词条");
  assert.equal(await page.innerText("#flash .word"), "self-assessment");
  const newExample = await listen("#examPreview", "首次点播已下载的考场例句");
  assert.equal(newExample.rate, 0.8);
  assert.ok(newExample.seconds > 2);
  for (const [tag, section] of [
    ["casi", "intake"],
    ["firearms", "station"],
  ]) {
    await listenTopic(tag, "进入考场");
    const prompt = await listen("#examQA", "考官提问");
    assert.equal(await page.inputValue("#qaScene"), tag + "-" + section);
    assert.ok(await page.isHidden("#qaAnswer"));
    await tap("#qaHint summary");
    assert.ok(await page.isHidden("#qaAnswer"));
    const answer = await listen("#qaReveal", "参考回答");
    assert.equal(prompt.rate, 0.8);
    assert.equal(answer.rate, 0.8);
    assert.ok(prompt.seconds > 1 && answer.seconds > 1);
    assert.ok(await page.isVisible("#qaRecord"));
    const slow = await listen("#qaSlowAnswer", "慢听回答");
    assert.equal(slow.rate, 0.8);
    assert.equal(slow.seconds, answer.seconds);
    await listen("#qaNext", "考官追问");
    assert.ok(await page.isHidden("#qaAnswer"));
  }
  await listen("#tabs [data-tab=vocab]", "返回综合练习");
  await listen("#studyTopics [data-topic=internet]", "网络语");
  assert.equal(await page.innerText("#deckCount"), "296");
  assert.equal(await page.innerText("#flash .word"), "meme");
  assert.ok(await page.isHidden("#topicGroup"));
  await listen("#fReveal", "网络流行语例句");
  await listen("#vocabDock [data-q='2']", "网络缩写");
  assert.equal(await page.innerText("#flash .word"), "LOL");
  await listenTopic("internet", "从专题返回网络语");
  assert.equal(await page.innerText("#flash .word"), "LOL");
  for (const [tag, group, word] of [
    ["chat", "线上协作", "FYI"],
    ["slang", "游戏直播", "speedrun"],
  ]) {
    await listen(`#internetKinds [data-kind=${tag}]`, tag);
    assert.equal(new URL(page.url()).hash, "#vocab/" + tag);
    assert.equal(await page.innerText("#deckCount"), "148");
    const count = await page.evaluate(() => window.sounds.length);
    await page.selectOption("#topicGroup", group);
    // 先等切组自动朗读的词开始播放，再单独检查翻卡的例句。
    await page.waitForFunction((n) => window.sounds.length > n, count);
    assert.equal(await page.innerText("#flash .word"), word);
    const sentence = await listen("#fReveal", group + "例句");
    assert.equal(sentence.rate, 0.8);
    assert.ok(sentence.seconds > 1);
    assert.equal(await page.innerText("#fEx mark"), word);
  }
  assert.equal(
    requests.filter((url) => url.endsWith(".m4a")).length,
    beforeReload,
    "新场景应直接读取上次保存的示范",
  );
  await tap("#tabs [data-tab=settings]");
  await page.selectOption("#modelVoice", "bm_george");
  await listen("#btnTestVoice", "刷新后试听");
  await tap("#tabs [data-tab=speak]");
  await tap("#scenes [data-c=firearms]");
  await listen("#dialog [data-play='0']", "刷新后重播已合成的对话");
  assert.equal(await generatedCount(), 0);
  await listen("#dialog [data-play='1']", "用已保存模型合成下一句");
  assert.deepEqual(await page.evaluate(() => window.ttsVoices), ["bm_george"]);
  assert.equal(await generatedCount(), 1);
  assert.equal(weights(), 1, "重新打开后不应再次下载模型");
  assert.equal(runtimes(), 1, "重新打开后不应再次下载运行库");
  assert.equal(packs(), 1, "重新打开后不应再次下载整组示范");
  await listen("#tabs [data-tab=vocab]", "回到单词");
  await tap("#deckTitle");
  await page.fill("#deckSearch", "present");
  await tap('#deckList [data-senses="present"]');
  const before = await page.evaluate(() => window.wordIpas.length);
  const noun = await listen('#senseContent [data-read-pos="n"]', "present 名词");
  const verb = await listen('#senseContent [data-read-pos="v"]', "present 动词");
  const adj = await listen('#senseContent [data-read-pos="adj"]', "present 形容词");
  assert.deepEqual(
    await page.evaluate((n) => window.wordIpas.slice(n), before),
    [],
    "present 的词性示范已经随课程下载",
  );
  assert.equal(noun.seconds, adj.seconds, "同音的名词和形容词共用音频");
  assert.equal(verb.rate, 0.8);
  await tap("#senseDialog .sense-heading button");
  await page.fill("#deckSearch", "record");
  await tap('#deckList [data-senses="record"]');
  await listen("#detailEx", "record 动词例句");
  await tap("#senseDialog .sense-heading button");
  await page.fill("#deckSearch", "close");
  await tap('#deckList [data-senses="close"]');
  await listen('#senseContent [data-read-pos="adj"]', "close 形容词");
  await listen('#senseContent [data-read-pos="v"]', "close 动词");
  await listen('#senseContent [data-read-pos="n"]', "close 名词");
  assert.deepEqual(await page.evaluate((n) => window.wordIpas.slice(n), before), ["kloʊs", "kloʊz"]);
  await tap("#senseDialog .sense-heading button");
  await tap("#openDictionary");
  await page.fill("#lookupQuery", "present");
  const found = await listen('#lookupDetail [aria-label="听动词读音"]', "查词点读 present 动词");
  assert.equal(found.seconds, verb.seconds);
  await page.fill("#lookupQuery", "serendipity");
  await page.waitForSelector("#lookupDetail h3:text-is('serendipity')");
  await listen("#lookupDetail [data-pronounce]", "补充词典整词朗读");
  await page.fill("#lookupQuery", "cinnamon");
  await page.waitForSelector("#lookupDetail .example-credit");
  assert.ok(await page.isVisible("#lookupDetail [data-word-practice]"));
  assert.ok(await page.isVisible("#lookupDetail [data-shadow]"));
  await listen("#lookupDetail .syllable:first-child", "查词拆读");
  await listen("#lookupDetail .lookup-example", "查词语料例句");
  await tap("#closeDictionary");
  assert.equal(await page.inputValue("#deckSearch"), "close");
  await page.evaluate((key) => {
    const data = JSON.parse(localStorage.getItem(key));
    data.cards = { present: { ef: 2.5, iv: 1, reps: 1, due: 1, t0: 1, lapses: 0 } };
    localStorage.setItem(key, JSON.stringify(data));
    history.replaceState(null, "", "#vocab");
  }, userKey("ipad-test"));
  await page.reload();
  await page.waitForSelector('#flash .word:text-is("present")');
  await listen("#fReveal", "翻面听名词例句");
  const durations = new Set();
  for (const pos of ["adj", "v", "n"]) {
    const example = await listen(`#fExPlay [data-example-pos="${pos}"]`, "present " + pos + " 例句");
    assert.ok(example.seconds > 1);
    durations.add(example.seconds);
    assert.equal(
      await page.getAttribute(`#flash .word-line [data-read-pos="${pos}"]`, "aria-pressed"),
      "true",
    );
  }
  assert.equal(durations.size, 3, "present 的三个按钮应播放各自的录音");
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
