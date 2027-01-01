import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const widths = [360, 390, 768, 1024, 1440];

for (const width of widths) {
  test(`renders cleanly at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Reliable power.");

    // load the lazy images, then check none are broken
    for (const img of await page.locator("img").all()) {
      if (!(await img.isVisible())) continue;
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("every in-page link has a destination", async ({ page }) => {
  await page.goto("/");
  const missing = await page.evaluate(() =>
    [...document.querySelectorAll("a")]
      .map((a) => a.getAttribute("href") ?? "")
      .filter((h) => !(h.startsWith("tel:+234") || h.startsWith("sms:+234") || (h.startsWith("#") && document.querySelector(h)))),
  );
  expect(missing).toEqual([]);
});

test("mobile menu opens, closes with Escape and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole("link", { name: "Services" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#services$/);
});

test("a product link preselects the enquiry and builds the message", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("link", { name: "Enquire about Batteries" }).click();
  await expect(page.getByLabel("What do you need?")).toHaveValue("Batteries");
  await page.getByLabel(/Your area/).fill("Ikorodu");
  const href = await page.getByRole("link", { name: "Send as Text Message" }).getAttribute("href");
  expect(decodeURIComponent(href!)).toContain("I am interested in: Batteries\nMy location: Ikorodu");
  await page.getByRole("button", { name: "Copy Message" }).click();
  await expect(page.getByRole("status")).toHaveText("Message copied.");
});
