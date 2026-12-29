import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";
import { createServices } from "./server/services.js";

function speechPlugin(mode) {
  function mount(server) {
    const env = loadEnv(mode, process.cwd(), ["TTS_", "AZURE_", "ELEVENLABS_", "ANTHROPIC_"]);
    server.middlewares.use(createServices(env));
  }
  return { name: "maple-speech", configureServer: mount, configurePreviewServer: mount };
}

// 静态页面片段在开发和构建时展开，无需在浏览器中逐个请求。
const views = {
  name: "maple-views",
  transformIndexHtml: {
    order: "pre",
    handler(html, ctx) {
      return html.replace(/<template data-view="([a-z]+)"><\/template>/g, (_, name) => {
        const file = resolve("src/views", name + ".html");
        ctx.server?.watcher.add(file);
        return readFileSync(file, "utf8");
      });
    },
  },
};
const localhost = { host: "localhost", port: 8765, strictPort: true, cors: false };
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [views, speechPlugin(mode)],
  server: { ...localhost, fs: { deny: [".env", ".env.*", "**/.models/**", "**/*.{crt,pem}", "**/.git/**"] } },
  preview: localhost,
  build:
    mode === "artifact"
      ? // 单文件预览没有配套的 assets 目录，原图也要一并内联。
        {
          target: "es2022",
          assetsInlineLimit: () => true,
          modulePreload: false,
          rolldownOptions: { output: { codeSplitting: false } },
          chunkSizeWarningLimit: 2000,
        }
      : {
          target: "es2022",
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [
                  {
                    name: "exam-english",
                    priority: 10,
                    test: /src[/\\]content[/\\](vocabulary[/\\]topics[/\\](oral|(firearms|casi)(-exam|-more|-field|-oral)?)|scenarios[/\\](exams(-more)?|(firearms|casi)-field))\.js$/,
                  },
                  {
                    name: "internet-english",
                    priority: 10,
                    test: /src[/\\]content[/\\]vocabulary[/\\]topics[/\\](chat|slang)(-more|-extra)?\.js$/,
                  },
                  {
                    name: "definitions",
                    priority: 10,
                    test: /src[/\\]content[/\\]vocabulary[/\\]definitions/,
                  },
                  { name: "vocabulary", test: /src[/\\]content[/\\]vocabulary/ },
                  { name: "idioms", test: /src[/\\]content[/\\]idioms/ },
                  { name: "listening", test: /src[/\\]content[/\\](dictation|scenarios)/ },
                ],
              },
            },
          },
        },
}));
