// Captures the running site at the review widths into ./screenshots
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch();
for (const [width, height] of [[1440, 900], [1024, 768], [768, 1024], [390, 844], [360, 780]]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: `screenshots/${width}-first-screen.png` });
  for (const img of await page.locator("img").all()) if (await img.isVisible()) await img.scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `screenshots/${width}-full.png`, fullPage: true });
  await page.close();
}
await browser.close();
