import { writeFile } from "node:fs/promises";
import { build } from "vite";

// 供 Claude 网页或离线预览。只内联构建产物，不打包 Node 服务、语音模型和密钥。
const { output } = await build({ mode: "artifact", build: { write: false } });
const chunks = output.filter((file) => file.type === "chunk");
const styles = output.filter((file) => file.fileName.endsWith(".css"));
if (chunks.length !== 1 || styles.length !== 1) throw new Error("单文件构建产物数量异常");
const html = output
  .find((file) => file.fileName === "index.html")
  .source.replace(/<link rel="icon"[^>]*>/, "")
  .replace(/<script type="module"[^>]*src="[^"]+"><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]+>/, () => "<style>" + styles[0].source + "</style>")
  .replace(
    "</body>",
    () => '<script type="module">' + chunks[0].code.replaceAll("</script", "<\\/script") + "</script></body>",
  );
await writeFile("artifact.html", html);
console.log("已生成 artifact.html");
