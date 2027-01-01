// 构建电脑版后运行。语音接口回传请求，按播放器实际播出的次序核对音素、整词和倍率。
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";
import { preview } from "vite";
import { userKey } from "../src/core/profile.js";
import { voices } from "../src/speech/voices.js";
import { checkExampleLayout, checkRightDock } from "./example-layout.js";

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
    window.spoken = [];
    HTMLMediaElement.prototype.play = async function () {
      const rate = Number(this.playbackRate.toFixed(3));
      if (rate === 0.8) {
        this.onerror = null;
        const clip = await (await fetch(this.src)).json();
        window.normalWord = clip.wordIpa ?? clip.text;
        return this.onended?.();
      }
      // 翻卡自动播放也走同一通道。只暂停拆读和慢听，便于逐步检查高亮和取消。
      if (rate !== 0.7 && rate !== 1) return this.onended?.();
      this.onerror = null; // 回传的 JSON 无需由浏览器真的解码。
      const request = await (await fetch(this.src)).json();
      if (rate === 1 && /[.?!]$/.test(request.text)) return this.onended?.();
      window.spoken.push({ ...request, rate });
      window.clip = this;
    };
  });

  const tap = (selector) => page.locator(selector).tap();
  const capture = async (name) => {
    if (process.env.MAPLE_SNAPSHOTS)
      await page.screenshot({ path: ".packaging/respell-" + name + ".png", scale: "css" });
  };
  const guide = async (card, word, sounds) => {
    if (card !== "#addReading") assert.equal(await page.innerText(card + " .word"), word);
    const box = page.locator(card + " .pronunciation-guide");
    await box.waitFor();
    assert.equal((await box.locator(".pronunciation-sounds").textContent()).trim(), sounds);
    assert.deepEqual(await box.locator("button.syllable").allTextContents(), sounds.split(/[· ]/));
    if (/[A-Z]/.test(sounds))
      assert.equal(await box.locator("strong").first().textContent(), sounds.match(/[A-Z]+/)[0]);
    assert.ok(
      await box.evaluate((el) =>
        [el, ...el.querySelectorAll("button")].every((item) => {
          const rect = item.getBoundingClientRect();
          return (
            rect.width > 0 &&
            rect.left >= -1 &&
            rect.right <= innerWidth + 1 &&
            item.scrollWidth <= item.clientWidth + 1
          );
        }),
      ),
      word + " 的分音节提示和播放按钮应在屏幕内完整显示",
    );
  };

  let played = 0;
  const expectClip = async (request, rate = 0.7) => {
    await page.waitForFunction((n) => window.spoken.length > n, played);
    const { voice, ...clip } = await page.evaluate((n) => window.spoken[n], played++);
    assert.ok(voice);
    assert.deepEqual(clip, { ...request, rate });
  };
  const finish = () => page.evaluate(() => window.clip.onended());
  const slow = async (card, text) => {
    await tap(card + " .pronunciation-slow");
    await expectClip(typeof text === "string" ? { text } : text);
    await finish();
  };
  const syllable = async (card, i, ipa) => {
    await expectClip({ syllable: ipa });
    const buttons = page.locator(card + " button.syllable");
    assert.deepEqual(
      await buttons.evaluateAll((items) => items.map((el) => el.classList.contains("is-playing"))),
      Array.from({ length: await buttons.count() }, (_, j) => i === j),
    );
  };
  const point = async (card, i, ipa) => {
    await page
      .locator(card + " button.syllable")
      .nth(i)
      .tap();
    await syllable(card, i, ipa);
    await finish();
    await page.waitForSelector(card + " button.syllable.is-playing", { state: "hidden" });
  };
  const sequence = async (card, text, parts) => {
    await tap(card + " .pronunciation-sequence");
    for (const [i, ipa] of parts.entries()) {
      await syllable(card, i, ipa);
      await finish();
    }
    await expectClip(typeof text === "string" ? { text } : text, 1);
    await finish();
    await page.waitForSelector(card + " .is-playing", { state: "hidden" });
  };

  await page.goto(url + "#vocab");
  await page.fill("#loginName", "word-guide");
  await tap("#loginForm button");
  await page.waitForSelector("#fReveal");
  for (const width of [320, 601, 820, 375]) {
    await page.setViewportSize({ width, height: 780 });
    assert.ok(
      await page
        .locator("#studyTopics button")
        .evaluateAll((buttons) =>
          buttons.every(
            (button) =>
              button.offsetTop === buttons[0].offsetTop &&
              button.scrollWidth <= button.clientWidth + 1 &&
              button.getBoundingClientRect().right <= innerWidth,
          ),
        ),
      width + "px 下五个词库入口应在同一排完整显示",
    );
  }
  await guide("#flash", "federal", "FED·er·uhl");
  assert.equal(await page.innerText("#flash .word-pos"), "adj. 形容词");
  assert.equal(await page.locator("#deckList .list-term .word-pos").first().textContent(), "adj.");
  await page.waitForFunction(() => window.normalWord === "federal");
  await capture("federal");
  await tap('#flash [data-relation="synonyms"]');
  assert.equal(await page.innerText("#relationTitle"), "federal");
  assert.equal(await page.innerText("#relationPart"), "adj. 形容词");
  assert.match(await page.innerText("#relationList"), /national/);
  await capture("relations");
  await tap("#relationList .related-word:first-of-type");
  await page.waitForFunction(() => window.normalWord === "national");
  await tap('#relationKinds [data-kind="antonyms"]');
  assert.match(await page.innerText("#relationList"), /non-federal/);
  await tap("#wordRelations .primary");
  assert.ok(await page.isVisible("#fReveal"), "查近反义词后仍然停在原词卡");
  await slow("#flash", "federal");
  await point("#flash", 1, "ər");
  await sequence("#flash", "federal", ["ˈfɛd", "ər", "əl"]);
  await tap("#flash .pronunciation-sequence");
  await syllable("#flash", 0, "ˈfɛd");
  // 首段结束后让播放器先进入音节间隔，在下一轮事件循环点停止。
  await page.evaluate(() => {
    window.clip.onended();
    setTimeout(() => document.querySelector("#flash .pronunciation-sequence").click(), 0);
  });
  await page.waitForTimeout(1000);
  assert.equal(await page.evaluate(() => window.spoken.length), played, "间隔中停止后不能再播下一段");
  assert.equal(await page.locator("#flash .is-playing").count(), 0);
  assert.ok(await page.isVisible("#fReveal"));
  await tap("#btnAddWord");
  await page.fill("#addW", "Steven");
  await guide("#addReading", "Steven", "STEE·vuhn");
  await capture("steven");
  await point("#addReading", 0, "ˈsti");
  await sequence("#addReading", "Steven", ["ˈsti", "vən"]);
  await slow("#addReading", "Steven");
  await page.fill("#addW", "Canada");
  await guide("#addReading", "Canada", "KAN·uh·duh");
  await page.fill("#addW", "lol");
  await guide("#addReading", "lol", "el oh EL");
  await slow("#addReading", "L O L");
  await page.fill("#addW", "");
  assert.equal(await page.locator("#addReading button").count(), 0);
  await tap('#addDlg button[value="cancel"]');
  await tap('#vocabMode [data-mode="listen"]');
  assert.equal(await page.locator("#flash .word-pos").count(), 0);
  assert.equal(await page.locator("#flash [data-relation]").count(), 0);
  assert.equal(await page.locator("#flash .pronunciation-guide").count(), 0);
  assert.doesNotMatch(await page.innerText("#flash"), /fed/i);
  await tap("#fReveal");
  assert.equal(await page.innerText("#flash .word-pos"), "adj. 形容词");
  assert.ok(await page.isVisible("button#fExPlay"));
  await checkExampleLayout(page, "#fEx");
  await checkRightDock(page, "#fExPlay");
  assert.equal(await page.locator("#flash [data-tip], #flash .pronunciation-tip").count(), 0);
  assert.equal(await page.locator("#flash [data-relation]").count(), 2);
  await guide("#flash", "federal", "FED·er·uhl");
  await point("#flash", 2, "əl");
  await capture("revealed");
  await tap('#vocabDock [data-q="2"]');
  assert.equal(await page.locator("#flash .pronunciation-guide").count(), 0);

  await tap('#tabs [data-tab="learned"]');
  assert.equal(await page.innerText("#learnedFlash .word-pos"), "adj. 形容词");
  await tap('#learnedFlash [data-relation="antonyms"]');
  assert.match(await page.innerText("#relationList"), /non-federal/);
  await tap("#wordRelations .primary");
  await guide("#learnedFlash", "federal", "FED·er·uhl");
  await point("#learnedFlash", 1, "ər");
  await tap("#lReveal");
  await guide("#learnedFlash", "federal", "FED·er·uhl");
  assert.ok(await page.isVisible("button#lExPlay"));
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 780 });
    await tap("#lExPlay");
    await checkExampleLayout(page, "#lEx");
    await checkRightDock(page, "#lExPlay");
    const actions = await page.locator("#lExActions").boundingBox();
    assert.ok(actions.y + actions.height <= (await page.locator("#learnedDock").boundingBox()).y);
    assert.ok(
      await page
        .locator("#learnedDock button")
        .evaluateAll((buttons) =>
          buttons.every((b) => b.scrollWidth <= b.clientWidth + 1 && b.clientWidth >= 44),
        ),
    );
  }
  assert.equal(await page.locator("#learnedFlash [data-tip]").count(), 0);
  await slow("#learnedFlash", "federal");

  await tap('#tabs [data-tab="vocab"]');
  await tap('#vocabMode [data-mode="read"]');
  async function openTopic(tag) {
    await tap('#tabs [data-tab="topics"]');
    await tap('#topicChoices [data-category="internet"]');
    await tap(`#internetKinds [data-kind="${tag}"]`);
    assert.equal(new URL(page.url()).hash, "#vocab/" + tag);
  }
  for (const size of [
    { width: 375, height: 780 },
    { width: 1180, height: 820 },
  ]) {
    await page.setViewportSize(size);
    await openTopic("slang");
    assert.equal(await page.innerText("#flash .word-pos"), "n. 名词");
    await guide("#flash", "meme", "meem");
    await point("#flash", 0, "mim");
    await openTopic("chat");
    assert.equal(await page.innerText("#flash .word-pos"), "abbr. 缩写");
    await guide("#flash", "LOL", "el oh EL");
    await slow("#flash", "L O L");
    await tap("#flash .pronunciation-sequence");
    await syllable("#flash", 0, "ɛl");
    await openTopic("slang");
    await page.waitForFunction(() => !window.clip.onended);
    await point("#flash", 0, "mim");
    await openTopic("chat");
  }
  await tap("#fReveal");
  await guide("#flash", "LOL", "el oh EL");
  await point("#flash", 2, "ˈɛl");
  await capture("chat");
  assert.equal(await page.evaluate(() => window.spoken.length), played);

  // 在同一档案里安排一张多词性复习卡，检查翻卡、分别点读和列表查阅。
  await page.evaluate((key) => {
    const profile = JSON.parse(localStorage.getItem(key));
    profile.cards.present = { ef: 2.5, iv: 1, reps: 1, due: 1, t0: 1, lapses: 0 };
    localStorage.setItem(key, JSON.stringify(profile));
  }, userKey("word-guide"));
  await page.setViewportSize({ width: 375, height: 780 });
  await page.goto(url + "#vocab");
  await page.reload();
  played = 0;
  await page.waitForSelector("#fReveal");
  assert.equal(await page.innerText("#flash .word"), "present");
  assert.equal(await page.locator("#flash .word-line .word-pos").count(), 3);
  assert.equal(await page.locator("#flash .word-sense").count(), 0);
  const partAudio = async (selector, expected) => {
    await page.evaluate(() => {
      window.normalWord = null;
    });
    await tap(selector);
    await page.waitForFunction((ipa) => window.normalWord === ipa, expected);
  };
  await page.waitForFunction(() => window.normalWord === "ˈprɛzənt");
  await guide("#flash", "present", "PREZ·uhnt");
  assert.deepEqual(await page.locator("#flash .word-line .pos-ipa").allTextContents(), [
    "/ˈprɛzənt/",
    "/ˈprɛzənt/",
    "/prɪˈzɛnt/",
  ]);
  await partAudio('#flash .word-line [data-read-pos="adj"]', "ˈprɛzənt");
  await partAudio('#flash .word-line [data-read-pos="v"]', "prɪˈzɛnt");
  await guide("#flash", "present", "prih·ZENT");
  await capture("verb");
  await slow("#flash", { wordIpa: "prɪˈzɛnt" });
  await sequence("#flash", { wordIpa: "prɪˈzɛnt" }, ["prɪ", "ˈzɛnt"]);
  await tap("#fReveal");
  await page.waitForFunction(() => window.normalWord === "I'll present our findings tomorrow.");
  await guide("#flash", "present", "prih·ZENT");
  assert.deepEqual(
    await page
      .locator("#fExPlay button")
      .allTextContents()
      .then((labels) => labels.map((s) => s.trim())),
    ["名词例句", "形容词例句", "动词例句"],
  );
  assert.equal(await page.getAttribute('#fExPlay [data-example-pos="v"]', "aria-pressed"), "true");
  assert.match(await page.innerText('#flash [data-pos="v"] .sense-stress'), /重读第 2 音节/);
  assert.equal(await page.locator("#flash .word-sense .ex-zh").count(), 3);
  assert.match(await page.innerText('#flash [data-pos="n"] .en-def'), /a gift/);
  assert.equal(await page.locator("#flash .word-sense [data-shadow]").count(), 3);
  assert.match(await page.innerText('#flash [data-pos="n"] h3'), /礼物/);
  assert.match(await page.innerText('#flash [data-pos="adj"] h3'), /在场/);
  assert.match(await page.innerText('#flash [data-pos="v"] h3'), /展示/);
  await capture("senses");
  await partAudio('#flash .word-sense [data-read-pos="n"]', "ˈprɛzənt");
  await guide("#flash", "present", "PREZ·uhnt");
  await partAudio('#fExPlay [data-example-pos="n"]', "Here's a present for you.");
  await partAudio('#fExPlay [data-example-pos="adj"]', "Everyone on the team was present.");
  assert.equal(await page.getAttribute('#flash .word-line [data-read-pos="adj"]', "aria-pressed"), "true");
  await tap("#fEx-v .example-play");
  await page.waitForFunction(() => window.normalWord === "I'll present our findings tomorrow.");
  assert.equal(await page.getAttribute('#fExPlay [data-example-pos="v"]', "aria-pressed"), "true");
  await tap("#fPlay");
  await page.waitForFunction(() => window.normalWord === "prɪˈzɛnt");
  await partAudio('#fExPlay [data-example-pos="v"]', "I'll present our findings tomorrow.");
  await capture("senses-end");
  await tap('#vocabDock [data-q="2"]');
  assert.ok(await page.locator("#flash .word").evaluate((word) => word.getBoundingClientRect().top >= 0));
  await tap("#deckTitle");
  await page.fill("#deckSearch", "在场的");
  await partAudio('#deckList .list-meanings:has([data-senses="present"]) [data-read-pos="v"]', "prɪˈzɛnt");
  assert.equal(await page.isVisible("#senseDialog"), false);
  await tap('#deckList [data-senses="present"]');
  assert.equal(await page.locator("#senseContent .word-sense").count(), 3);
  await checkExampleLayout(page, "#senseContent .ex");
  await partAudio('#senseContent [data-read-pos="n"]', "ˈprɛzənt");
  await partAudio('#senseContent [data-read-pos="v"]', "prɪˈzɛnt");
  await capture("senses-detail");
  await tap("#detailEx-adj .example-text");
  await page.waitForFunction(() => window.normalWord === "Everyone on the team was present.");
  await tap("#senseDialog .sense-heading button");
  await tap("#btnAddWord");
  await page.fill("#addW", "Testword");
  await page.selectOption("#addPos", "n");
  await page.fill("#addZh", "测试词");
  await page.fill("#addEx", "Here is a testword.");
  await tap("#addSense");
  assert.ok(await page.isDisabled('#extraSenses option[value="n"]'));
  await page.fill("#addExZh", "这是一个测试词。");
  await page.selectOption("#extraSenses select", "v");
  await page.fill("#extraSenses [data-zh]", "测试");
  await page.fill("#extraSenses [data-ex]", "We testword it.");
  await page.fill("#extraSenses [data-translation]", "我们测试它。");
  await tap("#addOk");
  await page.waitForSelector("#addDlg", { state: "hidden" });
  await page.fill("#deckSearch", "Testword");
  await tap('#deckList [data-senses="testword"]');
  assert.deepEqual(await page.locator("#senseContent .ex-zh").allTextContents(), [
    "这是一个测试词。",
    "我们测试它。",
  ]);
  await tap("#senseDialog .sense-heading button");
  console.log("PASS 多词性翻卡、例句点读和重播、词库查阅和自添词");
  // 每次只留下一个复习词，避免已学页的随机顺序干扰对例句的核对。
  for (const [word, count, tab, layout, width] of [
    ["provincial", 2, "vocab", "right", 375],
    ["present", 3, "learned", "left", 375],
    ["fine", 4, "learned", "right", 1180],
    ["right", 5, "vocab", "right", 320],
    ["round", 5, "vocab", "top", 820],
    ["testword", 2, "learned", "right", 820],
  ]) {
    await page.evaluate(
      ({ key, word, layout, tab }) => {
        const profile = JSON.parse(localStorage.getItem(key));
        profile.cards = { [word]: { ef: 2.5, iv: 1, reps: 1, due: 1, t0: 1, lapses: 0 } };
        localStorage.setItem(key, JSON.stringify(profile));
        localStorage.setItem("maple-en-layout", layout);
        history.replaceState(null, "", "#" + tab);
      },
      { key: userKey("word-guide"), word, layout, tab },
    );
    await page.setViewportSize({ width, height: 780 });
    await page.reload();
    const prefix = tab === "learned" ? "#l" : "#f";
    const dock = "#" + tab + "Dock";
    await tap(prefix + "Reveal");
    const group = prefix + "ExPlay";
    const positions = await page
      .locator(group + " button")
      .evaluateAll((list) => list.map((btn) => btn.dataset.examplePos));
    assert.equal(positions.length, count, word);
    assert.equal(await page.locator("#" + tab + " .flash [data-tip]").count(), 0);
    for (const viewport of [320, 375, 428, 600, 768, 1180, width]) {
      await page.setViewportSize({ width: viewport, height: 780 });
      const clipped = await page.locator(dock + " button").evaluateAll((list) =>
        list
          .filter((button) => {
            const rect = button.getBoundingClientRect();
            const parent = button.parentElement.getBoundingClientRect();
            return (
              rect.width < 44 ||
              rect.height < 44 ||
              rect.left < 0 ||
              rect.right > innerWidth + 1 ||
              rect.right > parent.right + 1 ||
              rect.left < parent.left - 1 ||
              rect.bottom > parent.bottom + 1 ||
              rect.top < parent.top - 1 ||
              button.scrollWidth > button.clientWidth + 1
            );
          })
          .map((b) => b.innerText),
      );
      assert.deepEqual(clipped, [], word + " " + layout + " " + viewport + "px");
      await checkExampleLayout(page, "#" + tab + " .flash .ex", layout);
      if (layout === "right") await checkRightDock(page, group);
    }
    for (const pos of positions) {
      const target = "#" + tab + ' .flash [data-pos="' + pos + '"] .ex';
      const text = await page.textContent(target + " .example-text");
      const button = group + ' [data-example-pos="' + pos + '"]';
      await partAudio(button, text);
      assert.equal(await page.getAttribute(button, "aria-pressed"), "true");
      assert.equal(await page.locator(group + ' [aria-pressed="true"]').count(), 1);
      assert.equal(
        await page.getAttribute("#" + tab + ' .word-line [data-read-pos="' + pos + '"]', "aria-pressed"),
        "true",
      );
      if (layout !== "top") {
        const line = await page.locator(target).boundingBox();
        const limit = width <= 600 ? (await page.locator(dock).boundingBox()).y : 780;
        assert.ok(line.y + line.height <= limit + 1 && line.y >= 0, word + " " + pos);
      }
    }
    await capture(word + "-" + tab);
  }
  console.log("PASS 多词性例句分区、单词和已学、固定栏下的例句定位及触摸区");
  assert.deepEqual(errors, []);
  console.log("PASS 单独点读、逐音节慢读和整词原速、间隔取消、切卡、听词、已学和手机平板布局");
} finally {
  await browser?.close();
  await server.close();
}
