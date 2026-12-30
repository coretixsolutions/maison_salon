import type { GalleryItem } from "@/lib/types";

/**
 * Central gallery content model (Phase 5 / Phase 6 preparation).
 * Every image, caption and alt text is replaceable here. All items are
 * fictional sample content for the portfolio demonstration.
 *
 * `exhibit` marks the items that hang as frames in the 3D exhibition, in order.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "gal-atelier",
    slug: "the-atelier-room",
    title: "The Atelier Room",
    caption: "Arched windows, cream armchairs and brass mirrors at first light.",
    category: "Interiors",
    image: "/images/editorial/g-atelier.webp",
    alt: "Sunlit salon interior with arched windows, cream armchairs and brass mirrors",
    aspect: "landscape",
    featured: true,
    exhibit: 1,
    fictional: true,
  },
  {
    id: "gal-silk-cut",
    slug: "the-silk-cut",
    title: "The Silk Cut",
    caption: "A blunt line, cut dry, softened at the ends.",
    category: "Cut & Styling",
    image: "/images/editorial/g-silk-cut.webp",
    alt: "A stylist's hands trim a glossy chestnut bob with gold scissors",
    aspect: "portrait",
    featured: true,
    exhibit: 2,
    fictional: true,
  },
  {
    id: "gal-gold-bob",
    slug: "the-gold-bob",
    title: "The Gold Bob",
    caption: "Hand-painted ribbons of champagne and gold on a sculpted bob.",
    category: "Transformations",
    image: "/images/editorial/g-gold-bob.webp",
    alt: "Portrait of a woman with a sleek dark bob threaded with golden highlights",
    aspect: "portrait",
    featured: true,
    exhibit: 3,
    fictional: true,
  },
  {
    id: "gal-champagne-ribbons",
    slug: "champagne-ribbons",
    title: "Champagne Ribbons",
    caption: "Loose waves lit from one side, colour that reads like sunlight.",
    category: "Colour",
    image: "/images/editorial/g-champagne-ribbons.webp",
    alt: "Blonde waves catching warm side light against a dark gold backdrop",
    aspect: "landscape",
    featured: true,
    exhibit: 4,
    fictional: true,
  },
  {
    id: "gal-honed-steel",
    slug: "honed-steel",
    title: "Honed Steel",
    caption: "Antique shears and a brass comb, resting between services.",
    category: "Grooming",
    image: "/images/editorial/g-honed-steel.webp",
    alt: "Gold shears and a brass comb on dark marble beside folded linen",
    aspect: "square",
    featured: true,
    exhibit: 5,
    fictional: true,
  },
  {
    id: "gal-mirror",
    slug: "the-mirror-chair",
    title: "The Mirror Chair",
    caption: "An ornate gilt mirror above a single velvet armchair.",
    category: "Interiors",
    image: "/images/editorial/g-mirror.webp",
    alt: "Portrait view of a gilt mirror and cream armchair in a quiet salon corner",
    aspect: "portrait",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-sculpted-line",
    slug: "sculpted-line",
    title: "Sculpted Line",
    caption: "A rounded bob shaped around the jaw, finished with a gloss.",
    category: "Cut & Styling",
    image: "/images/editorial/g-sculpted-line.webp",
    alt: "Close portrait of a rounded dark bob with golden highlights",
    aspect: "square",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-honey-gloss",
    slug: "honey-gloss",
    title: "Honey Gloss",
    caption: "A warm toner and mirror finish between colour appointments.",
    category: "Colour",
    image: "/images/editorial/g-honey-gloss.webp",
    alt: "Honey-blonde waves beside a dark background, glossy and soft",
    aspect: "portrait",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-sunlit-waves",
    slug: "sunlit-waves",
    title: "Sunlit Waves",
    caption: "Movement that falls into place without effort.",
    category: "Transformations",
    image: "/images/editorial/g-sunlit-waves.webp",
    alt: "A woman with long, sunlit blonde waves turning towards the light",
    aspect: "portrait",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-tools",
    slug: "tools-of-the-trade",
    title: "Tools of the Trade",
    caption: "Folded towel, brass comb and candle on dark marble.",
    category: "Grooming",
    image: "/images/editorial/g-tools.webp",
    alt: "Candle, folded towel, gold shears and a brass comb on dark marble",
    aspect: "landscape",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-quiet-radiance",
    slug: "quiet-radiance",
    title: "Quiet Radiance",
    caption: "Skin work that leaves the face rested, not covered.",
    category: "Beauty & Skin",
    image: "/images/editorial/g-quiet-radiance.webp",
    alt: "Soft natural-light portrait of a woman with calm, glowing skin",
    aspect: "portrait",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-finishing-touch",
    slug: "the-finishing-touch",
    title: "The Finishing Touch",
    caption: "A petal, a comb and the last quiet detail of an appointment.",
    category: "Nails & Finishing",
    image: "/images/editorial/g-finishing-touch.webp",
    alt: "Rose petal, brass comb and dark marble in warm candlelight",
    aspect: "landscape",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-golden-hour",
    slug: "golden-hour",
    title: "Golden Hour",
    caption: "Campaign study in warm gold light and loose waves.",
    category: "Campaign",
    image: "/images/editorial/g-campaign.webp",
    alt: "Campaign portrait of a woman in golden hour light with soft waves",
    aspect: "landscape",
    featured: false,
    fictional: true,
  },
  {
    id: "gal-after-dark",
    slug: "after-dark",
    title: "After Dark",
    caption: "The house at closing time: marble, candlelight and gold.",
    category: "Campaign",
    image: "/images/editorial/g-campaign-dark.webp",
    alt: "Candle, folded towel and gold tools on dark marble in low light",
    aspect: "landscape",
    featured: false,
    fictional: true,
  },
];

export const galleryCategories = [
  "All",
  "Transformations",
  "Colour",
  "Cut & Styling",
  "Grooming",
  "Beauty & Skin",
  "Nails & Finishing",
  "Interiors",
  "Campaign",
] as const;

export type GalleryFilter = (typeof galleryCategories)[number];

/** Items shown in the 3D exhibition, in wall order. */
export const exhibitItems = galleryItems
  .filter((item) => typeof item.exhibit === "number")
  .sort((a, b) => (a.exhibit ?? 0) - (b.exhibit ?? 0));

export function filterGallery(items: GalleryItem[], filter: GalleryFilter): GalleryItem[] {
  return filter === "All" ? items : items.filter((item) => item.category === filter);
}

/** Next/previous index with wrap-around for the lightbox. */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}
