import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const SHOTS = path.join(process.cwd(), "docs", "screenshots");
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag22aa"];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

async function scrollTo(page: Page, selector: string, offset = 0) {
  await page.evaluate(
    ({ sel, off }) => {
      const el = document.querySelector(sel) as HTMLElement | null;
      if (!el) return;
      window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top + off);
    },
    { sel: selector, off: offset },
  );
  await page.waitForTimeout(800);
}

async function axeSummary(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  return results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).slice(0, 4).join(" | ")}`,
  );
}

const skipIntro = () => {
  try {
    window.sessionStorage.setItem("maison-intro-seen-v1", "1");
  } catch {
    /* ignore */
  }
};

test.beforeAll(() => {
  fs.mkdirSync(SHOTS, { recursive: true });
});

test.beforeEach(async ({ page }) => {
  await page.addInitScript(skipIntro);
});

test("gallery: editorial grid, filters and counts", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/gallery", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("A room of light, seen twice.");
  await expect(page.getByTestId("gallery-card")).toHaveCount(14);
  await expect(page.getByTestId("gallery-filter")).toHaveCount(9);
  await expect(page.getByTestId("gallery-count")).toHaveText("Showing 14 images.");

  await scrollTo(page, "#collection", 120);
  await page.getByTestId("gallery-filter").filter({ hasText: /^Colour$/ }).click();
  await expect(page.getByTestId("gallery-card")).toHaveCount(2);
  await expect(page.getByTestId("gallery-count")).toHaveText("Showing 2 images in Colour.");
  const categories = await page
    .getByTestId("gallery-card")
    .evaluateAll((cards) => cards.map((card) => card.getAttribute("data-category")));
  expect(categories).toEqual(["Colour", "Colour"]);
  await expect(page.getByTestId("gallery-filter").filter({ hasText: /^Colour$/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.getByTestId("gallery-filter").filter({ hasText: /^Grooming$/ }).click();
  await expect(page.getByTestId("gallery-card")).toHaveCount(2);
  await page.getByTestId("gallery-filter").filter({ hasText: /^All$/ }).click();
  await expect(page.getByTestId("gallery-card")).toHaveCount(14);
  expect(errors).toEqual([]);
});

test("gallery: 3D exhibition loads lazily, controls drive it, and a frame opens the viewer", async ({
  page,
}) => {
  test.setTimeout(90_000);
  const errors = collectErrors(page);
  await page.goto("/gallery", { waitUntil: "networkidle" });
  await page.waitForTimeout(700);

  // Lazy load: the three.js room is not mounted while the visitor is at the top.
  await expect(page.getByTestId("exhibition-3d")).toHaveCount(0);
  await expect(page.getByTestId("exhibition-static").or(page.getByTestId("exhibition-skeleton"))).toBeVisible();

  await scrollTo(page, '[data-testid="exhibition-stage"]', -90);
  const stage = page.getByTestId("exhibition-3d");
  await expect(stage).toBeVisible({ timeout: 25_000 });
  await expect(stage.locator("canvas")).toBeVisible();
  await expect(page.getByTestId("exhibit-title")).toHaveText("The Atelier Room");
  await page.waitForTimeout(2600);
  await page.screenshot({ path: path.join(SHOTS, "25-gallery-exhibition-desktop.png") });

  // HTML controls move the camera and spotlight.
  await page.getByRole("button", { name: "Next exhibit" }).click();
  await expect(page.getByTestId("exhibit-title")).toHaveText("The Silk Cut");
  await page.getByRole("group", { name: "Exhibits" }).getByRole("button", { name: /Honed Steel/ }).click();
  await expect(page.getByTestId("exhibit-title")).toHaveText("Honed Steel");
  await expect(page.getByRole("group", { name: "Exhibits" }).getByRole("button", { name: /Honed Steel/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(SHOTS, "25b-gallery-exhibition-honed-steel.png") });

  // The 3D scene is decorative: the canvas wrapper is hidden from assistive tech.
  await expect(stage.locator('[aria-hidden="true"]').first()).toBeVisible();

  await page.getByRole("button", { name: "Open in viewer" }).click();
  const lightbox = page.getByTestId("lightbox");
  await expect(lightbox).toBeVisible();
  await expect(lightbox.getByRole("heading", { level: 2 })).toHaveText("Honed Steel");
  await expect(page.getByTestId("lightbox-counter")).toHaveText("05 / 14");
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SHOTS, "27-gallery-lightbox-desktop.png") });

  // Focus moves into the dialog, Tab is trapped, Escape closes and restores focus.
  await expect(page.getByRole("button", { name: "Close image viewer" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(lightbox).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("lightbox: keyboard navigation, focus return and touch swipe", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/gallery", { waitUntil: "networkidle" });
  await scrollTo(page, "#collection", 260);

  const firstCard = page.getByTestId("gallery-card").first();
  await firstCard.click();
  const lightbox = page.getByTestId("lightbox");
  await expect(lightbox).toBeVisible();
  await expect(lightbox.getByRole("heading", { level: 2 })).toHaveText("The Atelier Room");
  await expect(page.getByTestId("lightbox-counter")).toHaveText("01 / 14");
  await expect(page.getByRole("button", { name: "Close image viewer" })).toBeFocused();
  await expect(lightbox.getByTestId("lightbox-image")).toHaveAttribute("alt", /salon interior/i);

  await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("lightbox-counter")).toHaveText("02 / 14");
  await expect(lightbox.getByRole("heading", { level: 2 })).toHaveText("The Silk Cut");
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByTestId("lightbox-counter")).toHaveText("01 / 14");
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByTestId("lightbox-counter")).toHaveText("14 / 14");

  // Swipe left on the image advances to the next image (wraps to 01).
  await page.evaluate(() => {
    const img = document.querySelector('[data-testid="lightbox-image"]') as HTMLElement;
    const fire = (type: string, x: number) => {
      const touch = new Touch({ identifier: 1, target: img, clientX: x, clientY: 420 });
      const active = type === "touchend" ? [] : [touch];
      img.dispatchEvent(
        new TouchEvent(type, {
          bubbles: true,
          cancelable: true,
          touches: active as unknown as Touch[],
          targetTouches: active as unknown as Touch[],
          changedTouches: [touch],
        }),
      );
    };
    fire("touchstart", 320);
    fire("touchend", 120);
  });
  await expect(page.getByTestId("lightbox-counter")).toHaveText("01 / 14");

  // Focus trap: Shift+Tab from the first control wraps to the last.
  await page.getByRole("button", { name: "Close image viewer" }).focus();
  await page.keyboard.press("Shift+Tab");
  const wrappedTo = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  expect(wrappedTo).toBe("Next image");

  await page.keyboard.press("Escape");
  await expect(lightbox).toHaveCount(0);
  await expect
    .poll(() => page.evaluate(() => (document.activeElement as HTMLElement | null)?.dataset.testid ?? ""))
    .toBe("gallery-card");
  expect(errors).toEqual([]);
});

test("axe: gallery band, exhibition, collection grid and open viewer are clean", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/gallery", { waitUntil: "networkidle" });
  expect(await axeSummary(page), "top band").toEqual([]);
  await scrollTo(page, '[data-testid="exhibition-stage"]', -90);
  await page.waitForTimeout(2500);
  expect(await axeSummary(page), "exhibition").toEqual([]);
  await scrollTo(page, "#collection", 120);
  expect(await axeSummary(page), "collection grid").toEqual([]);
  await page.getByTestId("gallery-card").first().click();
  await expect(page.getByTestId("lightbox")).toBeVisible();
  await page.waitForTimeout(500);
  expect(await axeSummary(page), "lightbox").toEqual([]);
});

test("reduced motion: no 3D canvas; the static exhibition rail opens the viewer", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  await context.addInitScript(skipIntro);
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto("/gallery", { waitUntil: "networkidle" });
  await scrollTo(page, '[data-testid="exhibition-stage"]', -90);
  await expect(page.getByTestId("exhibition-3d")).toHaveCount(0);
  await expect(page.getByTestId("exhibition-static")).toHaveAttribute("data-fallback", "true");
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByTestId("exhibit-card")).toHaveCount(5);
  await page.getByTestId("exhibit-card").nth(1).click();
  await expect(page.getByTestId("lightbox")).toBeVisible();
  await expect(page.getByTestId("lightbox").getByRole("heading", { level: 2 })).toHaveText("The Silk Cut");
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("lightbox")).toHaveCount(0);
  expect(await axeSummary(page), "static exhibition").toEqual([]);
  expect(errors).toEqual([]);
  await context.close();
});

test("mobile gallery: simplified rail, touch viewer, filters and no overflow", async ({ browser }) => {
  test.setTimeout(90_000);
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await context.addInitScript(skipIntro);
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto("/gallery", { waitUntil: "networkidle" });
  const overflowTop = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflowTop).toBeLessThanOrEqual(1);

  // Simplified rail on small screens: no WebGL.
  await expect(page.getByTestId("exhibition-3d")).toHaveCount(0);
  await expect(page.getByTestId("exhibition-static")).toHaveAttribute("data-fallback", "true");
  await scrollTo(page, "#exhibition");
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SHOTS, "28-gallery-exhibition-mobile.png") });

  await page.getByTestId("exhibit-card").first().click();
  await expect(page.getByTestId("lightbox")).toBeVisible();
  await expect(page.getByTestId("lightbox").getByRole("heading", { level: 2 })).toHaveText("The Atelier Room");
  await expect(page.getByTestId("lightbox-counter")).toHaveText("01 / 14");
  await page.getByRole("button", { name: "Next image" }).tap();
  await expect(page.getByTestId("lightbox-counter")).toHaveText("02 / 14");
  await page.getByRole("button", { name: "Previous image" }).tap();
  await expect(page.getByTestId("lightbox-counter")).toHaveText("01 / 14");
  await page.getByRole("button", { name: "Close image viewer" }).tap();
  await expect(page.getByTestId("lightbox")).toHaveCount(0);

  await scrollTo(page, "#collection", 240);
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SHOTS, "29-gallery-mobile.png") });
  const overflowBottom = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflowBottom).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
  await context.close();
});

test("screenshots: gallery collection grid at desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/gallery", { waitUntil: "networkidle" });
  await scrollTo(page, "#collection", 110);
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(SHOTS, "26-gallery-grid-desktop.png") });
});
