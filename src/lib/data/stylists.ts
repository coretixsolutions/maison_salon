import type { Stylist } from "@/lib/types";

export const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/**
 * Fictional team members for the demo.
 * Portraits use existing editorial images where a suitable one exists; other
 * stylists use a typographic monogram plate (image: ""). No real person is shown.
 */
export const stylists: Stylist[] = [
  {
    id: "sty-elise",
    slug: "elise-marchand",
    name: "Élise Marchand",
    role: "Creative Director",
    bio: "Founder-led artistry with a quiet, architectural approach to cut and colour.",
    longBio:
      "Élise trained in Paris and worked across editorial sets in Milan before opening the atelier. She is known for cuts that move naturally and colour that reads as sunlight rather than technique. Her chair is a lesson in restraint.\n\nShe still takes a small column of clients each week and leads every bridal direction in the house. Consultations with Élise are long by design: she would rather cut less and get it right.",
    image: "/images/editorial/g-quiet-radiance.webp",
    imageAlt: "Editorial beauty portrait in soft natural light",
    specialties: ["Signature cutting", "Couture colour", "Bridal direction"],
    signatureTechniques: [
      "Dry-cut shaping — the cut is checked as it falls, not only when wet",
      "Sunlight colour — tone mapped to skin, not to a swatch chart",
      "Quiet precision — point-cutting for soft, weightless ends",
    ],
    experience:
      "Fourteen years behind the chair, with a decade of editorial and bridal direction across Paris and Milan before founding the atelier.",
    yearsExperience: 14,
    workDays: [2, 3, 4, 5, 6],
    work: [
      {
        image: "/images/editorial/g-silk-cut.webp",
        alt: "Soft natural haircut with movement, editorial close-up",
        title: "Weightless layers",
      },
      {
        image: "/images/editorial/g-quiet-radiance.webp",
        alt: "Calm beauty portrait with glowing skin and soft light",
        title: "Radiance study",
      },
      {
        image: "/images/editorial/g-campaign.webp",
        alt: "Editorial campaign portrait in warm neutral tones",
        title: "Campaign direction",
      },
    ],
    rating: 5.0,
    featured: true,
  },
  {
    id: "sty-theo",
    slug: "theo-laurent",
    name: "Théo Laurent",
    role: "Master Barber",
    bio: "Scissor-led barbering, considered fades and a calm, precise ritual.",
    longBio:
      "Théo brings a tailor's eye to barbering. He works slowly, blends cleanly and treats a beard trim as a small ritual rather than a quick stop. His clients value a line that holds its shape for weeks.\n\nHe trained in traditional barbershops in Lyon and keeps one rule: the cut should look right two weeks later, not only on the day.",
    image: "",
    imageAlt: "",
    specialties: ["Precision barbering", "Beard sculpting", "Scalp rituals"],
    signatureTechniques: [
      "Scissor-over-comb for a softer, natural top line",
      "Freehand neckline blending with no hard edges",
      "Hot-towel and warm-oil beard finish",
    ],
    experience:
      "Ten years in classic barbering, with a following built on clean grow-out lines and unhurried beard work.",
    yearsExperience: 10,
    workDays: [2, 3, 4, 5, 6],
    work: [
      {
        image: "/images/editorial/g-honed-steel.webp",
        alt: "Golden barber scissors and comb resting on a dark stone surface",
        title: "Tailor's tools",
      },
      {
        image: "/images/editorial/g-tools.webp",
        alt: "Brass scissors and comb on a dark marble surface",
        title: "The barber's kit",
      },
      {
        image: "/images/editorial/g-campaign-dark.webp",
        alt: "Moody editorial portrait with deep shadows and warm highlights",
        title: "Noir study",
      },
    ],
    rating: 4.9,
    featured: true,
  },
  {
    id: "sty-amara",
    slug: "amara-ndiaye",
    name: "Amara Ndiaye",
    role: "Colour Specialist",
    bio: "Freehand balayage and colour correction with a painter's patience.",
    longBio:
      "Amara approaches colour as light. She maps each head before a brush touches hair, paints freehand for soft dimension and is trusted with the most delicate corrections. Her glosses are a signature.\n\nShe studied fine art before colour, and it shows in the way she layers tone: a little warmth here, a half-shade of depth there, always in service of the face.",
    image: "/images/editorial/g-gold-bob.webp",
    imageAlt: "Editorial portrait of a woman with a dark bob and golden highlights",
    specialties: ["Balayage", "Colour correction", "Gloss and tone"],
    signatureTechniques: [
      "Freehand balayage painted to the head's fall",
      "Tone-mapping before any colour is mixed",
      "Gloss overlays for depth and mirror shine",
    ],
    experience:
      "Nine years specialising in colour, from gentle sun-lit balayage to complex corrections that other salons refer on.",
    yearsExperience: 9,
    workDays: [2, 3, 4, 5, 6],
    work: [
      {
        image: "/images/editorial/g-gold-bob.webp",
        alt: "Elegant dark bob with golden highlights and a side part",
        title: "Gold ribbon",
      },
      {
        image: "/images/editorial/g-sculpted-line.webp",
        alt: "Sleek bob with warm golden highlights around the face",
        title: "Sculpted highlights",
      },
      {
        image: "/images/editorial/g-honey-gloss.webp",
        alt: "Warm honey-toned waves with soft sheen",
        title: "Honey gloss",
      },
    ],
    rating: 4.9,
    featured: true,
  },
  {
    id: "sty-julien",
    slug: "julien-vasseur",
    name: "Julien Vasseur",
    role: "Senior Stylist",
    bio: "Precision cuts for texture, curl and effortless movement.",
    longBio:
      "Julien has a gift for textured and curly hair. He cuts to let curl breathe, builds shape that survives humidity and finishes with a light touch. He also leads the atelier's silk blow-dry menu.\n\nHe is the stylist to see when a shampoo-and-set has never quite worked and you want a cut that does the work for you.",
    image: "",
    imageAlt: "",
    specialties: ["Precision cutting", "Curl shaping", "Silk blow-dry"],
    signatureTechniques: [
      "Curl-by-curl shaping on dry hair",
      "Weightless texture cut with point-cutting",
      "Silk blow-dry with a glass-like finish",
    ],
    experience:
      "Eight years in cutting led by curl and texture, plus the atelier's silk blow-dry training programme.",
    yearsExperience: 8,
    workDays: [2, 3, 4, 5],
    work: [
      {
        image: "/images/editorial/services-cut.webp",
        alt: "Soft voluminous blow-dry with natural movement",
        title: "Silk movement",
      },
      {
        image: "/images/editorial/g-sunlit-waves.webp",
        alt: "Long sunlit waves with soft shine",
        title: "Sunlit waves",
      },
      {
        image: "/images/editorial/services-treatments.webp",
        alt: "Smooth healthy hair after a treatment, editorial lighting",
        title: "Treatment finish",
      },
    ],
    rating: 4.8,
    featured: false,
  },
  {
    id: "sty-sofia",
    slug: "sofia-ricci",
    name: "Sofia Ricci",
    role: "Ritual & Bridal Stylist",
    bio: "Bridal styling, restorative rituals and a calm, considered finish.",
    longBio:
      "Sofia plans bridal hair like a small production: a trial, a timeline, a calm morning. Her scalp rituals are the quietest hour in the house and the most requested service in winter.\n\nShe also leads the skin and nail rituals, with a slow, careful hand and an eye for the small finishing detail.",
    image: "",
    imageAlt: "",
    specialties: ["Bridal coiffure", "Scalp rituals", "Skin & nail rituals"],
    signatureTechniques: [
      "Bridal timeline — every pin planned before the morning",
      "Scalp pressure-point ritual at the wash basin",
      "Soft chignon and face-framing pin work",
    ],
    experience:
      "Eleven years in bridal styling and beauty rituals, with a calm, organised approach to the most important mornings.",
    yearsExperience: 11,
    workDays: [3, 4, 5, 6],
    work: [
      {
        image: "/images/editorial/g-sunlit-waves.webp",
        alt: "Soft bridal waves in warm sunlight",
        title: "Bridal waves",
      },
      {
        image: "/images/editorial/services-skin.webp",
        alt: "Calm facial ritual with warm lighting",
        title: "Skin ritual",
      },
      {
        image: "/images/editorial/services-nails.webp",
        alt: "Elegant finished nails in a soft neutral tone",
        title: "Finishing detail",
      },
    ],
    rating: 4.9,
    featured: true,
  },
];

export function getStylistBySlug(slug: string) {
  return stylists.find((s) => s.slug === slug);
}

export function getStylistById(id: string) {
  return stylists.find((s) => s.id === id);
}

export function getStylistsByIds(ids: string[]) {
  return ids
    .map((id) => stylists.find((s) => s.id === id))
    .filter((s): s is Stylist => Boolean(s));
}

/** "Tuesday, Wednesday, …" — days the stylist works. */
export function formatWorkDays(stylist: Stylist) {
  return stylist.workDays.map((d) => WEEKDAY_NAMES[d]).join(", ");
}

/** Short "Tue – Sat" style summary of working days. */
export function workDayRange(stylist: Stylist) {
  const short = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const days = [...stylist.workDays].sort((a, b) => a - b);
  if (days.length === 0) return "By appointment";
  if (days.length === 1) return short[days[0]];
  const consecutive = days.every((d, i) => i === 0 || d === days[i - 1] + 1);
  if (consecutive) return `${short[days[0]]} – ${short[days[days.length - 1]]}`;
  return days.map((d) => short[d]).join(", ");
}
