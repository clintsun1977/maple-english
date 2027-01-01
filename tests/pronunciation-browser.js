import assert from "node:assert/strict";

async function capture(page, name) {
  if (process.env.MAPLE_SNAPSHOTS)
    await page.screenshot({ path: ".packaging/drill-" + name + ".png", scale: "css" });
}

export async function checkPitch(page) {
  const panel = page.locator(".shadow-rhythm");
  assert.match(await page.innerText(".shadow-words summary"), /已用逐词模型复核/);
  const plot = page.locator("#shadowResult .rhythm-contour");
  assert.ok(await plot.isVisible());
  const stress = page.locator("#shadowTarget .reading-stress").first();
  assert.ok(await stress.isVisible());
  assert.ok(
    await stress.evaluate((el) => {
      const style = getComputedStyle(el);
      return Number(style.fontWeight) >= 700 && style.textDecorationLine.includes("underline");
    }),
  );
  assert.ok(
    await page
      .locator("#shadowTarget [data-tone]")
      .first()
      .evaluate((el) => {
        const arrow = getComputedStyle(el, "::before");
        return (
          /[↗↘]/.test(arrow.content) && parseFloat(arrow.fontSize) < parseFloat(getComputedStyle(el).fontSize)
        );
      }),
  );
  assert.equal(await plot.locator("svg path").count(), 2);
  assert.equal(await plot.locator("xpath=ancestor::details").count(), 0);
  await capture(page, "contour-" + page.viewportSize().width);
  const labels = plot.locator("[data-pitch-index]:visible");
  assert.ok((await labels.count()) >= 2);
  assert.ok(await plot.locator(".pitch-tips").isVisible());
  if (page.viewportSize().width >= 768) {
    assert.ok((await page.locator("#shadow").boundingBox()).width > 640);
    const visible = await labels.allTextContents();
    for (const word of ["federal", "government", "announced", "funding", "housing"])
      assert.ok(visible.includes(word), word + " 应显示在平板的语调图下方");
  }
  const rects = await labels.evaluateAll((list) =>
    list.map((el) => el.getBoundingClientRect().toJSON()).sort((a, b) => a.left - b.left),
  );
  assert.ok(rects.every((r, i) => !i || r.left >= rects[i - 1].right));
  assert.ok(rects.every((r) => r.top === rects[0].top));
  for (const side of ["demo", "mine"]) {
    const key = plot.locator('[data-track="' + side + '"]');
    await key.click();
    await page.waitForSelector('.rhythm-contour[data-playing="' + side + '"] .pitch-cursor:visible');
    await page.waitForFunction(() => parseFloat(document.querySelector(".pitch-cursor").style.left) > 1);
    await key.click();
    assert.ok(await plot.locator(".pitch-cursor").isHidden());
  }
  const pair = plot.locator("[data-pitch-index][data-clip-index]:visible").first();
  await pair.click();
  assert.equal(await pair.getAttribute("aria-pressed"), "true");
  await pair.click();
  assert.equal(await pair.getAttribute("aria-pressed"), "false");
  await panel.locator("summary").click();
  assert.ok(await panel.locator(".rhythm-lexical").count());
  await panel.locator(".rhythm-lexical").first().scrollIntoViewIfNeeded();
  await capture(page, "pitch-" + page.viewportSize().width);
  assert.ok(await page.locator("#shadow").evaluate((d) => d.scrollWidth <= d.clientWidth + 1));
  await panel.locator("summary").click();
}

export async function checkExercises(page, name, attempt) {
  const click = async (selector) => page.locator(selector).click();
  const sized = async () =>
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await click('[data-tab="pronounce"]');
  assert.equal(await page.locator(".drill-queue button").count(), 3);
  assert.ok(
    await page
      .locator("#drillDemo")
      .evaluate(
        (button) =>
          Math.abs(
            button.getBoundingClientRect().right - button.parentElement.getBoundingClientRect().right,
          ) <= 1,
      ),
  );
  await sized();
  await capture(page, "today-" + page.viewportSize().width);
  await click('#drillViews [data-drill="all"]');
  assert.equal(await page.locator(".drill-library button").count(), 18);
  await sized();
  await click('.drill-library [data-drill="plural"]');
  await click('[data-sample="0"]');
  assert.match(await page.innerText(".drill-line"), /a cat\./);
  await click('[data-sample="1"]');
  assert.equal(await page.innerText(".drill-line"), "I see two cats.");
  await attempt("#drillRecord", "missing");
  assert.deepEqual(
    await page.locator("#shadowTarget [data-compare-word]").allTextContents(),
    ["cats"],
    await page.innerText("#shadowResult"),
  );
  assert.match(await page.innerText(".shadow-verdict"), /再练/);
  await click(".shadow-words summary");
  const current = page.locator(".phone-report:not([hidden])");
  assert.match(await current.locator("b").innerText(), /cats/);
  assert.match(await current.locator(".phone-issue").first().innerText(), /\/s\/[\s\S]*漏读/);
  await current.scrollIntoViewIfNeeded();
  await capture(page, "ending-" + page.viewportSize().width);
  await current.locator("[data-clip-index]").click();
  assert.equal(await page.getAttribute("#shadowTarget [data-compare-word]", "aria-pressed"), "true");
  await attempt("#shadowRecord", "cats");
  assert.match(await page.innerText(".shadow-verdict"), /跟读通过/);
  await click("#shadowFinish");
  assert.match(await page.innerText("#drillRecord"), /已通过/);
  await click('#drillViews [data-drill="profile"]');
  await sized();
  assert.match(await page.innerText(".drill-report h3"), new RegExp(name));
  await capture(page, "profile-" + page.viewportSize().width);
  assert.ok(await page.isVisible('.drill-report [data-drill="plural"]'));
  await click('.drill-report [data-drill="plural"]');
  assert.equal(await page.innerText(".drill-line"), "I see two cats.");
  await click('#drillViews [data-drill=""]');
  assert.equal(await page.locator(".drill-queue button").count(), 3);
  const stats = await page.evaluate(
    (user) => JSON.parse(localStorage.getItem("maple-en-v1:u:" + user)).pronunciation,
    name,
  );
  assert.ok(stats.lifetime.plural.total >= 2 && stats.lifetime.plural.issues > 0);
  assert.doesNotMatch(JSON.stringify(stats), /\bcat[s]?\b|spoken|heard|blob:|data:audio|samples/);
  console.log("PASS 发音训练、词尾漏音标红与对比、重读、个人发音统计及小屏布局", name);
}
