// 在 npm run setup:all 后运行。仅 Windows 单文件安装测试联网获取程序及依赖。
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { copyFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { encodePCM } from "../src/features/shadow/audio.js";

const root = resolve(import.meta.dirname, "..");
const windows = process.platform === "win32";
const testBootstrap = process.env.MAPLE_SMOKE_NO_NODE === "1";
const port = 18765;
const base = "http://localhost:" + port;
const children = new Set();
let launchDir = root;
let installDir = root;

const launchEnv = {
  ...process.env,
  MAPLE_PORT: String(port),
  MAPLE_SKIP_UPDATE: "1",
  BROWSER: "none",
  TTS_PROVIDER: "kokoro",
  ANTHROPIC_API_KEY: "",
};

if (testBootstrap) {
  assert.ok(windows, "自动安装 Node 的专项检查只在 Windows 上运行");
  launchDir = mkdtempSync(join(tmpdir(), "Maple test "));
  copyFileSync(join(root, "start.bat"), join(launchDir, "start.bat"));
  installDir = join(launchDir, "Maple-English", "app");
  // Windows 环境变量大小写不敏感。仅修改启动脚本子进程的环境，测试本身仍由 CI 的 Node 运行。
  for (const key of Object.keys(launchEnv)) {
    if (["PATH", "LOCALAPPDATA"].includes(key.toUpperCase())) delete launchEnv[key];
  }
  launchEnv.PATH = join(process.env.SystemRoot, "System32");
  launchEnv.LOCALAPPDATA = launchDir;
  launchEnv.MAPLE_MODEL_DIR = join(root, ".models");
  for (const binary of ["node.exe", "npm.cmd"]) {
    assert.ok(!existsSync(join(launchEnv.PATH, binary)), binary + " 仍在测试 PATH 中");
  }
}

function launch() {
  const [command, ...args] = windows
    ? [process.env.ComSpec || "cmd.exe", "/d", "/c", "start.bat"]
    : process.platform === "darwin"
      ? ["/bin/zsh", "start.command"]
      : ["/bin/bash", "start.sh"];
  const child = spawn(command, args, {
    cwd: launchDir,
    detached: !windows,
    windowsHide: true,
    stdio: ["ignore", "inherit", "inherit"],
    env: launchEnv,
  });
  children.add(child);
  child.once("exit", () => children.delete(child));
  return child;
}

// 不按端口或进程名清理。Windows 只结束本次启动的 cmd 子树，Unix 只结束独立进程组。
function cleanup() {
  for (const child of children) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null) continue;
    if (windows) {
      const taskkill = join(process.env.SystemRoot, "System32", "taskkill.exe");
      const result = spawnSync(taskkill, ["/PID", String(child.pid), "/T", "/F"], {
        windowsHide: true,
        stdio: "ignore",
        timeout: 5000,
      });
      if (result.status !== 0) {
        console.error("测试启动进程未能关闭", child.pid);
        process.exitCode = 1;
      } else children.delete(child);
    } else {
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch (error) {
        if (error.code !== "ESRCH") throw error;
      }
    }
  }
}

async function request(path, data, timeout = 45000) {
  const options = { redirect: "error", signal: AbortSignal.timeout(timeout) };
  if (data) {
    const pcm = data instanceof ArrayBuffer;
    options.method = "POST";
    options.headers = { Origin: base, "Content-Type": pcm ? "application/octet-stream" : "application/json" };
    options.body = pcm ? data : JSON.stringify(data);
  }
  const response = await fetch(base + path, options);
  assert.equal(response.status, 200, path + " HTTP " + response.status);
  return response;
}

async function waitReady(child) {
  await once(child, "spawn");
  while (children.has(child)) {
    const response = await request("/api/health", null, 2000).catch((error) => {
      if (error.cause?.code !== "ECONNREFUSED" && error.name !== "TimeoutError") throw error;
    });
    if (response) {
      const health = await response.json();
      assert.equal(health.app, "maple-english");
      assert.ok(!health.failed, "启动器报告安装失败");
      if (!health.starting) return;
    }
    await sleep(300);
  }
  throw new Error("启动脚本提前退出");
}

async function checkSite() {
  const html = await (await request("/")).text();
  assert.match(html, /<title>Maple English<\/title>/);
  assert.match(html, /id="speechSource"/);
  const assets = new Set(Array.from(html.matchAll(/(?:href|src)="\.?(\/assets\/[^"]+)"/g), (m) => m[1]));
  for (const ext of [".js", ".css"]) assert.ok([...assets].some((file) => file.endsWith(ext)));
  for (const file of assets) {
    const asset = await request(file);
    if (file.endsWith(".js")) assert.match(asset.headers.get("content-type"), /javascript/);
    if (file.endsWith(".css")) assert.match(asset.headers.get("content-type"), /text\/css/);
    assert.ok((await asset.arrayBuffer()).byteLength > 0);
  }
  const blocked = await fetch(base + "/.env.local", { redirect: "error" });
  assert.ok([403, 404].includes(blocked.status));
  await blocked.body?.cancel();
  console.log("PASS 正式版首页、静态资源及密钥文件访问限制");
}

// Kokoro 的单声道 24 kHz Float32 WAV，按 3:2 下采样到网页使用的 16 kHz PCM16LE。
function toRecording(wav) {
  assert.equal(wav.toString("ascii", 0, 4), "RIFF");
  assert.equal(wav.toString("ascii", 8, 16), "WAVEfmt ");
  assert.equal(wav.readUInt16LE(20), 3);
  assert.equal(wav.readUInt16LE(22), 1);
  assert.equal(wav.readUInt32LE(24), 24000);
  assert.equal(wav.readUInt16LE(34), 32);
  assert.equal(wav.toString("ascii", 36, 40), "data");
  assert.equal(wav.readUInt32LE(40), wav.length - 44);
  const samples = new Float32Array(Math.floor((wav.length - 44) / 6));
  for (let i = 0; i < samples.length; i++) {
    const offset = 44 + Math.floor(i * 1.5) * 4;
    const value = wav.readFloatLE(offset);
    samples[i] = i % 2 ? (value + wav.readFloatLE(offset + 4)) / 2 : value;
  }
  return encodePCM(samples);
}

async function checkModels() {
  const speech = await (await request("/api/speech")).json();
  assert.equal(speech.id, "kokoro");
  const listen = await (await request("/api/listen")).json();
  assert.ok(listen.enabled && listen.phonemes);
  const text = "When did you get back?";
  const audio = await request("/api/speech", { text, voice: "am_fenrir" });
  assert.match(audio.headers.get("content-type"), /audio\/wav/);
  const recording = toRecording(Buffer.from(await audio.arrayBuffer()));
  const heard = await (await request("/api/listen", recording)).json();
  assert.match(heard.text, /\bwhen\b.*\bback\b/i);
  assert.ok(heard.phones?.length >= 5);
  assert.ok(heard.phones.every((p) => p.phone && Number.isFinite(p.confidence) && Number.isFinite(p.time)));
  const plan = await (await request("/api/phonetics", { text, spoken: text, british: false })).json();
  assert.deepEqual(
    plan.map((p) => p.word),
    text.match(/\w+/g),
  );
  assert.ok(plan.every((p) => p.ipa));
  console.log("PASS Kokoro → 英文识别 → 音素及单词定位", heard.text, heard.phones.length);
}

process.once("exit", cleanup);
for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => process.exit(1));
const deadline = setTimeout(
  () => {
    console.error("桌面启动测试超时");
    process.exit(1);
  },
  testBootstrap ? 480000 : 150000,
);
try {
  // 端口已占用时直接失败，避免把已有服务当成本次启动的程序。
  const probe = createServer().listen(port, "localhost");
  await once(probe, "listening");
  probe.close();
  await once(probe, "close");
  const first = launch();
  await waitReady(first);
  if (testBootstrap) {
    for (const file of ["node.exe", "npm.cmd", "node_modules/npm/bin/npm-cli.js"]) {
      assert.ok(existsSync(join(installDir, ".runtime", file)), "本地运行环境缺少 " + file);
    }
    assert.ok(!existsSync(join(installDir, ".runtime", "installing.txt")));
    for (const file of ["scripts/launch.js", "dist/index.html", "node_modules/.maple-build.json"]) {
      assert.ok(existsSync(join(installDir, file)), "单文件安装缺少 " + file);
    }
    console.log("PASS Windows 单个 start.bat 自动安装程序、Node 和依赖");
  }
  await checkSite();
  const second = launch();
  const [code] = await once(second, "exit", { signal: AbortSignal.timeout(15000) });
  assert.equal(code, 0, "重复启动未正常退出");
  assert.ok(children.has(first));
  console.log("PASS 重复启动退出，原服务保持运行");
  await checkModels();
} finally {
  cleanup();
  if (testBootstrap) rmSync(launchDir, { recursive: true, force: true, maxRetries: 6 });
  // 保留最后期限直到子进程实际退出，清理卡住时也能让 CI 按时结束。
  deadline.unref();
}
