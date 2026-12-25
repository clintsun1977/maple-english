import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const launcher = readFileSync("start.bat", "utf8");

test("Windows 启动脚本优先本地 Node，下载前选择架构，解压前核对 SHA-256", () => {
  const labels = new Set(Array.from(launcher.matchAll(/^:(\w+)/gm), (m) => m[1]));
  for (const [, label] of launcher.matchAll(/\bgoto :(\w+)/gi)) assert.ok(labels.has(label), label);
  assert.match(launcher, /set "PATH=%CD%\\\.runtime;%PATH%"/i);
  assert.ok(launcher.indexOf(".runtime\\node.exe") < launcher.indexOf("%%~$PATH:N"));
  for (const arch of ["x64", "arm64"]) {
    const section = launcher.split("\n:" + arch)[1].split("\n:")[0];
    assert.match(section, /set "MAPLE_SHA=[a-f0-9]{64}"/);
  }
  const download = launcher.indexOf('curl.exe" -q', launcher.indexOf("\n:download"));
  const verify = launcher.indexOf('certutil.exe" -hashfile');
  const unpack = launcher.indexOf('tar.exe" -xf', download);
  assert.ok(download > 0 && download < verify && verify < unpack);
  assert.match(launcher.slice(verify, unpack), /if errorlevel 1 goto :checksumError/);
  assert.match(launcher, /"%MAPLE_NODE%" "scripts\\launch\.js"/);
  assert.doesNotMatch(launcher, /-ExecutionPolicy|Set-ExecutionPolicy|\.html/i);
});

test(
  "Windows 双击启动可从含中文、空格和感叹号的路径使用随包 Node，无需 npm",
  {
    skip: process.platform !== "win32" && "需要 Windows cmd.exe",
  },
  (t) => {
    const root = mkdtempSync(join(tmpdir(), "枫叶 英语 ! "));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const runtime = join(root, ".runtime");
    mkdirSync(runtime);
    mkdirSync(join(root, "scripts"));
    mkdirSync(join(root, "server"));
    writeFileSync(join(root, "server/app.js"), "");
    writeFileSync(join(root, "package.json"), "{}");
    copyFileSync(process.execPath, join(runtime, "node.exe"));
    copyFileSync("start.bat", join(root, "start.bat"));
    writeFileSync(
      join(root, "scripts", "launch.js"),
      'require("node:fs").writeFileSync("result.json", JSON.stringify([process.execPath, process.env.PATH.split(";")[0]]));',
    );
    const result = spawnSync(process.env.ComSpec, ["/d", "/c", "start.bat"], {
      cwd: root,
      env: {
        ...process.env,
        PATH: join(process.env.SystemRoot, "System32"),
        PROCESSOR_ARCHITEW6432: "NO_DOWNLOAD",
      },
      timeout: 15000,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.deepEqual(JSON.parse(readFileSync(join(root, "result.json"), "utf8")), [
      join(runtime, "node.exe"),
      runtime,
    ]);
  },
);
