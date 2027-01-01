import assert from "node:assert/strict";

// 在实际换行后量位置，确保文字中间的高亮词不会把播放键挤到下一行。
export async function checkExampleLayout(page, selector, layout = "right") {
  const lines = page.locator(selector);
  await lines.first().waitFor();
  const misplaced = await lines.evaluateAll((buttons, right) => {
    const rect = (el) => el.getBoundingClientRect();
    return buttons
      .filter((button) => {
        const icon = rect(button.querySelector(".example-play"));
        const sentence = button.querySelector(".example-text");
        if (!right) return !icon.width || icon.right > sentence.getClientRects()[0].left + 1;
        const text = rect(sentence);
        if (
          icon.width < 44 ||
          icon.height < 44 ||
          icon.left < text.right ||
          Math.abs(icon.right - rect(button).right) > 1
        )
          return true;
        const actions = button.ownerDocument.getElementById(button.id + "Actions");
        if (!actions) return false;
        const end = Math.max(...Array.from(actions.children, (child) => rect(child).right));
        return Math.abs(end - icon.right) > 1;
      })
      .map((button) => button.innerText);
  }, layout === "right");
  assert.deepEqual(misplaced, [], selector + " " + layout + " " + page.viewportSize().width);
}

export async function checkRightDock(page, selector) {
  const rightmost = await page.locator(selector).evaluate((group) => {
    const right = group.getBoundingClientRect().right;
    return Array.from(group.parentElement.children).every(
      (item) => item.getBoundingClientRect().right <= right + 1,
    );
  });
  assert.ok(rightmost, selector + " " + page.viewportSize().width);
}
