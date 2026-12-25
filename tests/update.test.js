import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { dependenciesReady } from "../scripts/install.js";
import { chooseVersion, fingerprint, sources } from "../scripts/update.js";

function put(root, name, data) {
  const path = join(root, name);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}

function project(root, code) {
  for (const entry of sources) {
    if (entry.includes(".")) put(root, entry, "{}");
    else mkdirSync(join(root, entry), { recursive: true });
  }
  put(root, "src/example.js", code);
  return root;
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "maple-update-"));
  const skip = process.env.MAPLE_SKIP_UPDATE;
  delete process.env.MAPLE_SKIP_UPDATE;
  t.after(() => {
    if (skip === undefined) delete process.env.MAPLE_SKIP_UPDATE;
    else process.env.MAPLE_SKIP_UPDATE = skip;
    rmSync(root, { recursive: true, force: true });
  });
  t.mock.method(console, "log", () => {});
  t.mock.method(console, "warn", () => {});
  const state = () => JSON.parse(readFileSync(join(root, ".updates/current.json"), "utf8"));
  const fetchVersion = t.mock.fn(async (folder, id) => project(join(folder, id), id));
  const start = (id, prepare = (dir) => dir) =>
    chooseVersion(
      root,
      prepare,
      () => {},
      async () => {
        if (!id) throw new Error("offline");
        return id;
      },
      fetchVersion,
    );
  project(root, "original");
  return { root, start, state, fetchVersion };
}

test("版本标识忽略换行差异、密钥、模型与构建目录，但会检测源码和二进制资源变化", (t) => {
  const { root } = fixture(t);
  put(root, "src/example.js", "one\ntwo");
  const before = fingerprint(root);
  put(root, "src/example.js", "one\r\ntwo");
  for (const file of [".env.local", ".models/model", "node_modules/test/index.js", "dist/index.html"])
    put(root, file, "private");
  assert.equal(fingerprint(root), before);
  put(root, "src/example.js", "three");
  assert.notEqual(fingerprint(root), before);
  put(root, "img/icon.jpg", Buffer.from([13, 10]));
  const binary = fingerprint(root);
  put(root, "img/icon.jpg", Buffer.from([10]));
  assert.notEqual(fingerprint(root), binary);
});

test("新安装在离线时仍能准备随包版本，在线安装后复用缓存，损坏时回退", async (t) => {
  const { root, start, state, fetchVersion } = fixture(t);
  assert.equal(await start(), root);
  const id = "a".repeat(40);
  const version = await start(id);
  assert.equal(version, join(root, ".updates", id));
  assert.equal(state().revision, id);
  assert.equal(await start(id), version);
  assert.equal(await start(), version);
  assert.equal(fetchVersion.mock.callCount(), 1);
  put(version, "src/example.js", "incomplete");
  assert.equal(await start(), root);
});

test("远端源码与随包一致时直接使用随包环境，不反复下载或重装", async (t) => {
  const { root, start, fetchVersion } = fixture(t);
  fetchVersion.mock.mockImplementationOnce((folder, id) => project(join(folder, id), "original"));
  const id = "c".repeat(40);
  assert.equal(await start(id), root);
  assert.equal(await start(id), root);
  assert.equal(fetchVersion.mock.callCount(), 1);
});

test("已缓存的版本无法离线加载时，仍能打开随包版本", async (t) => {
  const { root, start } = fixture(t);
  const cached = await start("d".repeat(40));
  const attempts = [];
  const result = await start(null, (dir) => {
    attempts.push(dir);
    if (dir === cached) throw new Error("missing platform module");
    return dir;
  });
  assert.deepEqual(attempts, [cached, root]);
  assert.equal(result, root);
});

test("远端与随包一致时安装失败不会重复同一轮下载", async (t) => {
  const { start, fetchVersion } = fixture(t);
  fetchVersion.mock.mockImplementationOnce((folder, id) => project(join(folder, id), "original"));
  const install = t.mock.fn(() => {
    throw new Error("disk full");
  });
  await assert.rejects(start("d".repeat(40), install), /disk full/);
  assert.equal(install.mock.callCount(), 1);
});

test("准备新版失败时不切换，成功后才启用，下次离线可用且原项目保持不变", async (t) => {
  const { root, start, state } = fixture(t);
  put(root, ".env.local", "local");
  const original = fingerprint(root);
  const previous = await start("a".repeat(40));
  const saved = state();
  const latest = "b".repeat(40);
  const next = join(root, ".updates", latest);
  const tried = [];
  const fallback = await start(latest, async (dir) => {
    tried.push(dir);
    if (dir === next) throw new Error("install failed");
    return dir;
  });
  assert.deepEqual(tried, [next, previous]);
  assert.equal(fallback, previous);
  assert.deepEqual(state(), saved);
  assert.equal(await start(), previous);
  assert.equal(await start(latest), next);
  assert.equal(await start(), next);
  assert.equal(fingerprint(previous), saved.code);
  assert.equal(fingerprint(root), original);
  assert.equal(readFileSync(join(root, ".env.local"), "utf8"), "local");
});

test("离线包只要求运行依赖，重建时另查开发依赖，缺失或版本不符需重新安装", (t) => {
  const { root } = fixture(t);
  const manifest = { dependencies: { "@maple/voice": "1.0.0" }, devDependencies: { vite: "2.0.0" } };
  const packages = {
    "": manifest,
    "node_modules/@maple/voice": { version: "1.0.0" },
    "node_modules/vite": { version: "2.0.0" },
  };
  put(root, "package.json", JSON.stringify(manifest));
  put(root, "package-lock.json", JSON.stringify({ packages }));
  assert.equal(dependenciesReady(root), false);
  put(root, "node_modules/@maple/voice/package.json", '{"version":"1.0.0"}');
  assert.equal(dependenciesReady(root), true);
  assert.equal(dependenciesReady(root, true), false);
  put(root, "node_modules/vite/package.json", '{"version":"2.0.0"}');
  assert.equal(dependenciesReady(root, true), true);
  put(root, "node_modules/@maple/voice/package.json", '{"version":"1.0.1"}');
  assert.equal(dependenciesReady(root), false);
});
