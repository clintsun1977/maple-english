import fs from "node:fs/promises";
import { createServer } from "node:http";
import { extname, relative, resolve } from "node:path";
import { isLocalRequest } from "./http.js";
import { createServices } from "./services.js";

const root = resolve(import.meta.dirname, "..");
const types = new Map([
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".woff2", "font/woff2"],
]);

function publicFile(path) {
  if (path === "/" || path === "/index.html") {
    return {
      file: resolve(root, "dist/index.html"),
      type: "text/html; charset=utf-8",
    };
  }
  // 只接受构建产物的平面文件名，不解码或规范化用户提供的路径。
  const asset = /^\/assets\/[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(path);
  if (!asset && path !== "/favicon.ico" && path !== "/apple-touch-icon.png") return;
  const type = types.get(extname(path));
  if (type) return { file: resolve(root, "dist", path.slice(1)), type };
}

async function servePage(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end();
  }
  const target = publicFile(req.url.split("?")[0]);
  if (target) {
    try {
      // 同时拒绝文件本身及上级目录的符号链接，避免指向项目私有文件。
      // relative 遵循当前平台规则，兼容 Windows 的盘符和文件名大小写。
      if (relative(target.file, await fs.realpath(target.file)) === "") {
        const bytes = await fs.readFile(target.file);
        res.writeHead(200, {
          "Content-Type": target.type,
          "Content-Length": bytes.length,
          "Cache-Control": "no-cache",
        });
        return res.end(req.method === "HEAD" ? undefined : bytes);
      }
    } catch {
      // 路径不存在或无法读取时不向客户端暴露本机路径。
    }
  }
  res.writeHead(404);
  res.end();
}

export function createAppServer(env = process.env) {
  const services = createServices(env);
  return createServer((req, res) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    // HEAD 和 GET 都是只读请求，API 仍按真实请求方法校验 Origin。
    const check = req.method === "HEAD" ? { method: "GET", socket: req.socket, headers: req.headers } : req;
    if (!isLocalRequest(check)) {
      res.writeHead(403);
      return res.end();
    }
    return services(req, res, () => servePage(req, res));
  });
}
