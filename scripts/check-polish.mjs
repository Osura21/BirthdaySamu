import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const errors = [];
await fs.mkdir("artifacts", { recursive: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.TEST_URL || "http://127.0.0.1:5173", {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: "artifacts/polish-welcome.png",
    animations: "disabled",
  });
  await page.locator("#enter-birthday").click();
  await page.locator("#birthday-welcome").waitFor({ state: "hidden" });
  await page.screenshot({
    path: "artifacts/polish-hero.png",
    animations: "disabled",
  });
  await page.locator(".hero-actions a").click();
  await page.waitForTimeout(1000);
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
    "smooth",
  );
  await page
    .locator(".constellation-panel")
    .screenshot({
      path: "artifacts/polish-constellation.png",
      animations: "disabled",
    });
  await page
    .locator(".love-timeline")
    .screenshot({
      path: "artifacts/polish-timeline.png",
      animations: "disabled",
    });
  await page.locator(".timeline-photo").first().click();
  assert.equal(await page.locator("#lightbox").evaluate((d) => d.open), true);
  await page.keyboard.press("Escape");
  await page.locator(".wish-star").first().click();
  assert.match(await page.locator("#secret-wish").innerText(), /Adarei manike/);
  await page.locator(".memory-star").first().click();
  assert.equal(
    await page
      .locator("#lightbox-image")
      .evaluate((i) => i.complete && i.naturalWidth > 0),
    true,
  );
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".love-timeline").scrollIntoViewIfNeeded();
  assert.equal(
    await page
      .locator(".timeline-stop")
      .evaluateAll((nodes) =>
        nodes.every((n) => getComputedStyle(n).opacity === "1"),
      ),
    true,
    "Timeline must survive disabled animations",
  );
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator(".reasons").scrollIntoViewIfNeeded();
    await page.locator(".reason-card").evaluateAll((nodes) =>
      nodes.forEach((n) => {
        if (n.getAttribute("aria-expanded") === "false") n.click();
      }),
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
      `Page overflow ${width}`,
    );
    const overflow = await page
      .locator(".reason-back")
      .evaluateAll((nodes) =>
        nodes.some((n) => n.scrollHeight > n.clientHeight + 2),
      );
    assert.equal(overflow, false, `Reason text overflow ${width}`);
    assert.equal(
      await page
        .locator(".timeline-stop")
        .evaluateAll((nodes) =>
          nodes.every((n) => getComputedStyle(n).opacity === "1"),
        ),
      true,
    );
    if (width === 390) {
      await page.screenshot({
        path: "artifacts/polish-reasons-mobile.png",
        animations: "disabled",
      });
      await page
        .locator(".love-timeline")
        .screenshot({
          path: "artifacts/polish-timeline-mobile.png",
          animations: "disabled",
        });
      await page
        .locator(".constellation-panel")
        .screenshot({
          path: "artifacts/polish-constellation-mobile.png",
          animations: "disabled",
        });
      await page.locator("#replay-entrance").click();
      await page.screenshot({
        path: "artifacts/polish-welcome-mobile.png",
        animations: "disabled",
      });
      await page.locator("#enter-birthday").click();
      await page.locator("#birthday-welcome").waitFor({ state: "hidden" });
      await page.locator("#home").scrollIntoViewIfNeeded();
      await page.screenshot({
        path: "artifacts/polish-hero-mobile.png",
        animations: "disabled",
      });
    }
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#open-surprise").click();
  await page.locator("#blow-candle").click();
  await page.locator("#birthday-stage").waitFor({ state: "visible" });
  assert.match(
    await page.locator(".final-love-line").innerText(),
    /I love you, Samu/,
  );
  await page
    .locator("#surprise-dialog")
    .screenshot({
      path: "artifacts/polish-surprise.png",
      animations: "disabled",
    });
  await page.locator("#surprise-dialog [data-close]").click();
  await page.locator("#open-gallery").click();
  assert.equal(await page.locator(".full-gallery button").count(), 57);
  await page.keyboard.press("Escape");
  await page.locator("[data-open-letter]").first().click();
  assert.equal(
    await page.locator("#letter-dialog").evaluate((d) => d.open),
    true,
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      responsive: "320–1440px",
      timeline: "visible with reduced motion",
      photoAndWishInteractions: "passed",
      surpriseGalleryLetter: "passed",
      errors,
    }),
  );
} finally {
  await browser.close();
}
