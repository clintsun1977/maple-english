import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseEnv } from "node:util";
import { chooseVersion } from "./update.js";
import { prepareApp } from "./install.js";
import { isLocalRequest, json } from "../server/http.js";

const root = resolve(import.meta.dirname, "..");
process.chdir(root);
process.env.MAPLE_MODEL_DIR = resolve(process.env.MAPLE_MODEL_DIR || join(root, ".models"));
const port = Number(process.env.MAPLE_PORT || 8765);
const url = "http://localhost:" + port + "/";
let status = "正在启动",
  app,
  failed = false;
function report(message) {
  console.log(message);
  status = message;
}

function openBrowser() {
  console.log("Maple English  " + url);
  if (process.env.BROWSER === "none") return;
  const executable =
    process.platform === "win32"
      ? join(process.env.SystemRoot, "explorer.exe")
      : process.platform === "darwin"
        ? "open"
        : "xdg-open";
  const child = spawn(executable, [url], { detached: true, stdio: "ignore", windowsHide: true });
  child.on("error", () => console.log("请在浏览器中打开 " + url));
  child.unref();
}

async function existing() {
  try {
    const response = await fetch(url + "api/health", {
      redirect: "error",
      signal: AbortSignal.timeout(1800),
    });
    return (await response.json()).app === "maple-english";
  } catch {
    return false;
  }
}

// 等待首次安装时在同一个本机地址显示进度，浏览器刷新后直接进入学习页面。
const server = createServer((req, res) => {
  if (app) return app.emit("request", req, res);
  if (!isLocalRequest(req)) return json(res, 403, { error: "仅限本机访问" });
  if (req.url === "/api/health") return json(res, 200, { app: "maple-english", starting: true, failed });
  if (req.url !== "/" || req.method !== "GET") {
    res.writeHead(404);
    return res.end();
  }
  const message = status.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  res.end(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  ${failed ? "" : '<meta http-equiv="refresh" content="2">'}<title>Maple English</title>
  <body style="background:#f6f4ef;color:#252932;text-align:center;font:18px/1.7 system-ui;padding:16vh 5vw">
  <h1>🍁 Maple English</h1><p>${message}</p>${failed ? "<p>请关闭启动窗口，检查网络后再次双击启动。</p>" : '<progress style="width:min(330px,80vw)"></progress><p>请保留启动窗口，完成后自动进入。</p>'}</body></html>`);
});

server.on("error", async (err) => {
  if (err.code === "EADDRINUSE" && (await existing())) return openBrowser();
  console.error("启动失败。请检查本机 8765 端口是否已被其他程序占用。", err.code);
  process.exitCode = 1;
});

server.listen(port, "localhost", async () => {
  openBrowser();
  try {
    const selected = await chooseVersion(root, (dir) => prepareApp(dir, report), report);
    const envPath = join(root, ".env.local");
    const env = { ...(existsSync(envPath) ? parseEnv(readFileSync(envPath, "utf8")) : {}), ...process.env };
    const { createAppServer } = await import(pathToFileURL(join(selected, "server/app.js")));
    app = createAppServer(env);
    console.log("完整版已就绪。使用时请保留此窗口，退出时关闭窗口或按 Ctrl+C。");
  } catch (error) {
    failed = true;
    report(error.message);
    console.error("请检查网络或磁盘空间，关闭启动窗口后重新启动。");
    server.closeIdleConnections();
    setTimeout(() => server.close(), 4500);
    process.exitCode = 1;
  }
});
