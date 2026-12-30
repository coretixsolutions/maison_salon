import { siteConfig } from "@/lib/site-config";

export interface HeadlineSegment {
  text: string;
  italic?: boolean;
}

export interface HeroScene {
  id: "space" | "craft" | "transformation" | "invitation";
  number: string;
  chapter: string;
  /** Display headline, split into segments so one word can be italic. */
  headline: HeadlineSegment[];
  body: string;
  image: string;
  /** Optional portrait crop for small screens. */
  mobileImage?: string;
  video?: { desktop: string; mobile: string; desktopWebm?: string; mobileWebm?: string };
  poster?: string;
  align: "left" | "right" | "center";
  objectPosition?: string;
}

/**
 * Cinematic intro copy. Duration is tuned to land inside the 2–3 second target.
 * The wordmark comes from siteConfig.name (placeholder brand).
 */
export const introContent = {
  wordmark: siteConfig.name,
  descriptor: siteConfig.descriptor,
  statement: "A quieter kind of luxury. An hour that belongs to you.",
  /** Time the sequence holds before it dissolves, in seconds. */
  holdSeconds: 2.35,
  exitSeconds: 0.65,
  skipLabel: "Skip intro",
} as const;

/**
 * The four hero chapters. Media lives in /public:
 *  - images at 1392x752 (portrait 752x1392 for scene 1 mobile)
 *  - loop videos: hero-desktop.mp4 (1600x900) and hero-mobile.mp4 (720x1280)
 * Replace these paths to swap footage; the art direction tokens stay the same.
 */
export const heroScenes: HeroScene[] = [
  {
    id: "space",
    number: "01",
    chapter: "The Space",
    headline: [
      { text: "A room that asks you to" },
      { text: "slow down.", italic: true },
    ],
    body: "Arched windows, honed marble and warm brass. A private atelier on a quiet street, built for one guest at a time.",
    image: "/images/hero/space.webp",
    mobileImage: "/images/hero/space-portrait.webp",
    video: {
      desktop: "/videos/hero-desktop.mp4",
      mobile: "/videos/hero-mobile.mp4",
      desktopWebm: "/videos/hero-desktop.webm",
      mobileWebm: "/videos/hero-mobile.webm",
    },
    poster: "/images/hero/space.webp",
    align: "left",
    objectPosition: "center",
  },
  {
    id: "craft",
    number: "02",
    chapter: "The Craft",
    headline: [{ text: "Every detail," }, { text: "by hand.", italic: true }],
    body: "Antique shears, a brass comb, a steady hand. Every cut, colour and finish is composed for you alone, in the quiet of the atelier.",
    image: "/images/hero/craft.webp",
    align: "right",
    objectPosition: "center",
  },
  {
    id: "transformation",
    number: "03",
    chapter: "The Transformation",
    headline: [{ text: "You, in your" }, { text: "own light.", italic: true }],
    body: "The mirror is the quiet reward. Colour that reads like sunlight, movement that falls into place without effort.",
    image: "/images/hero/transformation.webp",
    align: "left",
    objectPosition: "center",
  },
  {
    id: "invitation",
    number: "04",
    chapter: "The Invitation",
    headline: [{ text: "Your hour at the" }, { text: "atelier.", italic: true }],
    body: "Choose your service, your stylist or simply the first free pair of hands. We will hold the room for you.",
    image: "/images/hero/invitation.webp",
    align: "center",
    objectPosition: "center",
  },
];
