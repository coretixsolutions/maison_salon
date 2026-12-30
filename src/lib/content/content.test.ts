import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { exhibitItems, filterGallery, galleryCategories, galleryItems, wrapIndex } from "@/lib/data/gallery";
import { services } from "@/lib/data/services";
import { stylists } from "@/lib/data/stylists";
import { salonInfo } from "@/lib/data/salon";
import { reviews } from "@/lib/data/reviews";
import {
  artistPortraits,
  experienceChapter,
  invitationChapter,
  philosophyChapter,
  servicesChapter,
} from "@/lib/content/home";
import { GALLERY_CATEGORIES } from "@/lib/types";

const publicFile = (p: string) => path.join(process.cwd(), "public", p);

describe("gallery content model", () => {
  it("has unique ids and slugs", () => {
    expect(new Set(galleryItems.map((i) => i.id)).size).toBe(galleryItems.length);
    expect(new Set(galleryItems.map((i) => i.slug)).size).toBe(galleryItems.length);
  });

  it("covers every gallery category with at least one item", () => {
    for (const category of GALLERY_CATEGORIES) {
      expect(galleryItems.some((i) => i.category === category), category).toBe(true);
    }
  });

  it("every image, alt text and caption exists", () => {
    for (const item of galleryItems) {
      expect(item.alt.length, item.id).toBeGreaterThan(10);
      expect(item.caption.length, item.id).toBeGreaterThan(5);
      expect(fs.existsSync(publicFile(item.image)), item.image).toBe(true);
    }
  });

  it("exhibition items are numbered 1..5 without gaps", () => {
    expect(exhibitItems.map((i) => i.exhibit)).toEqual([1, 2, 3, 4, 5]);
  });

  it("filters by category and wraps lightbox indexes", () => {
    const colour = filterGallery(galleryItems, "Colour");
    expect(colour.length).toBeGreaterThan(0);
    expect(colour.every((i) => i.category === "Colour")).toBe(true);
    expect(filterGallery(galleryItems, "All")).toHaveLength(galleryItems.length);
    expect(wrapIndex(14, 14)).toBe(0);
    expect(wrapIndex(-1, 14)).toBe(13);
    expect(galleryCategories[0]).toBe("All");
  });
});

describe("homepage content models", () => {
  it("has six signature collections with valid slugs, images and copy", () => {
    expect(servicesChapter.collections).toHaveLength(6);
    const names = servicesChapter.collections.map((c) => c.name);
    expect(names).toEqual([
      "Haircuts & Styling",
      "Hair Colour",
      "Hair Treatments",
      "Men's Grooming",
      "Skin & Beauty",
      "Nails & Finishing",
    ]);
    for (const col of servicesChapter.collections) {
      expect(fs.existsSync(publicFile(col.image)), col.image).toBe(true);
      expect(col.imageAlt.length, col.id).toBeGreaterThan(10);
      for (const slug of col.serviceSlugs) {
        expect(services.some((s) => s.slug === slug), `${col.id} → ${slug}`).toBe(true);
      }
    }
  });

  it("philosophy, experience and invitation copy is complete", () => {
    expect(philosophyChapter.headline.map((l) => l.text).join(" ")).toBe("More than a salon. A personal expression.");
    expect(fs.existsSync(publicFile(philosophyChapter.image))).toBe(true);
    expect(experienceChapter.beats).toHaveLength(4);
    expect(experienceChapter.beats.map((b) => b.tone)).toEqual(["light", "light", "dark", "dark"]);
    for (const beat of experienceChapter.beats) {
      expect(fs.existsSync(publicFile(beat.image)), beat.image).toBe(true);
    }
    expect(invitationChapter.heading.map((l) => l.text).join(" ")).toBe("Your next chapter begins here.");
    expect(invitationChapter.primary.href).toBe("/booking");
  });

  it("artist portrait overrides point to real images", () => {
    for (const [id, src] of Object.entries(artistPortraits)) {
      expect(stylists.some((s) => s.id === id), id).toBe(true);
      expect(fs.existsSync(publicFile(src)), src).toBe(true);
    }
    expect(stylists).toHaveLength(5);
  });
});

describe("salon information model", () => {
  it("exports labelled placeholder contact and location data", () => {
    expect(salonInfo.placeholders).toBe(true);
    expect(salonInfo.contact.phone).toMatch(/^\+/);
    expect(salonInfo.contact.email).toContain("@");
    expect(salonInfo.address.line1.length).toBeGreaterThan(3);
    expect(salonInfo.hours.length).toBeGreaterThan(0);
    expect(reviews.length).toBeGreaterThan(0);
  });
});
