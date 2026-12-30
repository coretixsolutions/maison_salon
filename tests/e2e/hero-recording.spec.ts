import { test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const RECORDINGS = path.join(process.cwd(), "docs", "recordings");

test.use({ video: { mode: "on", size: { width: 1440, height: 900 } } });

test("records the intro and the four hero scroll scenes", async ({ page }) => {
  fs.mkdirSync(RECORDINGS, { recursive: true });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(3300);
  const steps = [0.1, 0.22, 0.34, 0.46, 0.58, 0.7, 0.82, 0.9];
  for (const p of steps) {
    await page.evaluate((progress) => {
      const hero = document.querySelector<HTMLElement>('[data-testid="hero"]');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const top = window.scrollY + rect.top;
      const distance = hero.offsetHeight - window.innerHeight;
      window.scrollTo(0, top + distance * progress);
    }, p);
    await page.waitForTimeout(900);
  }
  await page.waitForTimeout(800);
  const video = page.video();
  await page.context().close();
  if (video) await video.saveAs(path.join(RECORDINGS, "hero-walkthrough.webm"));
});
