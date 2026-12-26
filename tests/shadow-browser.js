import assert from "node:assert/strict";
import { checkPitch, checkExercises } from "./pronunciation-browser.js";
import { installed } from "../server/asr-files.js";
import { installed as hasPhones } from "../server/phones-files.js";
import { installed as hasVoice } from "../server/model-files.js";

// 用音量峰值附近的 10 ms 波形核对来源。允许放大、淡入淡出和 PCM 量化。
function comesFrom(clip, source) {
  let peak = 80;
  for (let i = peak; i < clip.length - 80; i++) if (Math.abs(clip[i]) > Math.abs(clip[peak])) peak = i;
  const wave = clip.slice(peak - 80, peak + 80);
  const power = wave.reduce((sum, v) => sum + v * v, 0);
  if (!power) return false;
  for (let i = 0; i <= source.length - wave.length; i++) {
    let dot = 0,
      energy = 0;
    for (let j = 0; j < wave.length; j++) {
      dot += source[i + j] * wave[j];
      energy += source[i + j] ** 2;
    }
    if (dot > 0.98 * Math.sqrt(power * energy)) return true;
  }
  return false;
}

async function checkPair(page, selector, originals) {
  await page.evaluate(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const decoder = new OfflineAudioContext(1, 1, 16000);
      const decoded = fetch(this.src)
        .then((res) => res.arrayBuffer())
        .then((data) => decoder.decodeAudioData(data));
      const pair = (window.pair = { audio: this, decoded });
      this.addEventListener("playing", () => (pair.started = true), { once: true });
      return play.call(this);
    };
  });
  await page.click(selector);
  await page.waitForFunction(() => window.pair?.started);
  assert.equal(await page.getAttribute(selector, "aria-pressed"), "true");
  await page.click(selector);
  assert.ok(await page.evaluate(() => window.pair.audio.paused));
  const samples = await page.evaluate(async () => Array.from((await window.pair.decoded).getChannelData(0)));
  // 编码器可能裁掉录音的静音，不能按总时长猜来源。示范的 three 含 /θ/，录音的 tree 含 /t/。
  assert.equal(originals.length, 2);
  const sources = await Promise.all(originals);
  const demo = sources.find(({ phones }) => phones.some((p) => p.phone === "θ"));
  const mine = sources.find(({ phones }) => phones.some((p) => p.phone === "t"));
  assert.ok(mine && demo && mine !== demo);
  let run = 0,
    silence = 0,
    end = 0;
  for (let i = 0; i < samples.length; i++) {
    run = samples[i] === 0 ? run + 1 : 0;
    if (run > silence) {
      silence = run;
      end = i + 1;
    }
  }
  assert.ok(silence >= 0.32 * 16000 && silence < 0.5 * 16000);
  const first = samples.slice(0, end - silence),
    second = samples.slice(end);
  assert.ok(
    [first, second].every((clip) => clip.length > 0.08 * 16000 && clip.length < demo.pcm.length * 0.7),
  );
  assert.ok(comesFrom(first, mine.pcm), "前半段应来自刚才的录音");
  assert.ok(comesFrom(second, demo.pcm), "后半段应来自本句示范");
}

// 只给浏览器注入本机合成的音轨，验证真实的 MediaRecorder、解码、转写和评分。
// 测试不请求电脑麦克风权限。
export async function testShadow(browser, url, coachCalls) {
  if (!installed() || !hasVoice() || !hasPhones()) return;
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(15000);
  const click = (selector) => p.locator(selector).first().click();
  const compare = "#shadowTarget button[data-compare-word]";
  await p.goto(url + "#vocab");
  await p.fill("#loginName", "local-shadow");
  await click("#loginForm button");
  await p.waitForSelector("#fReveal");
  const fakeMic = async (phrases) => {
    const context = new AudioContext();
    window.mic = { tracks: [], sample: "wrong" };
    const files = {};
    for (const [name, text] of Object.entries(phrases)) {
      const res = await fetch("/api/speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice: "am_fenrir" }),
      });
      files[name] = await context.decodeAudioData(await res.arrayBuffer());
    }
    navigator.mediaDevices.getUserMedia = async () => {
      if (window.mic.sample === "denied") throw new DOMException("denied", "NotAllowedError");
      await context.resume();
      const dest = context.createMediaStreamDestination();
      const source = context.createBufferSource();
      source.buffer = files[window.mic.sample];
      source.connect(dest);
      source.start(context.currentTime + 0.25);
      window.mic.tracks.push(...dest.stream.getTracks());
      return dest.stream;
    };
  };
  await p.evaluate(fakeMic, {
    wrong: "When did you get back?",
    right: "The federal government announced new funding for housing.",
  });
  const prior = coachCalls.length;
  await click("#fReveal");
  await click("#flash [data-shadow]");
  await p.waitForSelector("#shadowRecord.recording");
  if (process.env.MAPLE_SNAPSHOTS) await p.screenshot({ path: "/private/tmp/maple-shadow-record.png" });
  await p.waitForSelector("#shadowResult:not([hidden])");
  assert.match(await p.innerText(".shadow-verdict"), /再练词句/);
  assert.equal(await p.locator(compare).count(), 0, "读成无关句时不能给出错位的词音对比");
  assert.ok(await p.isVisible("[data-chunk]"));
  assert.equal(coachCalls.length, prior);
  await click("#shadowMine");
  await p.waitForFunction(() => document.querySelector("#shadowMine").textContent.includes("停止"));
  await click("#shadowMine");
  await click(".shadow-coach button");
  await p.waitForSelector(".shadow-coach b");
  assert.equal(coachCalls.length, prior + 1);
  const input = JSON.parse(coachCalls.at(-1).messages[0].content);
  assert.ok(input.heard.includes("back"));
  assert.equal(input.attempt, 1);
  assert.ok(input.sounds.score < 85);
  assert.equal(input.previousScore, null);
  if (process.env.MAPLE_SNAPSHOTS) await p.screenshot({ path: "/private/tmp/maple-shadow-retry.png" });
  // 保留真实的录音、音素和节奏，只模拟识别器把正确句子拼错、连写和截短。
  const imperfect = "the feteral government nos newfump";
  await p.route(
    "**/api/listen",
    async (route) => {
      const response = await route.fetch();
      const analysis = await response.json();
      assert.ok(analysis.phones?.length);
      await route.fulfill({ response, json: { ...analysis, text: imperfect } });
    },
    { times: 1 },
  );
  await p.evaluate(() => (window.mic.sample = "right"));
  await click("#shadowRecord");
  await p.waitForSelector("#shadowRecord.recording");
  await p.waitForSelector("#shadowResult:not([hidden])");
  if (process.env.MAPLE_SNAPSHOTS) await p.screenshot({ path: "/private/tmp/maple-shadow-grade.png" });
  assert.match(await p.innerText("#shadowResult"), /跟读通过/);
  assert.match(await p.innerText("#shadowResult"), /第 2 次/);
  assert.match(await p.innerText(".sound-feedback"), /音素匹配/);
  assert.match(await p.innerText(".shadow-evidence"), /federal/);
  assert.equal(await p.isVisible("[data-chunk]"), false);
  await checkPitch(p);
  await click(".shadow-transcript summary");
  assert.equal(await p.innerText(".shadow-transcript p"), imperfect);
  await click("#shadowFinish");
  assert.match(await p.innerText("#flash [data-shadow]"), /已通过/);
  await p.evaluate(() => (window.mic.sample = "denied"));
  await click("#flash [data-shadow]");
  await p.waitForFunction(() => document.querySelector("#shadowActivity").textContent.includes("麦克风权限"));
  await p.evaluate(() => (window.mic.sample = "right"));
  await click("#shadowRecord");
  await p.waitForSelector("#shadowRecord.recording");
  await p.keyboard.press("Escape");
  await p.waitForFunction(() => window.mic.tracks.every((t) => t.readyState === "ended"));
  assert.equal(await p.innerText("#shadowResult"), "");
  assert.equal(coachCalls.length, prior + 1);
  const record = await p.evaluate(() => JSON.parse(localStorage.getItem("maple-en-v1:u:local-shadow")));
  assert.equal(record.speakStats.n, 1);
  assert.ok(!JSON.stringify(record.shadow).includes("back"));
  await p.reload();
  await click("#fReveal");
  assert.match(await p.innerText("#flash [data-shadow]"), /已通过/);
  // 构造仅有一个辅音不同的真实合成录音，检查模型和词定位，不能只比对转写。
  await p.evaluate(() => {
    const key = "maple-en-v1:u:local-shadow";
    const state = JSON.parse(localStorage.getItem(key));
    state.custom.push({ w: "three ships", zh: "三艘船", ex: "I saw three ships.", tag: "mine" });
    state.cards["three ships"] = { due: 0, reps: 1, iv: 1, ef: 2.5 };
    localStorage.setItem(key, JSON.stringify(state));
  });
  await p.reload();
  await p.waitForSelector("#fReveal");
  await p.evaluate(fakeMic, { wrong: "I saw tree ships." });
  const originals = [];
  p.on("response", (res) => {
    const req = res.request();
    if (originals.length >= 2 || req.method() !== "POST" || !req.url().endsWith("/api/listen")) return;
    const bytes = req.postDataBuffer();
    const pcm = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2);
    originals.push(res.json().then(({ phones }) => ({ pcm, phones })));
  });
  await click("#fReveal");
  await click("#flash [data-shadow]");
  await p.waitForSelector("#shadowResult:not([hidden])");
  if (process.env.MAPLE_SNAPSHOTS) await p.screenshot({ path: "/private/tmp/maple-shadow-sound.png" });
  assert.match(await p.innerText(".sound-feedback"), /three[\s\S]*θ[\s\S]*\/t\//);
  assert.equal(await p.locator(compare).count(), 1);
  assert.equal(await p.innerText(compare), "three");
  assert.equal(await p.textContent("#shadowTarget"), "I saw three ships.");
  const [red, green, blue] = await p
    .locator(compare)
    .evaluate((el) => getComputedStyle(el).color.match(/\d+/g).map(Number));
  assert.ok(red > green && red > blue);
  await checkPair(p, compare, originals);
  await click(compare);
  await p.waitForFunction(() => window.pair.started);
  await click("#shadowRecord");
  await p.waitForSelector("#shadowRecord.recording");
  assert.ok(await p.evaluate(() => window.pair.audio.paused));
  assert.equal(await p.locator(compare).count(), 0, "重录时立即移除上轮对比");
  await p.waitForSelector("#shadowResult:not([hidden])");
  await click(compare);
  await p.waitForFunction(() => window.pair.started);
  assert.equal(await p.innerText("#shadowFinish"), "关闭");
  await click("#shadowFinish");
  assert.ok(await p.evaluate(() => window.pair.audio.paused));
  assert.equal(await p.locator(compare).count(), 0);
  assert.equal(await p.isVisible("#shadow"), false);
  await p.evaluate(fakeMic, { missing: "I see two cat.", cats: "I see two cats." });
  await checkExercises(p, "local-shadow", async (selector, sample) => {
    await p.evaluate((key) => (window.mic.sample = key), sample);
    await click(selector);
    await p.waitForSelector("#shadowRecord.recording");
    await p.waitForSelector("#shadowResult:not([hidden])");
  });
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS local synthetic mic, real transcription, feedback, optional mock review, retry, pass, cleanup and history",
  );
}
