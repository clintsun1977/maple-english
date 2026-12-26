import { existsSync, readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { spawn } from "node:child_process";
import { fingerprint } from "./update.js";

const readJSON = (path) => JSON.parse(readFileSync(path, "utf8"));

function child(dir, command, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(command, args, { cwd: dir, stdio: "inherit", windowsHide: true });
    p.once("error", reject);
    p.once("close", (code) =>
      code === 0 ? resolve() : reject(new Error("安装检查未通过，请查看窗口中的提示。")),
    );
  });
}

export function dependenciesReady(dir, dev = false) {
  try {
    const manifest = readJSON(join(dir, "package.json"));
    const lock = readJSON(join(dir, "package-lock.json")).packages;
    const deps = { ...manifest.dependencies, ...(dev ? manifest.devDependencies : {}) };
    const locked = { ...lock[""].dependencies, ...(dev ? lock[""].devDependencies : {}) };
    if (deps.pronunciada && !existsSync(join(dir, "node_modules/pronunciada/pronunciada-module.wasm")))
      return false;
    // 从另一台机器拷来的 node_modules 可能版本正确，但没有当前系统的原生模块。
    if (deps["onnxruntime-node"]) {
      const modules = join(dir, "node_modules");
      const platform = process.platform;
      const arch = process.arch;
      const binding = join(modules, "onnxruntime-node/bin/napi-v3", platform, arch);
      if (!existsSync(join(binding, "onnxruntime_binding.node"))) return false;
      if (platform === "win32" && !existsSync(join(binding, "onnxruntime.dll"))) return false;
      const sharp = join(modules, "@img", "sharp-" + platform + "-" + arch, "package.json");
      if (
        !existsSync(sharp) &&
        !(
          platform === "linux" && existsSync(join(modules, "@img", "sharp-linuxmusl-" + arch, "package.json"))
        )
      )
        return false;
    }
    return Object.keys(deps).every((name) => {
      const path = "node_modules/" + name;
      return (
        deps[name] === locked[name] &&
        lock[path].version === readJSON(join(dir, path, "package.json")).version
      );
    });
  } catch {
    return false;
  }
}

export function buildInfo(dir) {
  return {
    source: fingerprint(dir),
    build: fingerprint(dir, ["dist"]),
    lock: fingerprint(dir, ["package-lock.json"]),
  };
}

export async function prepareApp(dir, report) {
  const stamp = join(dir, "node_modules/.maple-build.json");
  let info, previous;
  try {
    previous = readJSON(stamp);
    info = buildInfo(dir);
  } catch {
    /* 初次安装 */
  }
  const rebuild =
    !info || previous.source !== info.source || previous.build !== info.build || previous.lock !== info.lock;
  report("正在检查运行环境和组件");
  const install =
    !dependenciesReady(dir, rebuild) ||
    (previous && previous.lock !== fingerprint(dir, ["package-lock.json"]));
  if (install) {
    report("正在安装程序组件，首次使用需要联网");
    const args = ["ci", "--include=dev", "--no-audit", "--no-fund", "--ignore-scripts"];
    if (process.platform === "win32")
      await child(dir, process.env.ComSpec || "cmd.exe", ["/d", "/c", "npm.cmd", ...args]);
    else await child(dir, "npm", args);
  }
  if (rebuild) {
    report("正在准备学习界面");
    await child(dir, process.execPath, ["node_modules/vite/bin/vite.js", "build"]);
  }
  if (!existsSync(join(dir, "dist/index.html"))) throw new Error("学习界面构建失败，请检查磁盘空间。");
  if (rebuild || install) await writeFile(stamp, JSON.stringify(buildInfo(dir)));
  report("正在检查朗读、听写、音素和逐词评分模型，首次下载约 609 MB");
  await child(dir, process.execPath, ["scripts/setup-all.js"]);
  report("正在验证本机语音引擎");
  try {
    await child(dir, process.execPath, [
      "--input-type=module",
      "-e",
      'await import("onnxruntime-node");await import("kokoro-js");await import("phonemizer")',
    ]);
  } catch {
    throw new Error(
      process.platform === "win32"
        ? "语音引擎无法加载。请检查解压是否完整，并安装 Microsoft Visual C++ 运行库后重试。"
        : "语音引擎无法加载。请检查系统版本和安装文件。",
    );
  }
  return dir;
}
