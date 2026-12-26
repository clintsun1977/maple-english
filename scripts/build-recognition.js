import { build } from "vite";
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import * as asr from "../server/asr-files.js";
import * as phones from "../server/phones-files.js";
import * as scorer from "../server/scorer-files.js";
import { installModel } from "./model-installer.js";

const digest = (data) => createHash("sha256").update(data).digest("hex");
const partSize = 16 * 1024 ** 2;

// 模型、英语包及辅助引擎按固定大小切分。每段独立校验，中断时只需取缺少的段。
async function packModel(output, directory, [name, size, hash]) {
  const data = await readFile(resolve(directory, name));
  if (data.length !== size || digest(data) !== hash) throw new Error("跟读资源校验失败：" + name);
  const parts = [];
  for (let pos = 0; pos < size; pos += partSize) {
    const bytes = data.subarray(pos, pos + partSize);
    const id = digest(bytes);
    await writeFile(resolve(output, id + ".bin"), bytes);
    parts.push([id, bytes.length]);
  }
  return { size, parts };
}

async function packScorer(output) {
  await installModel(scorer);
  const npm = resolve("node_modules/pronunciada");
  const modules = resolve(output, "pronunciada-1.6.0");
  await mkdir(modules, { recursive: true });
  for (const file of ["index.mjs", "pronunciada-module.mjs", "LICENSE", "NOTICE"])
    await copyFile(resolve(npm, file), resolve(modules, file));
  return {
    acoustic: await packModel(output, scorer.modelDir, scorer.files[0]),
    english: await packModel(output, scorer.modelDir, scorer.files[1]),
    scoringWasm: await packModel(output, npm, [
      "pronunciada-module.wasm",
      13234453,
      "5f4fbe335f43284eced06581498bda96e6fb208c7ebd857ea55c1e9ebdc97250",
    ]),
  };
}

export async function buildRecognition(outDir, runtime) {
  const output = resolve(outDir, "shadow");
  await mkdir(output, { recursive: true });
  const onnx = (model) =>
    packModel(
      output,
      model.modelDir,
      model.files.find(([file]) => file.endsWith(".onnx")),
    );
  const models = {
    phones: await onnx(phones),
    asr: await onnx(asr),
    ...(await packScorer(output)),
  };
  const tokenizer = JSON.parse(await readFile(resolve(asr.modelDir, "tokenizer.json"), "utf8"));
  const ipa = JSON.parse(await readFile(resolve(phones.modelDir, "vocab.json"), "utf8"));
  await build({
    configFile: false,
    publicDir: false,
    define: {
      MAPLE_ASR_VOCAB: JSON.stringify(tokenizer.model.vocab),
      MAPLE_PHONES_VOCAB: JSON.stringify(ipa),
      MAPLE_RECOGNITION: JSON.stringify(models),
      MAPLE_WASM: JSON.stringify(runtime),
    },
    build: {
      target: "es2022",
      outDir,
      emptyOutDir: false,
      lib: { entry: "web-voice/listen.js", formats: ["es"], fileName: () => "listen.js" },
      rolldownOptions: { output: { codeSplitting: false } },
      minify: true,
    },
  });
}
