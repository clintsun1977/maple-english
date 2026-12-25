import { createHash } from "node:crypto";
import { createWriteStream, existsSync, readFileSync, readdirSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { resolve, relative, join } from "node:path";
import { execFile } from "node:child_process";
import { pipeline } from "node:stream/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const project = "clintsun1977/maple-english";
const sha = /^[a-f0-9]{40}$/;
export const sources = [
  "package.json",
  "package-lock.json",
  "index.html",
  "style.css",
  "vite.config.js",
  "src",
  "styles",
  "server",
  "scripts",
  "img",
];

// 忽略检出时的换行差异，不把模型、密钥、学习记录或构建缓存写入版本标识。
export function fingerprint(root, entries = sources) {
  const hash = createHash("sha256");
  function add(file) {
    const path = resolve(root, file);
    const data = readFileSync(path);
    hash.update(file.replaceAll("\\", "/") + "\0");
    hash.update(
      /\.(js|css|html|json|py)$/.test(file) ? data.toString("utf8").replaceAll("\r\n", "\n") : data,
    );
    hash.update("\0");
  }
  for (const entry of entries) {
    if (entry.includes(".")) add(entry);
    else
      for (const name of readdirSync(resolve(root, entry), { recursive: true, withFileTypes: true })
        .filter((e) => e.isFile() && !e.name.startsWith(".") && !e.name.endsWith(".pyc"))
        .map((e) => relative(root, join(e.parentPath, e.name)).replaceAll("\\", "/"))
        .sort())
        add(name);
  }
  return hash.digest("hex");
}

async function readState(folder) {
  try {
    return JSON.parse(await readFile(join(folder, "current.json"), "utf8"));
  } catch {
    return {};
  }
}

export async function mainRevision() {
  const res = await fetch("https://api.github.com/repos/" + project + "/commits/main", {
    headers: { "User-Agent": "Maple-English-Updater", Accept: "application/vnd.github.sha" },
    redirect: "error",
    signal: AbortSignal.timeout(6500),
  });
  const id = res.ok && (await res.text()).trim();
  if (!sha.test(id)) throw new Error("无法查询 GitHub 上的最新版本");
  return id;
}

async function download(folder, id) {
  const temp = await mkdtemp(join(folder, "prepare-"));
  try {
    const archive = join(temp, "app.tar.gz");
    const res = await fetch("https://codeload.github.com/" + project + "/tar.gz/" + id, {
      redirect: "error",
      signal: AbortSignal.timeout(90000),
    });
    if (!res.ok) throw new Error("无法下载更新");
    await pipeline(res.body, createWriteStream(archive, { flags: "wx" }));
    const tar = process.platform === "win32" ? join(process.env.SystemRoot, "System32", "tar.exe") : "tar";
    const prefix = "maple-english-" + id + "/";
    await run(tar, ["-xzf", archive, "-C", temp, ...sources.map((file) => prefix + file)], {
      timeout: 40000,
    });
    const dir = join(temp, prefix);
    const pkg = JSON.parse(await readFile(join(dir, "package.json"), "utf8"));
    if (pkg.name !== "maple-english" || !existsSync(join(dir, "scripts/setup-all.js")))
      throw new Error("更新包不完整");
    const path = join(folder, id);
    const code = fingerprint(dir);
    if (existsSync(path)) {
      try {
        if (fingerprint(path) === code) return path;
      } catch {
        /* 缓存缺少文件，保留损坏目录供排查 */
      }
      await rename(path, path + ".broken-" + Date.now());
    }
    await rename(dir, path);
    return path;
  } finally {
    await rm(temp, { force: true, recursive: true });
  }
}

// 只在新版安装、构建、模型检查全部成功之后切换版本。旧版及原项目文件保留。
export async function chooseVersion(root, prepare, report, latest = mainRevision, fetchVersion = download) {
  const folder = join(root, ".updates");
  const original = fingerprint(root);
  const state = await readState(folder);
  let current = root;
  if (state.original === original && sha.test(state.revision) && state.cached) {
    const dir = join(folder, state.revision);
    try {
      if (fingerprint(dir) === state.code) current = dir;
    } catch {
      /* 本地更新不完整，回到随包版本 */
    }
  }
  let revision;
  if (process.env.MAPLE_SKIP_UPDATE !== "1") {
    report("正在检查最新版");
    try {
      revision = await latest();
    } catch {
      console.log("暂时无法检查更新，继续检查本机版本。");
    }
  }
  const known =
    state.original === original && state.revision === revision && (!state.cached || current !== root);
  if (revision && sha.test(revision) && !known) {
    let candidate;
    try {
      await mkdir(folder, { recursive: true });
      report("正在核对 GitHub main 上的程序文件");
      const dir = await fetchVersion(folder, revision);
      const code = fingerprint(dir);
      const cached = code !== original;
      candidate = cached ? dir : root;
      const prepared = await prepare(candidate);
      const tmp = join(folder, "current-" + process.pid + ".tmp");
      try {
        await writeFile(tmp, JSON.stringify({ revision, original, code, cached }));
        await rename(tmp, join(folder, "current.json"));
      } catch {
        console.warn("无法保存版本记录，下次启动将重新检查。");
      }
      return prepared;
    } catch (err) {
      if (candidate === current && current === root) throw err;
      console.warn("更新未完成，使用本机版本。", err.message);
    }
  }
  if (current !== root) {
    try {
      return await prepare(current);
    } catch (err) {
      console.warn("本机更新版本无法使用，尝试随包版本。", err.message);
    }
  }
  return prepare(root);
}
