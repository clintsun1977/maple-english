// npm run build:pages 后执行，可追加正式网址。只替换麦克风输入，实际录制、解码和运行两个模型。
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
const right = "The federal government announced new funding for housing.";
const wrong = "Can I get a refund if I keep the receipt?";
const errors = [];
const downloads = [];

// 音轨只连接到 MediaStream，不连接到扬声器。无论浏览器有无麦克风权限都不使用真实设备。
function fakeMic() {
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    this.muted = true;
    return play.call(this);
  };
  const mic = (window.mic = { tracks: [], buffers: {}, sample: "wrong", calls: 0 });
  let context;
  const getUserMedia = async () => {
    mic.calls++;
    if (mic.sample === "denied") throw new DOMException("denied", "NotAllowedError");
    context ??= new AudioContext();
    await context.resume();
    const output = context.createMediaStreamDestination();
    const source = context.createBufferSource();
    source.buffer = mic.buffers[mic.sample];
    source.connect(output);
    source.start(context.currentTime + 0.3);
    mic.tracks.push(...output.stream.getAudioTracks());
    return output.stream;
  };
  Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia } });
}

async function loadClips(phrases) {
  const files = await (await fetch("./web-voice/clips.json")).json();
  const decoder = new OfflineAudioContext(1, 1, 24000);
  for (const [name, text] of Object.entries(phrases)) {
    const res = await fetch("./web-voice/clips/" + files[text]);
    if (!res.ok) throw new Error("无法读取测试音轨 " + name);
    window.mic.buffers[name] = await decoder.decodeAudioData(await res.arrayBuffer());
  }
}

let browser, page;
try {
  browser =
    process.env.MAPLE_WEBKIT === "1"
      ? await webkit.launch()
      : await chromium.launch({ channel: "chrome", chromiumSandbox: true });
  page = await browser.newPage({ ...devices["iPad Pro 11"] });
  page.setDefaultTimeout(30000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.context().on("request", (req) => {
    const url = req.url();
    if (/^(blob|data):/.test(url)) return;
    if (!url.startsWith(base) || url.includes("/api/") || req.method() !== "GET" || new URL(url).search) {
      errors.push("意外请求 " + req.method() + " " + url.slice(0, 150));
    }
    if (/\/web-voice\/shadow\/[a-f0-9]{64}\.bin$/.test(url)) downloads.push(url);
  });
  await page.addInitScript(fakeMic);
  const tap = (selector) => page.locator(selector).tap();
  const start = "#flash [data-shadow]";
  const attempt = async (selector, sample) => {
    await page.evaluate((s) => (window.mic.sample = s), sample);
    const began = Date.now();
    await tap(selector);
    await page.waitForSelector("#shadowRecord.recording");
    await page.waitForFunction(
      () => {
        const record = document.querySelector("#shadowRecord");
        return !record.disabled && !record.classList.contains("recording");
      },
      null,
      { timeout: 240000 },
    );
    assert.ok(await page.isVisible("#shadowResult"), await page.innerText("#shadowActivity"));
    const feedback = await page.innerText("#shadowResult");
    assert.match(feedback, /词句匹配 \d+%/);
    assert.match(feedback, /音素匹配 \d+%/);
    assert.match(feedback, /时长[\s\S]*秒[\s\S]*长停顿/);
    assert.ok(!(await page.isVisible(".shadow-coach")));
    assert.ok(await page.evaluate(() => window.mic.tracks.every((t) => t.readyState === "ended")));
    console.log(
      sample,
      Date.now() - began,
      "ms",
      await page.innerText(".shadow-verdict"),
      downloads.length,
      "个分片",
    );
    return feedback;
  };

  await page.goto(base + "#vocab");
  await page.fill("#loginName", "web-shadow");
  await tap("#loginForm button");
  await tap("#fReveal");
  assert.equal(await page.innerText("#flash .word"), "federal");
  await page.evaluate(loadClips, { wrong, right });
  assert.equal(await page.evaluate(() => window.mic.calls), 0);
  assert.equal(downloads.length, 0, "普通朗读不应下载跟读模型");
  assert.match(await attempt(start, "wrong"), /再练词句/);
  assert.ok(!(await page.isVisible("#shadowFinish")));
  assert.ok(await page.isVisible("[data-chunk]"));
  await tap("#shadowMine");
  await page.waitForFunction(() => document.querySelector("#shadowMine").textContent.includes("停止"));
  await tap("#shadowMine");
  const retry = await attempt("#shadowRecord", "right");
  assert.match(retry, /跟读通过/);
  assert.match(retry, /第 2 次/);
  assert.ok((await page.textContent(".shadow-transcript p")).trim());
  assert.equal(new Set(downloads).size, 28, "两套跟读模型的分片应完整");
  assert.equal(downloads.length, 28, "重试时不应重新下载模型");
  await tap("#shadowFinish");
  assert.match(await page.innerText(start), /已通过/);
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("maple-en-v1:u:web-shadow")));
  assert.equal(state.speakStats.n, 1);
  assert.equal(state.shadow["card:federal"].attempts, 2);
  assert.doesNotMatch(JSON.stringify(state.shadow), /refund|government|blob:|data:audio/i);

  await page.reload();
  await tap("#fReveal");
  assert.match(await page.innerText(start), /已通过/);
  await page.evaluate(loadClips, { right });
  assert.match(await attempt(start, "right"), /跟读通过/);
  assert.equal(downloads.length, 28, "重新打开后必须使用已保存的跟读模型");
  await tap("#shadowFinish");
  await page.evaluate(() => (window.mic.sample = "denied"));
  await tap(start);
  await page.waitForFunction(() =>
    document.querySelector("#shadowActivity").textContent.includes("麦克风权限"),
  );
  await page.evaluate(() => (window.mic.sample = "right"));
  await tap("#shadowRecord");
  await page.waitForSelector("#shadowRecord.recording");
  await tap("#shadowClose");
  await page.waitForFunction(
    () => window.mic.tracks.length === 2 && window.mic.tracks.every((t) => t.readyState === "ended"),
  );
  assert.equal(await page.textContent("#shadowResult"), "");
  assert.deepEqual(errors, []);
  console.log("PASS 网页跟读、词句与音素评分、重试、回听、进度、缓存、拒绝麦克风和退出清理", base);
} catch (error) {
  console.error(
    errors.slice(0, 5),
    downloads.length,
    await page
      ?.evaluate(() => ({
        status: document.querySelector("#shadowStatus")?.textContent,
        activity: document.querySelector("#shadowActivity")?.textContent,
        result: document.querySelector("#shadowResult")?.innerText,
        tracks: window.mic?.tracks.map((track) => track.readyState),
      }))
      .catch(() => null),
  );
  throw error;
} finally {
  await browser?.close();
  await server?.close();
}
