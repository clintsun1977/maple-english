import { build } from "vite";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import * as asr from "../server/asr-files.js";
import * as phones from "../server/phones-files.js";

const digest = (data) => createHash("sha256").update(data).digest("hex");
const partSize = 16 * 1024 ** 2;

// 两个模型按固定大小切分。每段独立校验，更新或网络中断时只需取缺少的段。
async function packModel(model, output) {
  const [name, size, hash] = model.files.find(([file]) => file.endsWith(".onnx"));
  const data = await readFile(resolve(model.modelDir, name));
  if (data.length !== size || digest(data) !== hash)
    throw new Error("跟读模型校验失败，请运行 npm run setup:all");
  const parts = [];
  for (let pos = 0; pos < size; pos += partSize) {
    const bytes = data.subarray(pos, pos + partSize);
    const id = digest(bytes);
    await writeFile(resolve(output, id + ".bin"), bytes);
    parts.push([id, bytes.length]);
  }
  return { size, parts };
}

export async function buildRecognition(outDir, runtime) {
  const output = resolve(outDir, "shadow");
  await mkdir(output, { recursive: true });
  const models = {
    phones: await packModel(phones, output),
    asr: await packModel(asr, output),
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
