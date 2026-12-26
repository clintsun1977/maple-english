import assert from "node:assert/strict";
import { installed } from "../server/asr-files.js";
import { installed as hasPhones } from "../server/phones-files.js";
import { installed as hasVoice } from "../server/model-files.js";

// 只给浏览器注入本机合成的音轨，验证真实的 MediaRecorder、解码、转写和评分。
// 测试不请求电脑麦克风权限。
export async function testShadow(browser, url, coachCalls) {
  if (!installed() || !hasVoice() || !hasPhones()) return;
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(15000);
  const click = (selector) => p.locator(selector).first().click();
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
  await click("#fReveal");
  await click("#flash [data-shadow]");
  await p.waitForSelector("#shadowResult:not([hidden])");
  if (process.env.MAPLE_SNAPSHOTS) await p.screenshot({ path: "/private/tmp/maple-shadow-sound.png" });
  assert.match(await p.innerText(".sound-feedback"), /three[\s\S]*θ[\s\S]*\/t\//);
  assert.equal(await p.innerText("#shadowFinish"), "关闭");
  await click("#shadowFinish");
  assert.equal(await p.isVisible("#shadow"), false);
  assert.deepEqual(errors, []);
  await p.close();
  console.log(
    "PASS local synthetic mic, real transcription, feedback, optional mock review, retry, pass, cleanup and history",
  );
}
