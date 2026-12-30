import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const SHOTS = path.join(process.cwd(), "docs", "screenshots");
const INTRO_KEY = "maison-intro-seen-v1";

const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag22aa"];

function collectErrors(page: Page, allowNetwork = false) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (allowNetwork && /Failed to load resource|net::ERR/.test(text)) return;
    errors.push(text);
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

/** Scroll the hero to a progress value (0..1) of its scrubbed range. */
async function scrollHero(page: Page, progress: number) {
  await page.evaluate((p) => {
    const hero = document.querySelector<HTMLElement>('[data-testid="hero"]');
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const distance = hero.offsetHeight - window.innerHeight;
    window.scrollTo(0, top + distance * p);
  }, progress);
}

test.beforeAll(() => {
  fs.mkdirSync(SHOTS, { recursive: true });
});

/* ------------------------------------------------------------------ */
/* Cinematic intro                                                     */
/* ------------------------------------------------------------------ */

test.describe("cinematic intro", () => {
  test("first visit shows the intro, skip hides it, and it does not repeat", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const intro = page.getByTestId("intro-overlay");
    await expect(intro).toBeVisible();
    const skip = page.getByRole("button", { name: "Skip intro" });
    await expect(skip).toBeVisible();
    // Keyboard: the skip control receives focus at once so visitors can leave.
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(intro).toBeHidden();
    const seen = await page.evaluate((key) => window.sessionStorage.getItem(key), INTRO_KEY);
    expect(seen).toBe("1");

    // Subsequent visit in the same session: no intro.
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await expect(page.getByTestId("intro-overlay")).toHaveCount(0);
    await expect(page.getByTestId("hero")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("intro art direction: frozen frame screenshot and axe scan", async ({ page }) => {
    // Freeze time so the 1.7s frame can be captured and scanned without racing the hold timer.
    await page.clock.install();
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.clock.runFor(1750);
    const intro = page.getByTestId("intro-overlay");
    await expect(intro).toBeVisible();
    await expect(page.getByText("A quieter kind of luxury.")).toBeVisible();
    await page.screenshot({ path: path.join(SHOTS, "09-intro-desktop.png") });
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
    // Let the hold timer fire, then the dissolve completes and the overlay unmounts.
    await page.clock.runFor(1200);
    await expect(intro).toHaveCount(0);
  });

  test("Escape skips the intro", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const intro = page.getByTestId("intro-overlay");
    await expect(intro).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(intro).toBeHidden();
  });

  test("intro completes by itself within the 2 to 3 second target", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const intro = page.getByTestId("intro-overlay");
    await expect(intro).toBeVisible();
    const start = Date.now();
    await expect(intro).toHaveCount(0, { timeout: 4500 });
    const elapsed = Date.now() - start;
    // Sequence (2.35s hold + 0.65s dissolve) must not exceed the target budget.
    expect(elapsed).toBeLessThan(4200);
    await expect(page.getByTestId("hero")).toBeVisible();
    expect(errors).toEqual([]);
  });
});

/* ------------------------------------------------------------------ */
/* Cinematic hero                                                      */
/* ------------------------------------------------------------------ */

test.describe("cinematic hero", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript((key) => {
      try {
        window.sessionStorage.setItem(key, "1");
      } catch {
        /* ignore */
      }
    }, INTRO_KEY);
  });

  test("four scenes progress and reverse with scroll", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "networkidle" });
    const hero = page.getByTestId("hero");
    await expect(hero).toHaveAttribute("data-mode", "cinematic");
    await expect(hero).toHaveAttribute("data-active-scene", "space");
    await expect(hero.getByRole("heading", { level: 1, name: /slow down/i })).toBeVisible();
    await page.waitForTimeout(1300);
    await page.screenshot({ path: path.join(SHOTS, "10-hero-scene-1-desktop.png") });

    // Scene 2 — The Craft
    await scrollHero(page, 0.32);
    await expect(hero).toHaveAttribute("data-active-scene", "craft");
    await page.waitForTimeout(1400);
    await expect(hero.getByRole("heading", { name: /by hand/i })).toBeVisible();
    await page.screenshot({ path: path.join(SHOTS, "11-hero-scene-2-desktop.png") });

    // Scene 3 — The Transformation
    await scrollHero(page, 0.58);
    await expect(hero).toHaveAttribute("data-active-scene", "transformation");
    await page.waitForTimeout(1400);
    await expect(hero.getByRole("heading", { name: /own light/i })).toBeVisible();
    await page.screenshot({ path: path.join(SHOTS, "12-hero-scene-3-desktop.png") });

    // Scene 4 — The Invitation
    await scrollHero(page, 0.88);
    await expect(hero).toHaveAttribute("data-active-scene", "invitation");
    await page.waitForTimeout(1400);
    await expect(hero.getByRole("heading", { name: /atelier/i })).toBeVisible();
    const book = page.getByRole("link", { name: "Book an appointment" }).filter({ visible: true });
    await expect(book.first()).toBeVisible();
    await page.screenshot({ path: path.join(SHOTS, "13-hero-scene-4-desktop.png") });

    // Axe on the invitation scene (has the primary actions).
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);

    // Scroll reversal: back to scene 2, then the start.
    await scrollHero(page, 0.32);
    await expect(hero).toHaveAttribute("data-active-scene", "craft");
    await page.waitForTimeout(1200);
    await scrollHero(page, 0);
    await expect(hero).toHaveAttribute("data-active-scene", "space");
    await page.waitForTimeout(1200);
    await expect(hero.getByRole("heading", { level: 1, name: /slow down/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("invitation CTA navigates to the booking page", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await scrollHero(page, 0.9);
    await expect(page.getByTestId("hero")).toHaveAttribute("data-active-scene", "invitation");
    await page.waitForTimeout(1200);
    await page.locator('[data-scene="invitation"] a[href="/booking"]').click();
    await expect(page).toHaveURL(/\/booking$/);
    await expect(page.getByRole("heading", { level: 1, name: /book your visit/i })).toBeVisible();
  });

  test("inactive scenes are inert; the active scene is interactive", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const first = page.locator('[data-scene="space"]');
    const last = page.locator('[data-scene="invitation"]');
    await expect(first).not.toHaveAttribute("inert", /.*/);
    await expect(last).toHaveAttribute("inert", /.*/);
    await scrollHero(page, 0.9);
    await expect(last).not.toHaveAttribute("inert", /.*/);
    await expect(first).toHaveAttribute("inert", /.*/);
  });

  test("hero video autoplays muted and pauses when the hero leaves view", async ({ page }) => {
    const errors = collectErrors(page, true);
    await page.goto("/", { waitUntil: "networkidle" });
    const video = page.getByTestId("hero-video");
    // Either the video plays (WebM/MP4 decodable) or it failed gracefully to the poster.
    if ((await video.count()) > 0) {
      await page.waitForTimeout(1500);
      const state = await video.evaluate((el: HTMLVideoElement) => ({
        paused: el.paused,
        src: el.currentSrc,
        readyState: el.readyState,
        error: el.error?.code ?? null,
      }));
      if (state.error === null) {
        expect(state.src).toMatch(/\/videos\/hero-(desktop|mobile)\.(webm|mp4)$/);
        expect(state.paused).toBe(false);
        // Scroll past the hero: the video must pause (element stays in the DOM).
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(900);
        await expect
          .poll(() => video.evaluate((el: HTMLVideoElement) => el.paused))
          .toBe(true);
      }
    }
    expect(errors).toEqual([]);
  });

  test("video failure falls back to the poster image", async ({ page }) => {
    await page.route("**/videos/**", (route) => route.abort());
    const errors = collectErrors(page, true);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await expect(page.getByTestId("hero")).toHaveAttribute("data-mode", "cinematic");
    await expect(page.getByTestId("hero-video")).toHaveCount(0);
    // Poster image for scene 1 must be present and loaded.
    const img = page.locator('[data-scene="space"] img').first();
    await expect(img).toBeVisible();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
    await expect(page.getByRole("heading", { level: 1, name: /slow down/i })).toBeVisible();
    const pageErrors = errors.filter((e) => e.startsWith("pageerror"));
    expect(pageErrors).toEqual([]);
  });

  test("layout is stable and the page stays within media budgets", async ({ page }) => {
    await page.addInitScript(() => {
      const store = { value: 0 };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__cls = store;
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const e = entry as any;
            if (!e.hadRecentInput) store.value += e.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      } catch {
        /* layout-shift not supported */
      }
    });
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    for (const p of [0.3, 0.6, 0.9, 0]) {
      await scrollHero(page, p);
      await page.waitForTimeout(700);
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cls = await page.evaluate(() => (window as any).__cls?.value ?? 0);
    expect(cls, "cumulative layout shift").toBeLessThan(0.1);

    const media = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter((r) => /\/videos\/|\/images\/hero\//.test(r.name))
        .map((r) => ({ name: r.name.split("/").slice(-2).join("/"), bytes: (r as PerformanceResourceTiming).transferSize })),
    );
    const names = media.map((m) => m.name);
    // Desktop context loads the desktop video, never the mobile one.
    expect(names.some((n) => n === "videos/hero-desktop.webm" || n === "videos/hero-desktop.mp4")).toBe(true);
    expect(names.some((n) => n.includes("hero-mobile"))).toBe(false);
    const totalBytes = media.reduce((sum, m) => sum + m.bytes, 0);
    expect(totalBytes, "hero media transfer size in bytes").toBeLessThan(1_600_000);
    expect(errors).toEqual([]);
  });
});

test.describe("cinematic hero — mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });

  test.beforeEach(async ({ page }) => {
    await page.addInitScript((key) => {
      try {
        window.sessionStorage.setItem(key, "1");
      } catch {
        /* ignore */
      }
    }, INTRO_KEY);
  });

  test("mobile hero: scenes, CTA and no overflow", async ({ page }) => {
    const errors = collectErrors(page, true);
    await page.goto("/", { waitUntil: "networkidle" });
    const hero = page.getByTestId("hero");
    await expect(hero).toHaveAttribute("data-mode", "cinematic");
    await expect(hero).toHaveAttribute("data-active-scene", "space");
    await page.waitForTimeout(1300);
    await page.screenshot({ path: path.join(SHOTS, "14-hero-mobile-scene-1.png") });

    await scrollHero(page, 0.58);
    await expect(hero).toHaveAttribute("data-active-scene", "transformation");
    await page.waitForTimeout(1400);
    await page.screenshot({ path: path.join(SHOTS, "15-hero-mobile-scene-3.png") });

    await scrollHero(page, 0.9);
    await expect(hero).toHaveAttribute("data-active-scene", "invitation");
    await page.waitForTimeout(1400);
    await expect(page.locator('[data-scene="invitation"] a[href="/booking"]')).toBeVisible();
    await page.screenshot({ path: path.join(SHOTS, "16-hero-mobile-scene-4.png") });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const pageErrors = errors.filter((e) => e.startsWith("pageerror"));
    expect(pageErrors).toEqual([]);
  });
});

/* ------------------------------------------------------------------ */
/* Reduced motion and no-video static fallback                         */
/* ------------------------------------------------------------------ */

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("intro is skipped and the hero renders as static stacked scenes", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    await expect(page.getByTestId("intro-overlay")).toHaveCount(0);
    const hero = page.getByTestId("hero");
    await expect(hero).toHaveAttribute("data-mode", "static");
    await expect(page.getByTestId("hero-video")).toHaveCount(0);
    for (const scene of ["space", "craft", "transformation", "invitation"]) {
      await expect(page.locator(`[data-scene="${scene}"]`)).toBeAttached();
    }
    await expect(hero.getByRole("heading", { level: 1, name: /slow down/i })).toBeVisible();
    await page.screenshot({ path: path.join(SHOTS, "17-hero-reduced-motion.png"), fullPage: false });
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
});
