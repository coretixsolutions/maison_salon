import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const SHOTS = path.join(process.cwd(), "docs", "screenshots");

const PAGES = [
  { path: "/", name: "home" },
  { path: "/styleguide", name: "styleguide" },
  { path: "/services", name: "services" },
  { path: "/services/signature-cut-and-styling", name: "service-detail" },
  { path: "/stylists/elise-marchand", name: "stylist-detail" },
  { path: "/gallery", name: "gallery" },
  { path: "/booking", name: "booking" },
  { path: "/dashboard", name: "dashboard" },
  { path: "/does-not-exist", name: "404" },
];

function collectErrors(page: Page, allowExpected404 = false) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    // The 404 route itself returns HTTP 404, so the browser logs the document request.
    if (allowExpected404 && text.includes("status of 404")) return;
    errors.push(text);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

test.beforeAll(() => {
  fs.mkdirSync(SHOTS, { recursive: true });
});

// Foundation checks cover layout and components; the Phase 3 intro is tested
// separately in hero.spec.ts. Mark the intro as seen so it does not cover pages.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.sessionStorage.setItem("maison-intro-seen-v1", "1");
    } catch {
      /* ignore */
    }
  });
});

for (const target of PAGES) {
  test(`${target.name}: renders, no console errors, no axe violations`, async ({ page }) => {
    const errors = collectErrors(page, target.name === "404");
    const response = await page.goto(target.path, { waitUntil: "networkidle" });
    const expectedStatus = target.name === "404" ? 404 : 200;
    expect(response?.status(), `status for ${target.path}`).toBe(expectedStatus);
    await expect(page.locator("main")).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).slice(0, 4).join(" | ")}`,
    );
    expect(summary, `axe violations on ${target.path}`).toEqual([]);
    expect(errors, `console errors on ${target.path}`).toEqual([]);
  });
}

test("screenshots: desktop and mobile foundation views", async ({ browser }) => {
  const pages: Array<{ name: string; path: string; shot: string; fullPage?: boolean }> = [
    { name: "home-desktop", path: "/", shot: "01-home-desktop.png" },
    { name: "styleguide-desktop", path: "/styleguide", shot: "02-styleguide-desktop.png", fullPage: true },
    { name: "booking-stub-desktop", path: "/booking", shot: "03-booking-placeholder-desktop.png" },
    { name: "dashboard-desktop", path: "/dashboard", shot: "04-dashboard-placeholder-desktop.png" },
    { name: "404-desktop", path: "/missing-room", shot: "05-404-desktop.png" },
  ];
  const markIntroSeen = () => {
    try {
      window.sessionStorage.setItem("maison-intro-seen-v1", "1");
    } catch {
      /* ignore */
    }
  };
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await desktop.addInitScript(markIntroSeen);
  for (const p of pages) {
    const page = await desktop.newPage();
    await page.goto(p.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(SHOTS, p.shot), fullPage: p.fullPage ?? false });
    await page.close();
  }
  await desktop.close();

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await mobile.addInitScript(markIntroSeen);
  const mobileShots: Array<{ path: string; shot: string; menu?: boolean }> = [
    { path: "/", shot: "06-home-mobile.png" },
    { path: "/styleguide", shot: "07-styleguide-mobile.png" },
    { path: "/", shot: "08-mobile-menu-open.png", menu: true },
  ];
  for (const p of mobileShots) {
    const page = await mobile.newPage();
    await page.goto(p.path, { waitUntil: "networkidle" });
    if (p.menu) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.waitForTimeout(500);
    } else {
      await page.waitForTimeout(900);
    }
    await page.screenshot({ path: path.join(SHOTS, p.shot) });
    await page.close();
  }
  await mobile.close();
});

test("mobile menu keyboard flow and dialog/toast demo", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile" });
  await expect(mobileNav).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/styleguide", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open dialog" }).click();
  const dialog = page.getByRole("dialog", { name: "Confirm your appointment" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Success toast" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Booking confirmed" })).toBeVisible();
});

test("no horizontal overflow at 320px on key pages", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const p of ["/", "/styleguide", "/booking", "/dashboard", "/does-not-exist"]) {
    await page.goto(p, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow on ${p}`).toBeLessThanOrEqual(1);
  }
});
