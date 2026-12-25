// 独立发布目录只放浏览器需要的静态资产。模型已经在 setup:all 中按桌面版清单校验。
import { buildRecognition } from "./build-recognition.js";
import { build } from "vite";
import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { revision, files, modelDir, installed } from "../server/model-files.js";
import { voices } from "../src/speech/voices.js";
import { createHash } from "node:crypto";

if (!installed()) throw new Error("请先运行 npm run setup:all");
// 首次安装一次下载整组示范，避免逐个请求千余个小文件。安装完成前仍能单独点播。
const clips = JSON.parse(await readFile("server/recordings.json", "utf8"));
const offsets = {};
const audio = [];
let length = 0;
for (const [text, file] of Object.entries(clips)) {
  const bytes = await readFile(resolve("server/recordings", file));
  offsets[text] = [file, length, length + bytes.length];
  length += bytes.length;
  audio.push(bytes);
}
const index = JSON.stringify(offsets);
const pack = Buffer.concat(audio);
const version = createHash("sha256").update(index).update(pack).digest("hex").slice(0, 16);
const outDir = resolve(".packaging/pages");
await build({
  mode: "pages",
  define: { MAPLE_RECORDINGS: JSON.stringify({ version, length }) },
  build: { outDir, emptyOutDir: true },
});
const output = resolve(outDir, "web-voice");
const model = "kokoro-" + revision;
const wasm = "ort-wasm-simd-threaded.wasm";
const binary = await readFile("node_modules/onnxruntime-web/dist/" + wasm);
const runtime = createHash("sha256").update(binary).digest("hex").slice(0, 12) + ".wasm";
await build({
  configFile: false,
  publicDir: false,
  resolve: { alias: [{ find: /^onnxruntime-web$/, replacement: "onnxruntime-web/wasm" }] },
  define: {
    MAPLE_WEIGHTS: JSON.stringify(files.find(([name]) => name.endsWith(".onnx"))),
    MAPLE_MODEL: JSON.stringify(model),
    MAPLE_WASM: JSON.stringify(runtime),
  },
  plugins: [
    {
      name: "kokoro-same-origin",
      transform(code, id) {
        if (!id.endsWith("/kokoro-js/dist/kokoro.js")) return;
        // kokoro-js 1.2.1 的音色地址写死在包内。固定到本站同版本音色，避免第三方网络请求。
        const remote = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/";
        if (!code.includes(remote)) throw new Error("请检查新版本的 Kokoro 音色加载逻辑");
        return code.replace(remote, "./" + model + "/voices/");
      },
    },
  ],
  build: {
    target: "es2022",
    outDir: output,
    lib: { entry: "web-voice/worker.js", formats: ["es"], fileName: () => "worker.js" },
    minify: true,
  },
});
await writeFile(resolve(output, runtime), binary);
const loader = "ort-wasm-simd-threaded.mjs";
await copyFile("node_modules/onnxruntime-web/dist/" + loader, resolve(output, loader));
await mkdir(resolve(output, model, "onnx"), { recursive: true });
await mkdir(resolve(output, model, "voices"), { recursive: true });
for (const [name] of files) await copyFile(resolve(modelDir, name), resolve(output, model, name));
for (const { id } of voices) {
  await copyFile(
    "node_modules/kokoro-js/voices/" + id + ".bin",
    resolve(output, model, "voices", id + ".bin"),
  );
}
await copyFile("node_modules/kokoro-js/LICENSE", resolve(output, "Apache-2.0.txt"));
await copyFile("web-voice/NOTICE.txt", resolve(output, "NOTICE.txt"));
await cp("server/recordings", resolve(output, "clips"), { recursive: true });
await copyFile("server/recordings.json", resolve(output, "clips.json"));
await writeFile(resolve(output, "course-" + version + ".json"), index);
await writeFile(resolve(output, "course-" + version + ".bin"), pack);
await buildRecognition(output, runtime);
