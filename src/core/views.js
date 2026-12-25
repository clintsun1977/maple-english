// GitHub Pages 直接发布 main 的源码。桌面版和单文件版已经由 Vite 展开这些片段。
export async function mountViews() {
  const status = document.getElementById("loadingViews");
  const templates = [...document.querySelectorAll("template[data-view]")];
  try {
    await Promise.all(
      templates.map(async (template) => {
        const name = template.dataset.view;
        const response = await fetch("./src/views/" + name + ".html", { mode: "same-origin" });
        if (!response.ok) throw new Error("无法载入 " + name);
        template.innerHTML = await response.text();
        template.replaceWith(template.content);
      }),
    );
    status.remove();
  } catch (error) {
    status.textContent = "页面加载不完整，请检查网络后重试。";
    const retry = document.createElement("button");
    retry.textContent = "重新加载";
    retry.onclick = () => location.reload();
    status.append(retry);
    throw error;
  }
}
