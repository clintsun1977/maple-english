import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parentPort } from "node:worker_threads";
import { createScorer } from "pronunciada";
import { wordScorer } from "../src/features/shadow/word-scorer.js";
import { files, modelDir } from "./scorer-files.js";

// 首次安装可在增强模型下载失败时继续。再次确认内存中的数据有效，避免误用损坏的旧文件。
async function load([file, size, hash]) {
  const bytes = await readFile(resolve(modelDir, file));
  if (bytes.length !== size || createHash("sha256").update(bytes).digest("hex") !== hash)
    throw new Error("逐词评分模型校验失败。");
  return bytes;
}

// 显式传入全部模型数据，Pronunciada 不需要联网。同步 WASM 推理只在这个线程运行。
const [model, bundle] = await Promise.all(files.map(load));
const score = wordScorer(await createScorer({ lang: "en", model, bundle }));
parentPort.on("message", ({ id, samples, plan }) => {
  parentPort.postMessage({ id, ratings: score(samples, plan) });
});
