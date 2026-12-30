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

async function gotoTop(page: Page, selector: string, offset = 0) {
  await page.evaluate(
    ({ sel, off }) => {
      const el = document.querySelector(sel) as HTMLElement | null;
      if (!el) return;
      window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top + off);
    },
    { sel: selector, off: offset },
  );
  await page.waitForTimeout(900);
}

async function axeSummary(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  return results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).slice(0, 4).join(" | ")}`,
  );
}

test.beforeAll(() => {
  fs.mkdirSync(SHOTS, { recursive: true });
});

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.sessionStorage.setItem("maison-intro-seen-v1", "1");
    } catch {
      /* ignore */
    }
  });
});

test("homepage chapters render in order with valid links and no console errors", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });

  // Chapter 01 — philosophy
  const philosophy = page.getByTestId("chapter-philosophy");
  await expect(philosophy).toBeVisible();
  const philosophyHeading = await philosophy
    .getByRole("heading", { level: 2 })
    .evaluate((el) => ((el as HTMLElement).innerText ?? "").replace(/\s+/g, " ").trim());
  expect(philosophyHeading).toBe("More than a salon. A personal expression.");
  await expect(page.getByTestId("philosophy-image")).toBeVisible();

  // Chapter 02 — signature services
  await expect(page.getByTestId("chapter-services").getByRole("heading", { level: 2 })).toHaveText(
    "Six ways to begin.",
  );
  await expect(page.getByTestId("service-row")).toHaveCount(6);
  await expect(page.getByTestId("service-row").first()).toHaveAttribute("href", "/services");
  await expect(page.getByTestId("services-stage-title")).toHaveText("Haircuts & Styling");

  // Chapter 03 — the artists
  const artists = page.getByTestId("artist");
  await expect(artists).toHaveCount(5);
  await expect(artists.first().getByRole("heading", { level: 3 })).toHaveText("Élise Marchand");
  await expect(artists.first().getByRole("link", { name: /Book with Élise/ })).toHaveAttribute(
    "href",
    "/booking?stylist=elise-marchand",
  );
  await expect(artists.first().getByRole("link", { name: /View profile/ })).toHaveAttribute(
    "href",
    "/stylists/elise-marchand",
  );
  await expect(artists.first()).toContainText("Specialties");
  await expect(artists.first()).toContainText("years in the craft");

  // Chapter 04 — the experience
  await expect(page.getByTestId("chapter-experience")).toHaveAttribute("data-mode", "cinematic");
  await expect(page.getByTestId("experience-beat")).toHaveCount(4);
  await expect(page.getByTestId("experience-beat").locator('[data-tone="dark"]')).toHaveCount(0);
  await expect(page.locator('[data-testid="experience-beat"][data-tone="dark"]')).toHaveCount(2);
  await expect(page.getByTestId("sunset-backdrop")).toHaveCount(1);

  // Chapter 05 — the invitation
  const invitation = page.getByTestId("chapter-invitation");
  const invitationHeading = await invitation
    .getByRole("heading", { level: 2 })
    .evaluate((el) => ((el as HTMLElement).innerText ?? "").replace(/\s+/g, " ").trim());
  expect(invitationHeading).toBe("Your next chapter begins here.");
  await expect(invitation.getByRole("link", { name: /Book an appointment/ })).toHaveAttribute("href", "/booking");
  await expect(invitation).toContainText("Fictional address for this portfolio demonstration");
  await expect(invitation).toContainText("Demo contact details");

  expect(errors).toEqual([]);
});

test("services spotlight: hover and keyboard focus drive the preview stage", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await gotoTop(page, '[data-testid="chapter-services"]');
  const rows = page.getByTestId("service-row");
  await rows.nth(1).hover();
  await expect(page.getByTestId("services-stage-title")).toHaveText("Hair Colour");
  // Keyboard focus changes the preview without any pointer.
  await rows.nth(3).focus();
  await expect(page.getByTestId("services-stage-title")).toHaveText("Men's Grooming");
  // The preview image for the active collection is the only one at full opacity
  // once the crossfade settles.
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll<HTMLElement>("[data-services-image]"));
        return imgs.filter((img) => Number(getComputedStyle(img).opacity) > 0.95).length;
      }),
    )
    .toBe(1);
});

test("sunset transition: backdrop layer moves with scroll and switches tone", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await gotoTop(page, '[data-testid="chapter-experience"]');
  const readTransform = () =>
    page.evaluate(() => getComputedStyle(document.querySelector('[data-sunset-layer]') as HTMLElement).transform);
  const start = await readTransform();
  await gotoTop(page, '[data-testid="experience-beat"]:nth-of-type(3)', 0);
  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.6));
  await page.waitForTimeout(900);
  const later = await readTransform();
  expect(later).not.toBe(start);
  // The dark beats use ivory text class; the light beats use ink text.
  const thirdHeading = page.locator('[data-testid="experience-beat"][data-tone="dark"] h3').first();
  await expect(thirdHeading).toHaveCSS("color", "rgb(247, 243, 237)");
  const firstHeading = page.locator('[data-testid="experience-beat"][data-tone="light"] h3').first();
  await expect(firstHeading).toHaveCSS("color", "rgb(33, 28, 25)");
});

test("axe: every homepage chapter is clean at its scroll position", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/", { waitUntil: "networkidle" });
  const stops: Array<{ sel: string; offset?: number }> = [
    { sel: '[data-testid="chapter-philosophy"]' },
    { sel: '[data-testid="chapter-services"]' },
    { sel: '[data-testid="chapter-artists"]' },
    { sel: '[data-testid="experience-beat"]' },
    { sel: '[data-testid="experience-beat"][data-tone="dark"]' },
    { sel: '[data-testid="chapter-invitation"]' },
  ];
  for (const stop of stops) {
    await gotoTop(page, stop.sel, stop.offset ?? 0);
    const summary = await axeSummary(page);
    expect(summary, `axe at ${stop.sel}`).toEqual([]);
  }
});

test("reduced motion: experience renders as static tone blocks without the sunset layer", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => {
    try {
      window.sessionStorage.setItem("maison-intro-seen-v1", "1");
    } catch {
      /* ignore */
    }
  });
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByTestId("chapter-experience")).toHaveAttribute("data-mode", "static");
  await expect(page.getByTestId("sunset-backdrop")).toHaveCount(0);
  await expect(page.getByTestId("experience-beat")).toHaveCount(4);
  await expect(page.getByTestId("experience-beat").first()).toHaveCSS("background-color", "rgb(247, 243, 237)");
  await expect(page.locator('[data-testid="experience-beat"][data-tone="dark"]').last()).toHaveCSS(
    "background-color",
    "rgb(33, 28, 25)",
  );
  await gotoTop(page, '[data-testid="chapter-experience"]');
  expect(await axeSummary(page)).toEqual([]);
  expect(errors).toEqual([]);
  await context.close();
});

test("responsive: chapters stay visible and pages do not overflow at laptop, tablet and mobile", async ({
  page,
}) => {
  for (const width of [1280, 768, 390]) {
    await page.setViewportSize({ width, height: 820 });
    await page.goto("/", { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(1);
    for (const id of [
      "chapter-philosophy",
      "chapter-services",
      "chapter-artists",
      "chapter-experience",
      "chapter-invitation",
    ]) {
      await gotoTop(page, `[data-testid="${id}"]`);
      await expect(page.getByTestId(id)).toBeVisible();
    }
    if (width < 1024) {
      await expect(page.getByTestId("service-card")).toHaveCount(6);
    } else {
      await expect(page.getByTestId("service-row")).toHaveCount(6);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  }
});

test("screenshots: editorial homepage at desktop and mobile", async ({ browser }) => {
  test.setTimeout(120_000);
  const skipIntro = () => {
    try {
      window.sessionStorage.setItem("maison-intro-seen-v1", "1");
    } catch {
      /* ignore */
    }
  };
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await desktop.addInitScript(skipIntro);
  const page = await desktop.newPage();
  await page.goto("/", { waitUntil: "networkidle" });

  await gotoTop(page, '[data-testid="chapter-philosophy"]');
  await page.screenshot({ path: path.join(SHOTS, "18-home-philosophy-desktop.png") });

  await gotoTop(page, '[data-testid="chapter-services"]');
  await page.evaluate(() => window.scrollBy(0, 96));
  await page.waitForTimeout(700);
  await page.getByTestId("service-row").nth(1).hover();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(SHOTS, "19-home-services-desktop.png") });

  await gotoTop(page, '[data-testid="chapter-artists"]');
  await page.evaluate(() => window.scrollBy(0, 220));
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(SHOTS, "20-home-artists-desktop.png") });

  await gotoTop(page, '[data-testid="experience-beat"][data-tone="dark"]');
  await page.evaluate(() => window.scrollBy(0, 60));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(SHOTS, "21-home-experience-desktop.png") });

  await gotoTop(page, '[data-testid="chapter-invitation"]');
  await page.screenshot({ path: path.join(SHOTS, "22-home-invitation-desktop.png") });
  await desktop.close();

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await mobile.addInitScript(skipIntro);
  const mp = await mobile.newPage();
  await mp.goto("/", { waitUntil: "networkidle" });
  await gotoTop(mp, '[data-testid="chapter-services"]', 380);
  await mp.screenshot({ path: path.join(SHOTS, "23-home-services-mobile.png") });
  await gotoTop(mp, '[data-testid="experience-beat"][data-tone="dark"]', 60);
  await mp.waitForTimeout(900);
  await mp.screenshot({ path: path.join(SHOTS, "24-home-experience-mobile.png") });
  await mobile.close();
});
