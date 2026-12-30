/**
 * Working placeholders for the demo brand.
 * The commercial brand name is NOT finalized. Change it here only.
 */
export const siteConfig = {
  name: "Maison Salon",
  shortName: "Maison",
  descriptor: "Salon & Atelier",
  tagline: "The art of the unhurried transformation.",
  description:
    "A fictional ultra-luxury unisex salon experience. A CORETiX Solutions portfolio demonstration.",
  url: "http://localhost:3000",
  company: "CORETiX Solutions",
  copyrightYear: 2026,
  demoNotice:
    "Portfolio demonstration. All names, prices, reviews and bookings are fictional sample data.",
  location: {
    line1: "14 Rue des Ateliers",
    line2: "Quartier Saint-Aubin",
    city: "Aurelienne",
    country: "France (fictional address)",
  },
  contact: {
    phone: "+33 1 84 00 00 00",
    email: "bonjour@maisonsalon.demo",
    hours: [
      { days: "Tuesday — Friday", time: "09:00 — 19:00" },
      { days: "Saturday", time: "09:00 — 17:00" },
      { days: "Sunday — Monday", time: "Closed" },
    ],
  },
  social: [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
  ],
} as const;
