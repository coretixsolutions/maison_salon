import type { Service, ServiceCategory } from "@/lib/types";
import { SERVICE_CATEGORIES } from "@/lib/types";

/**
 * Fictional sample services. Prices and durations are demo values, not real
 * commercial pricing. Images are replaceable sample art direction.
 */
export const services: Service[] = [
  {
    id: "svc-signature-cut",
    slug: "signature-cut-and-styling",
    name: "Signature Cut & Styling",
    category: "Haircuts & Styling",
    tagline: "A cut shaped around bone structure, movement and light.",
    description:
      "A private consultation, precision cut and editorial finish by a senior stylist.",
    longDescription:
      "Begin with an unhurried consultation over tea. Your stylist studies hair density, growth pattern and the way you live, then cuts dry and wet to build a shape that falls into place on its own. The session closes with a silk blow-dry and a short lesson on styling at home.",
    durationMin: 75,
    priceFrom: 120,
    image: "/images/editorial/g-silk-cut.webp",
    highlights: ["Private consultation", "Dry and wet precision cut", "Silk blow-dry finish"],
    benefits: [
      "A shape built for your real morning routine, not for the salon chair",
      "Dry cutting to check how the hair actually falls",
      "A short styling lesson so the finish repeats at home",
    ],
    stylistIds: ["sty-elise", "sty-julien", "sty-sofia"],
    featured: true,
  },
  {
    id: "svc-barber-cut",
    slug: "precision-barber-cut",
    name: "Precision Barber Cut",
    category: "Men's Grooming",
    tagline: "Architectural lines with a soft, natural finish.",
    description: "A tailored cut for short to medium hair, finished with hot towel and tonic.",
    longDescription:
      "A measured barbering service for anyone who wears their hair short. Your barber works section by section with scissors and clipper, blends the neckline and sideburns cleanly, and finishes with a hot towel, cold rinse and a light tonic.",
    durationMin: 45,
    priceFrom: 65,
    image: "/images/editorial/services-grooming.webp",
    highlights: ["Scissor and clipper work", "Hot towel finish", "Neckline detail"],
    benefits: [
      "Clean grow-out lines that hold their shape for weeks",
      "Scissor-over-comb control for a softer, natural top",
      "Warm towel and tonic to close the service",
    ],
    stylistIds: ["sty-theo", "sty-julien"],
    featured: true,
  },
  {
    id: "svc-couture-colour",
    slug: "couture-colour",
    name: "Couture Colour",
    category: "Hair Colour",
    tagline: "Depth, dimension and tone, painted by hand.",
    description: "A full colour service designed shade by shade for your complexion.",
    longDescription:
      "Couture Colour is a bespoke full-service colour. Your colourist maps tone and depth against your skin and wardrobe, mixes the shade for the day, and applies it in fine sections. The service includes a bond-building treatment and a tailored gloss.",
    durationMin: 150,
    priceFrom: 240,
    image: "/images/editorial/g-champagne-ribbons.webp",
    highlights: ["Skin-tone matching", "Bond-building care", "Tailored gloss"],
    benefits: [
      "A shade mixed for your skin and wardrobe, never from a chart",
      "Fine sectioning for an even, believable result",
      "Bond care and a gloss included to protect the finish",
    ],
    stylistIds: ["sty-amara", "sty-elise"],
    featured: true,
  },
  {
    id: "svc-balayage",
    slug: "balayage-illumination",
    name: "Balayage Illumination",
    category: "Hair Colour",
    tagline: "Sun-lit ribbons, painted freehand for a lived-in glow.",
    description: "Freehand painted highlights for soft grow-out and luminous dimension.",
    longDescription:
      "Hand-painted balayage that lifts the face with ribbons of light. Your colourist paints freehand from the mid-lengths to the ends, then tones to your chosen finish. The grow-out is gentle and the upkeep is minimal.",
    durationMin: 180,
    priceFrom: 290,
    image: "/images/editorial/g-honey-gloss.webp",
    highlights: ["Freehand painting", "Custom toner", "Low-maintenance grow-out"],
    benefits: [
      "Light placed where your face catches the sun",
      "A soft grow-out that never shows a hard line",
      "Toned to a finish you can keep with one visit a season",
    ],
    stylistIds: ["sty-amara"],
    featured: true,
  },
  {
    id: "svc-gloss-tone",
    slug: "ritual-gloss-and-tone",
    name: "Ritual Gloss & Tone",
    category: "Hair Colour",
    tagline: "A mirror finish in under an hour.",
    description: "A quick gloss, toner refresh and shine ritual between colour visits.",
    longDescription:
      "A reset for colour between full appointments. We tone, seal the cuticle and add a mirror gloss for shine, softness and depth. Ideal before an event or after a long summer.",
    durationMin: 60,
    priceFrom: 95,
    image: "/images/editorial/g-gold-bob.webp",
    highlights: ["Tone refresh", "Mirror shine", "Under an hour"],
    benefits: [
      "Refreshes fade between colour appointments",
      "Seals the cuticle for shine and a smoother feel",
      "Fits into a lunch break",
    ],
    stylistIds: ["sty-amara", "sty-julien"],
    featured: false,
  },
  {
    id: "svc-keratin",
    slug: "keratin-atelier-treatment",
    name: "Keratin Atelier Treatment",
    category: "Hair Treatments",
    tagline: "Smoother hair for months, without the stiffness.",
    description: "A smoothing treatment for frizz, humidity and daily styling time.",
    longDescription:
      "A formaldehyde-free smoothing service that softens frizz while keeping natural movement. We assess your hair first, then apply a sealing treatment and finish with a sleek blow-dry. Results last eight to twelve weeks.",
    durationMin: 90,
    priceFrom: 160,
    image: "/images/editorial/services-treatments.webp",
    highlights: ["Formaldehyde-free", "8–12 week result", "Humidity protection"],
    benefits: [
      "Less frizz in humid weather and shorter styling time",
      "Natural movement kept, with none of the stiffness",
      "An assessment first, so the treatment suits your hair",
    ],
    stylistIds: ["sty-elise", "sty-julien"],
    featured: false,
  },
  {
    id: "svc-bridal",
    slug: "bridal-coiffure",
    name: "Bridal Coiffure",
    category: "Special Occasion",
    tagline: "A trial, a timeline and a calm morning.",
    description: "A complete bridal styling service with trial session and wedding-day plan.",
    longDescription:
      "From soft waves to sculpted chignons, this service includes a private trial, a written styling timeline and a wedding-morning appointment. We plan for photography, weather and a long day so you can simply enjoy it.",
    durationMin: 120,
    priceFrom: 350,
    image: "/images/editorial/g-sunlit-waves.webp",
    highlights: ["Private trial", "Wedding-day timeline", "On-location notes"],
    benefits: [
      "A private trial to agree the look before the day",
      "A written timeline that keeps the morning calm",
      "Notes for photography, weather and a long celebration",
    ],
    stylistIds: ["sty-sofia", "sty-elise"],
    featured: true,
  },
  {
    id: "svc-beard",
    slug: "beard-sculpt-and-hot-towel",
    name: "Beard Sculpt & Hot Towel",
    category: "Men's Grooming",
    tagline: "A defined line, a warm towel, a slower pace.",
    description: "A shaping and conditioning service for beards of any length.",
    longDescription:
      "A barber shapes the cheek line and neckline, trims to length and softens the hair with warm oil. A hot towel and cold finish seal the ritual. You leave with a sharp line and a plan for home care.",
    durationMin: 40,
    priceFrom: 55,
    image: "/images/editorial/g-honed-steel.webp",
    highlights: ["Cheek and neckline shaping", "Warm oil and hot towel", "Home-care advice"],
    benefits: [
      "A clean cheek and neck line that suits your face",
      "Warm oil and a hot towel to soften the hair",
      "Simple home-care advice for between visits",
    ],
    stylistIds: ["sty-theo"],
    featured: false,
  },
  {
    id: "svc-scalp",
    slug: "scalp-detox-ritual",
    name: "Scalp Detox Ritual",
    category: "Hair Treatments",
    tagline: "A quiet reset for scalp and mind.",
    description: "A deep cleanse, massage and treatment for tired scalps.",
    longDescription:
      "A slow ritual that begins with a scalp analysis. We work through an exfoliating cleanse, a mineral mask and a long pressure-point massage at the wash basin. Ideal for city skin, stress and product build-up.",
    durationMin: 50,
    priceFrom: 85,
    image: "/images/editorial/g-tools.webp",
    highlights: ["Scalp analysis", "Mineral mask", "Pressure-point massage"],
    benefits: [
      "A scalp analysis before anything touches your hair",
      "A mineral mask and long pressure-point massage to release tension",
      "A calm reset for a tired or stressed scalp",
    ],
    stylistIds: ["sty-sofia", "sty-theo"],
    featured: false,
  },
  {
    id: "svc-blowdry",
    slug: "silk-blow-dry",
    name: "Silk Blow-Dry",
    category: "Haircuts & Styling",
    tagline: "A weightless finish with glass-like shine.",
    description: "A wash, treatment and smooth blow-dry for every hair type.",
    longDescription:
      "A classic blow-dry lifted with a treatment mist. Your stylist works with your natural texture to build body, smooth the cuticle and finish with a light oil for shine.",
    durationMin: 45,
    priceFrom: 70,
    image: "/images/editorial/services-cut.webp",
    highlights: ["Wash and treatment", "Smooth finish", "Lightweight products"],
    benefits: [
      "Body and movement built around your natural texture",
      "A treatment mist and light oil for shine without weight",
      "A dependable finish before an evening out",
    ],
    stylistIds: ["sty-julien", "sty-sofia", "sty-elise"],
    featured: false,
  },
  {
    id: "svc-glow-facial",
    slug: "atelier-glow-facial",
    name: "Atelier Glow Facial",
    category: "Skin & Beauty",
    tagline: "Calm skin, worked slowly with warm hands.",
    description: "A full facial ritual with cleanse, exfoliation, massage and mask.",
    longDescription:
      "A quiet hour for the skin. We begin with a gentle double cleanse, follow with a soft exfoliation and a long facial massage, then finish with a mask chosen for your skin on the day. You leave rested, not covered.",
    durationMin: 60,
    priceFrom: 110,
    image: "/images/editorial/services-skin.webp",
    highlights: ["Double cleanse", "Facial massage", "Tailored mask"],
    benefits: [
      "Skin that looks rested and comfortable, not overloaded",
      "A long facial massage that releases tension in the jaw",
      "A mask chosen for your skin on the day",
    ],
    stylistIds: ["sty-sofia"],
    featured: false,
  },
  {
    id: "svc-express-facial",
    slug: "express-radiance-ritual",
    name: "Express Radiance Ritual",
    category: "Skin & Beauty",
    tagline: "Half an hour to a fresher face.",
    description: "A short cleanse, exfoliation and hydration ritual before a special evening.",
    longDescription:
      "A short reset for tired skin before a dinner or an event. A quick cleanse and exfoliation, a cooling mask and a light moisturising finish. No downtime and no fuss.",
    durationMin: 30,
    priceFrom: 65,
    image: "/images/editorial/g-quiet-radiance.webp",
    highlights: ["Quick cleanse and exfoliation", "Cooling mask", "Event-ready finish"],
    benefits: [
      "A fresher, smoother face in half an hour",
      "Easy to pair with a blow-dry or a gloss",
      "No downtime before an evening out",
    ],
    stylistIds: ["sty-sofia"],
    featured: false,
  },
  {
    id: "svc-manicure",
    slug: "signature-manicure",
    name: "Signature Manicure",
    category: "Nails",
    tagline: "The last quiet detail, finished by hand.",
    description: "Shaping, cuticle care and a polished finish in a restrained tone.",
    longDescription:
      "A precise manicure with shaping, cuticle care, a warm hand massage and a polish in a quiet, wearable tone. Every detail is checked by hand before you leave.",
    durationMin: 45,
    priceFrom: 55,
    image: "/images/editorial/services-nails.webp",
    highlights: ["Shaping and cuticle care", "Warm hand massage", "Wearable polish tones"],
    benefits: [
      "A clean, natural shape that suits your hands",
      "A warm hand massage to finish the service",
      "Restrained polish tones that wear well every day",
    ],
    stylistIds: ["sty-sofia"],
    featured: false,
  },
  {
    id: "svc-pedicure",
    slug: "finishing-pedicure",
    name: "Finishing Pedicure",
    category: "Nails",
    tagline: "A slow soak, a careful finish.",
    description: "A warm soak, gentle exfoliation and a polished finish for the feet.",
    longDescription:
      "A comforting pedicure with a warm soak, gentle exfoliation, nail shaping and a light massage. Finished with a polish in a tone you choose.",
    durationMin: 60,
    priceFrom: 75,
    image: "/images/editorial/g-finishing-touch.webp",
    highlights: ["Warm soak", "Gentle exfoliation", "Light massage"],
    benefits: [
      "Tired feet softened and refreshed",
      "A careful shape and tidy cuticles",
      "A calm end to a longer appointment",
    ],
    stylistIds: ["sty-sofia"],
    featured: false,
  },
];

export const serviceCategories: Array<"All" | ServiceCategory> = ["All", ...SERVICE_CATEGORIES];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceById(id: string) {
  return services.find((s) => s.id === id);
}

export function getServicesByIds(ids: string[]) {
  return ids
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is Service => Boolean(s));
}

/** Services a stylist can perform. */
export function getServicesForStylist(stylistId: string) {
  return services.filter((s) => s.stylistIds.includes(stylistId));
}

/** Services in the same category, excluding the given one. */
export function getRelatedServices(service: Service, limit = 3) {
  return services
    .filter((s) => s.id !== service.id && s.category === service.category)
    .slice(0, limit);
}
