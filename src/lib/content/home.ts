import type { ServiceCollection } from "@/lib/types";

/**
 * Homepage chapter content (Phase 4). Brand-neutral copy so the final salon
 * name can replace `siteConfig.name` without touching the chapters.
 */

export const philosophyChapter = {
  eyebrow: "01 — The philosophy",
  headline: [
    { text: "More than a salon." },
    { text: "A personal", italic: false },
    { text: "expression.", italic: true },
  ],
  body: "We do not believe in a house style. We believe in a slow conversation, a precise hand and a result that looks like you on your best day — never like a trend.",
  aside:
    "One guest at a time. No queue, no rush, no noise. Just a room, a mirror and an hour that is yours.",
  signature: "The atelier",
  image: "/images/editorial/g-mirror.webp",
  imageAlt: "A gilt mirror and cream armchair in the quiet corner of the salon",
} as const;

export const servicesChapter = {
  eyebrow: "02 — The signature menu",
  heading: "Six ways to begin.",
  intro:
    "Cut, colour, care and the finer details. Each collection is shaped in consultation, then made for you alone.",
  collections: [
    {
      id: "col-cut",
      number: "01",
      name: "Haircuts & Styling",
      summary: "Precision cutting and a finish that moves.",
      description:
        "A private consultation, a cut shaped around bone structure and the way you live, and a silk finish you can repeat at home.",
      image: "/images/editorial/services-cut.webp",
      imageAlt: "A stylist trims a glossy chestnut bob with gold scissors",
      serviceSlugs: ["signature-cut-and-styling", "bridal-coiffure"],
      href: "/services",
    },
    {
      id: "col-colour",
      number: "02",
      name: "Hair Colour",
      summary: "Depth, dimension and tone, painted by hand.",
      description:
        "From a quiet gloss to a full couture colour, each shade is mixed for your skin and painted in fine, deliberate sections.",
      image: "/images/editorial/services-colour.webp",
      imageAlt: "A sleek dark bob with fine golden highlights, eyes closed",
      serviceSlugs: ["couture-colour", "balayage-illumination", "ritual-gloss-and-tone"],
      href: "/services",
    },
    {
      id: "col-treatments",
      number: "03",
      name: "Hair Treatments",
      summary: "Smoothing, bond care and scalp rituals.",
      description:
        "Quiet rituals that restore shine and softness: a slow scalp massage, a warm oil, a sealing gloss for weeks of easy mornings.",
      image: "/images/editorial/services-treatments.webp",
      imageAlt: "Smooth blonde waves in warm light, soft and glossy",
      serviceSlugs: ["keratin-atelier-treatment"],
      href: "/services",
    },
    {
      id: "col-grooming",
      number: "04",
      name: "Men's Grooming",
      summary: "Barbering with a tailor's eye.",
      description:
        "Scissor-led cuts, clean fades and beard sculpting finished with a hot towel and a light tonic.",
      image: "/images/editorial/services-grooming.webp",
      imageAlt: "Antique gold shears and a brass comb on dark marble",
      serviceSlugs: ["precision-barber-cut"],
      href: "/services",
    },
    {
      id: "col-skin",
      number: "05",
      name: "Skin & Beauty",
      summary: "Calm, rested skin and a composed face.",
      description:
        "Gentle facial rituals and grooming for the skin, worked slowly with warm hands and a light touch.",
      image: "/images/editorial/services-skin.webp",
      imageAlt: "Soft natural-light beauty portrait with calm, rested skin",
      serviceSlugs: [],
      href: "/services",
    },
    {
      id: "col-nails",
      number: "06",
      name: "Nails & Finishing",
      summary: "The last quiet detail.",
      description:
        "Manicure, shaping and a polished finish in restrained, wearable tones — the detail that completes the hour.",
      image: "/images/editorial/services-nails.webp",
      imageAlt: "Rose petal, folded towel and gold tools on dark marble",
      serviceSlugs: [],
      href: "/services",
    },
  ] satisfies ServiceCollection[],
} as const;

export const artistsChapter = {
  eyebrow: "03 — The artists",
  heading: "Hands you can trust.",
  intro:
    "Five practitioners, one shared standard: slow work, precise hands and no hurry. All names are fictional sample profiles.",
} as const;

/**
 * Editorial portraits for the artists chapter. Stylists without an entry get a
 * typographic monogram plate. Replace these paths with real portraits later.
 */
export const artistPortraits: Record<string, string> = {
  "sty-elise": "/images/editorial/g-quiet-radiance.webp",
  "sty-amara": "/images/editorial/g-gold-bob.webp",
};

export const artistPortraitAlt: Record<string, string> = {
  "sty-elise": "Editorial beauty portrait in soft natural light",
  "sty-amara": "Editorial portrait of a woman with a dark bob and golden highlights",
};

export const experienceChapter = {
  eyebrow: "04 — The experience",
  heading: "An hour that belongs to you.",
  beats: [
    {
      id: "room",
      number: "01",
      label: "The room",
      title: "Light, marble and quiet brass.",
      body: "Arched windows, honed stone and warm wood. The atelier was designed as a private apartment, not a shop.",
      image: "/images/editorial/g-atelier.webp",
      imageAlt: "The salon interior with arched windows, armchairs and brass mirrors",
      tone: "light",
    },
    {
      id: "materials",
      number: "02",
      label: "Materials",
      title: "Objects chosen by hand.",
      body: "Antique shears, a brass comb, linen towels and one candle. Nothing in the room is accidental.",
      image: "/images/editorial/g-honed-steel.webp",
      imageAlt: "Gold shears and a brass comb on dark marble beside folded linen",
      tone: "light",
    },
    {
      id: "rituals",
      number: "03",
      label: "Rituals",
      title: "A slow beginning, every time.",
      body: "A warm towel, a cup of tea and a conversation before a single cut. The ritual settles the room.",
      image: "/images/editorial/g-mirror.webp",
      imageAlt: "A gilt mirror above a cream armchair in the salon corner",
      tone: "dark",
    },
    {
      id: "comfort",
      number: "04",
      label: "Comfort",
      title: "Nothing to manage.",
      body: "No queues, no waiting, no upselling. Your stylist prepares the room before you arrive and stays with you until the end.",
      image: "/images/editorial/g-quiet-radiance.webp",
      imageAlt: "Restful beauty portrait in soft natural light",
      tone: "dark",
    },
  ],
  closing: "Professional artistry, held to one standard: it must look like you.",
} as const;

export const invitationChapter = {
  eyebrow: "05 — The invitation",
  heading: [
    { text: "Your next chapter" },
    { text: "begins here.", italic: true },
  ],
  body: "Tell us how you like your hair and how you live. We will take care of the rest.",
  primary: { label: "Book an appointment", href: "/booking" },
  secondary: { label: "Explore the gallery", href: "/gallery" },
  image: "/images/hero/invitation.webp",
  imageAlt: "Candle, folded towel and gold tools on dark marble",
} as const;
