// Captures the running site into ./screenshots. Start it first: npx next start -p 3210
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const base = process.env.SITE ?? "http://localhost:3210";
const pages = { home: "/", products: "/products", category: "/products/electrical", generators: "/products/solar-generators", services: "/services", solutions: "/solutions", residential: "/solutions/residential", commercial: "/solutions/commercial", about: "/about", contact: "/contact" };

await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch();
for (const [width, height] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  for (const [name, path] of Object.entries(pages)) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    for (const img of await page.locator("img").all()) if (await img.isVisible()) await img.scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `screenshots/${width}-${name}.png`, fullPage: true });
  }
  await page.close();
}
await browser.close();
