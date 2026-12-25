import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { installModel } from "../scripts/model-installer.js";
import * as voice from "../server/model-files.js";
import * as asr from "../server/asr-files.js";
import * as phones from "../server/phones-files.js";

const models = [voice, asr, phones];
const bytes = Buffer.from('{"a":1}');
const file = "onnx/test.json";
const spec = [file, bytes.length, createHash("sha256").update(bytes).digest("hex")];

async function fixture(t) {
  const modelDir = await mkdtemp(resolve(tmpdir(), "maple-model-"));
  t.after(() => rm(modelDir, { recursive: true, force: true }));
  const model = { ...voice, modelDir, files: [spec] };
  const target = resolve(modelDir, file);
  const logs = [];
  const waits = [];
  t.mock.method(console, "log", (...args) => logs.push(args.join(" ")));
  return { target, model, logs, waits, run: () => installModel(model, (ms) => waits.push(ms)) };
}

test("三组模型共用本机模型目录，所有 JSON 和权重具有固定版本、大小及 SHA-256", () => {
  const root = resolve(process.env.MAPLE_MODEL_DIR || resolve(import.meta.dirname, "../.models"));
  for (const model of models) {
    assert.equal(dirname(model.modelDir), root);
    assert.match(model.revision, /^[a-f0-9]{40}$/);
    assert.ok(model.files.some(([name]) => name.endsWith(".onnx")));
    assert.ok(model.files.some(([name]) => name.endsWith(".json")));
    for (const [name, size, sha256] of model.files) {
      assert.ok(name && Number.isSafeInteger(size) && size > 0);
      assert.match(sha256, /^[a-f0-9]{64}$/);
    }
  }
});

test("仅更换内容损坏的文件，流式处理多块下载，已校验的文件不再联网", async (t) => {
  const { target, model, run, logs, waits } = await fixture(t);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, '{"a":2}');
  const other = "config.json";
  model.files.push([other, ...spec.slice(1)]);
  await writeFile(resolve(model.modelDir, other), bytes);
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        new ReadableStream({
          start(stream) {
            stream.enqueue(bytes.subarray(0, 3));
            stream.enqueue(bytes.subarray(3));
            stream.close();
          },
        }),
      ),
  );
  await run();
  await run();
  assert.deepEqual(await readFile(target), bytes);
  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, `https://huggingface.co/${voice.repository}/resolve/${voice.revision}/${file}`);
  assert.ok(options.signal instanceof AbortSignal);
  assert.ok(logs.some((line) => line.includes("42%")));
  assert.ok(logs.some((line) => line.includes("100%")));
  assert.deepEqual(waits, []);
  assert.deepEqual(await readdir(dirname(target)), ["test.json"]);
});

test("网络中断及 HTTP 错误后自动重试两次，第三次成功", async (t) => {
  const { target, run, waits, logs } = await fixture(t);
  const results = [
    new Response(
      new ReadableStream({
        start(stream) {
          stream.error(new Error("disconnect"));
        },
      }),
    ),
    new Response("Unavailable", { status: 503 }),
    new Response(bytes),
  ];
  const fetch = t.mock.method(globalThis, "fetch", async () => results.shift());
  await run();
  assert.equal(fetch.mock.callCount(), 3);
  assert.deepEqual(waits, [1000, 2000]);
  assert.ok(logs.some((line) => line.includes("HTTP 503")));
  assert.deepEqual(await readFile(target), bytes);
  assert.deepEqual(await readdir(dirname(target)), ["test.json"]);
});

test("下载截断、超长或同大小校验错误都不会覆盖旧文件或留下半成品", async (t) => {
  const { target, run, waits } = await fixture(t);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, "existing");
  const failures = ["x", "oversized", '{"a":3}'];
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response(failures.shift()));
  await assert.rejects(run, /安装失败.*test\.json.*SHA-256/);
  assert.equal(fetch.mock.callCount(), 3);
  assert.deepEqual(waits, [1000, 2000]);
  assert.equal(await readFile(target, "utf8"), "existing");
  assert.deepEqual(await readdir(dirname(target)), ["test.json"]);
});

test("完整安装器遵循 MAPLE_MODEL_DIR，目录冲突时明确报错退出且不启动后续模型", async (t) => {
  const { model } = await fixture(t);
  const invalid = resolve(model.modelDir, "这不是目录");
  await writeFile(invalid, "file");
  const result = spawnSync(process.execPath, [resolve(import.meta.dirname, "../scripts/setup-all.js")], {
    env: { ...process.env, MAPLE_MODEL_DIR: invalid },
    encoding: "utf8",
    timeout: 10000,
  });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /1\/3/);
  assert.doesNotMatch(result.stdout, /2\/3|3\/3/);
  assert.match(result.stderr, /本地朗读安装失败.*config\.json/);
});
