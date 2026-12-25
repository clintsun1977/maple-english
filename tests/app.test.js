import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { Server } from "node:http";
import { resolve } from "node:path";
import test from "node:test";
import { createAppServer } from "../server/app.js";
import { installed } from "../server/model-files.js";
import { createServices } from "../server/services.js";

const env = { TTS_PROVIDER: "browser" };
const root = resolve(import.meta.dirname, "..");

// 直接调用 HTTP 处理器，允许在尚未构建、未安装模型或无法监听端口时运行。
async function request(server, path, { method = "GET", address = "127.0.0.1", headers = {} } = {}) {
  const req = {
    method,
    url: path,
    socket: { remoteAddress: address },
    headers: { host: "localhost:8765", ...headers },
  };
  const res = {
    headers: {},
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value;
    },
    writeHead(status, entries = {}) {
      this.status = status;
      for (const [name, value] of Object.entries(entries)) this.setHeader(name, value);
    },
    end(bytes) {
      this.body = bytes?.toString() ?? "";
    },
  };
  const handler = server instanceof Server ? server.listeners("request")[0] : server;
  await handler(req, res, () => (res.next = true));
  assert.equal(res.headers["access-control-allow-origin"], undefined);
  return res;
}

test("本机服务不自行监听，与 Vite 共用健康检查、语音、识别、音素和讲解接口", async () => {
  const app = createAppServer(env);
  assert.ok(app instanceof Server);
  assert.equal(app.listening, false);
  const middleware = createServices(env);
  for (const server of [app, middleware]) {
    const health = await request(server, "/api/health?probe=1");
    assert.equal(health.status, 200);
    assert.equal(health.headers["cache-control"], "no-store");
    assert.deepEqual(JSON.parse(health.body), { app: "maple-english" });
    const call = (url) =>
      request(server, url, { method: "POST", headers: { origin: "http://localhost:8765" } });
    assert.equal((await call("/api/health")).status, 405);
    assert.equal(JSON.parse((await request(server, "/api/speech")).body).id, installed() ? "kokoro" : null);
    assert.equal(typeof JSON.parse((await request(server, "/api/listen")).body).enabled, "boolean");
    assert.equal((await call("/api/phonetics")).status, 415);
    assert.equal(JSON.parse((await request(server, "/api/coach")).body).enabled, false);
    assert.equal((await call("/api/coach/attempt")).status, 503);
  }
  assert.ok((await request(middleware, "/")).next);
  assert.equal((await request(app, "/api/nonexistent")).status, 404);
});

test("外部语音配置只返回公开信息，配置有误时不影响其他路由", async () => {
  const config = {
    TTS_PROVIDER: "azure",
    AZURE_SPEECH_REGION: "canadacentral",
    AZURE_SPEECH_KEY: "private-key",
    ANTHROPIC_API_KEY: "private-key",
  };
  const valid = createAppServer(config);
  const speech = await request(valid, "/api/speech");
  const coach = await request(valid, "/api/coach");
  assert.equal(JSON.parse(speech.body).id, "azure");
  assert.equal(JSON.parse(coach.body).enabled, true);
  assert.doesNotMatch(coach.body + speech.body, /private-key/);
  const invalid = createAppServer({ ...config, AZURE_SPEECH_KEY: "" });
  assert.equal(JSON.parse((await request(invalid, "/api/speech")).body).id, null);
  assert.equal((await request(invalid, "/api/health")).status, 200);
});

test("静态资源与健康检查限制回环访问及同源地址", async () => {
  const server = createAppServer(env);
  for (const path of ["/", "/assets/index-abc.js", "/api/health", "/api/coach"]) {
    for (const config of [
      { address: "192.168.1.20" },
      { headers: { host: "localhost.example:8765" } },
      { headers: { origin: "http://localhost:8766" } },
    ])
      assert.equal((await request(server, path, config)).status, 403);
  }
  assert.equal((await request(createServices(env), "/api/health", { address: "192.168.1.20" })).status, 403);
  assert.equal(
    (await request(server, "/api/health", { address: "::1", headers: { host: "[::1]:8765" } })).status,
    200,
  );
  assert.equal((await request(server, "/api/listen", { method: "POST" })).status, 403);
});

test("正式版只读构建产物并提供正确 MIME、长度和 HEAD", async (t) => {
  const app = createAppServer(env);
  t.mock.method(fs, "realpath", async (file) => file);
  t.mock.method(fs, "readFile", async (file) => Buffer.from(file));
  for (const [path, file, mime] of [
    ["/", "index.html", "text/html"],
    ["/index.html?cache=1", "index.html", "text/html"],
    ["/assets/index-hH3_4.js", "assets/index-hH3_4.js", "text/javascript"],
    ["/assets/theme-1.css", "assets/theme-1.css", "text/css"],
    ["/assets/cat-B4oUWZ-1.jpg", "assets/cat-B4oUWZ-1.jpg", "image/jpeg"],
    ["/favicon.ico", "favicon.ico", "image/x-icon"],
  ]) {
    const response = await request(app, path);
    assert.equal(response.status, 200);
    assert.equal(response.body, resolve(root, "dist", file));
    assert.equal(response.headers["content-type"].split(";")[0], mime);
    assert.equal(response.headers["content-length"], Buffer.byteLength(response.body));
    assert.equal(response.headers["x-content-type-options"], "nosniff");
  }
  const head = await request(app, "/", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.body, "");
  assert.ok(head.headers["content-length"] > 0);
  const post = await request(app, "/", { method: "POST", headers: { origin: "http://localhost:8765" } });
  assert.equal(post.status, 405);
});

test("安装目录有长短路径两种写法时能打开首页和资源，仍拒绝指向其他位置的链接", async (t) => {
  const app = createAppServer(env);
  const long = resolve(root, "../Maple English 长路径");
  t.mock.method(fs, "realpath", async (file) => file.replace(root, long));
  const read = t.mock.method(fs, "readFile", async (file) => Buffer.from(file));
  for (const name of ["index.html", "assets/card-1.js"]) {
    const page = await request(app, "/" + name);
    assert.equal(page.status, 200);
    assert.equal(page.body, resolve(long, "dist", name));
  }
  fs.realpath.mock.mockImplementation(async (file) => (file === root ? long : resolve(long, ".env.local")));
  assert.equal((await request(app, "/")).status, 404);
  assert.equal(read.mock.callCount(), 2);
});

test("拒绝私有文件、路径穿越和符号链接，读取失败不回显路径", async (t) => {
  const app = createAppServer(env);
  const lookup = t.mock.method(fs, "realpath", async () => resolve(root, ".env.local"));
  const read = t.mock.method(fs, "readFile", async () => Buffer.from("secret"));
  for (const path of [
    "/.env.local",
    "/package.json",
    "/Maple-English.html",
    "/.models/model.onnx",
    "/src/main.js",
    "/server/services.js",
    "/assets/../server/app.js",
    "/assets/%2e%2e%2f.env",
    "/assets/main.js.map",
    "/assets/.hidden.js",
    "/assets/a%00.js",
    "/assets/a\\\\b.js",
    "//assets/a.js",
    "/assets/secrets.json",
    "/assets/index.html",
  ])
    assert.equal((await request(app, path)).status, 404);
  assert.equal(lookup.mock.callCount(), 0);
  const symlink = await request(app, "/assets/linked.js");
  assert.equal(symlink.status, 404);
  assert.equal(read.mock.callCount(), 0);
  lookup.mock.mockImplementation(async () => {
    throw new Error(root);
  });
  const missing = await request(app, "/");
  assert.equal(missing.status, 404);
  assert.equal(missing.body, "");
});
