import AxeBuilder from "@axe-core/playwright";
import register from "../../content/assets.json";
import { expect, test, type Page } from "@playwright/test";

const categorySlugs = ["solar-panels", "inverters", "batteries", "solar-generators", "solar-appliances", "street-lights", "floodlights", "power-banks", "electrical", "ev-chargers"];
const routes = ["/", "/about", "/products", "/services", "/solutions", "/solutions/residential", "/solutions/commercial", "/contact", "/privacy", "/terms", ...categorySlugs.map((s) => `/products/${s}`)];

async function loadImages(page: Page) {
  for (const img of await page.locator("img").all()) {
    if (!(await img.isVisible())) continue;
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  }
}

for (const route of routes) {
  test(`${route} is clean at phone and desktop width`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    for (const width of [360, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(route))!.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await loadImages(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(axe.violations.map((v) => `${width}: ${v.id} ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test("no page overflows at in-between widths", async ({ page }) => {
  for (const width of [390, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${route} at ${width}`).toBeLessThanOrEqual(0);
    }
  }
});

test("every internal link resolves, including #targets, and titles and canonicals are unique", async ({ page, request }) => {
  test.setTimeout(180_000);
  const links = new Set<string>();
  const titles = new Set<string>();
  const canonicals = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    titles.add(await page.title());
    const canonical = (await page.locator('link[rel="canonical"]').getAttribute("href"))!;
    expect(new URL(canonical).pathname).toBe(route);
    canonicals.add(canonical);
    for (const href of await page.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) {
      if (href.startsWith("/")) links.add(href);
      else if (href.startsWith("#")) links.add(route + href);
      else expect(href).toMatch(/^(tel:\+234|sms:\+234|https:\/\/www\.google\.com\/maps)/);
    }
  }
  expect(titles.size).toBe(routes.length);
  expect(canonicals.size).toBe(routes.length);

  for (const link of links) {
    const url = new URL(link, "http://local");
    const response = await request.get(url.pathname);
    expect(response.status(), link).toBe(200);
    if (url.hash) expect(await response.text(), link).toContain(`id="${url.hash.slice(1)}"`);
  }
});

test("unapproved material is not published", async ({ page, request }) => {
  await page.goto("/products/solar-generators");
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.getByText("Aurora Power Echo Series")).toHaveCount(0);
  expect((await request.get("/products/solar-generators/aurora-echo-1kwh")).status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

// Catalogue photographs are hidden until approved. These two journeys cover the public state.
test("search and filters narrow the catalogue", async ({ page }) => {
  await page.goto("/products");
  const results = page.locator("main h2 a");
  await page.getByLabel("Search products").fill("socket");
  await expect(results).toHaveText(["Electrical Appliances"]);
  await page.getByLabel("Search products").fill("");
  await page.getByRole("button", { name: "Lighting" }).click();
  await expect(results).toHaveText(["Solar Street Lights", "Solar Floodlights"]);
  await page.getByLabel("Search products").fill("zzz");
  await expect(page.getByText("Nothing matches that search.")).toBeVisible();
});

test("browse from home to a category and prepare its enquiry", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View All Products" }).click();
  await page.getByRole("link", { name: "Solar Floodlights" }).first().click();
  await page.locator("main a.btn-primary").first().click();
  await expect(page).toHaveURL(/\/contact\?topic=Solar\+Floodlights#quote$/);
  await expect(page.getByLabel("What do you need?")).toHaveValue("Solar Floodlights");
  await page.getByLabel(/Your name/).fill("Ada");
  const href = await page.getByRole("link", { name: "Send as Text Message" }).getAttribute("href");
  expect(decodeURIComponent(href!)).toContain("My name: Ada");
});

test("no picture awaiting permission can be reached", async ({ page, request }) => {
  const pending = Object.entries(register).filter(([, v]) => typeof v === "object" && v.status === "pending");
  expect(pending.length).toBeGreaterThan(0);
  for (const [id] of pending) expect((await request.get(`/images/${id}.webp`)).status(), id).toBe(404);
  await page.goto("/products/floodlights");
  await expect(page.locator("main img")).toHaveCount(0);
});

test("unknown query values are ignored", async ({ page }) => {
  await page.goto("/contact?topic=nonsense&item=<b>x</b>#quote");
  await expect(page.getByLabel("What do you need?")).toHaveValue("A complete solar system");
  await expect(page.getByLabel(/Anything we should know/)).toHaveValue("");
});

test("nothing on the page is blocked by the security policy", async ({ page }) => {
  const blocked: string[] = [];
  await page.exposeFunction("reportBlocked", (v: string) => blocked.push(v));
  await page.addInitScript(() =>
    document.addEventListener("securitypolicyviolation", (e) => (window as unknown as { reportBlocked(v: string): void }).reportBlocked(`${e.violatedDirective} ${e.blockedURI}`)),
  );
  for (const route of ["/", "/products", "/contact"]) await page.goto(route, { waitUntil: "networkidle" });
  expect(blocked).toEqual([]);
});

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-content-type-options"]).toBe("nosniff");
});

test("the mobile call bar never fully hides the focused control", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/products");
  const hidden: string[] = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(100);
    const name = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return null;
      const r = e.getBoundingClientRect();
      const covered = [0.15, 0.5, 0.85].every((f) => {
        const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height * f);
        return at && !e.contains(at) && !at.contains(e) && at.closest("header, .fixed");
      });
      return covered ? e.textContent : "";
    });
    if (name) hidden.push(name);
  }
  expect(hidden).toEqual([]);
});
