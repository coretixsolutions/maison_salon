import type { ServiceAddOn } from "@/lib/types";

/**
 * Optional add-ons (fictional sample data). `appliesTo` lists the service ids
 * that can take the add-on; "all" means every service. The booking engine
 * rejects add-ons that are not compatible with the chosen services.
 */
export const addOns: ServiceAddOn[] = [
  {
    id: "add-scalp-massage",
    name: "Scalp massage",
    description: "Ten unhurried minutes of pressure-point massage at the basin.",
    durationMin: 10,
    price: 20,
    appliesTo: "all",
  },
  {
    id: "add-bond-builder",
    name: "Bond-building treatment",
    description: "A strengthening serum worked through the mid-lengths and ends.",
    durationMin: 15,
    price: 25,
    appliesTo: ["svc-couture-colour", "svc-balayage", "svc-gloss-tone", "svc-keratin"],
  },
  {
    id: "add-mirror-gloss",
    name: "Mirror gloss finish",
    description: "A clear, light-reflecting glaze for shine and softness.",
    durationMin: 10,
    price: 20,
    appliesTo: [
      "svc-signature-cut",
      "svc-blowdry",
      "svc-couture-colour",
      "svc-balayage",
      "svc-bridal",
    ],
  },
  {
    id: "add-hot-towel",
    name: "Hot towel ritual",
    description: "Warm eucalyptus towel and a cold finish after the cut.",
    durationMin: 10,
    price: 15,
    appliesTo: ["svc-barber-cut", "svc-beard", "svc-scalp"],
  },
  {
    id: "add-event-finish",
    name: "Event styling finish",
    description: "A polished wave or chignon for an evening out.",
    durationMin: 20,
    price: 35,
    appliesTo: ["svc-signature-cut", "svc-blowdry", "svc-bridal", "svc-blowdry"],
  },
  {
    id: "add-eye-contour",
    name: "Eye contour treatment",
    description: "Cooling gel pads and a light lymphatic massage.",
    durationMin: 15,
    price: 20,
    appliesTo: ["svc-glow-facial", "svc-express-facial"],
  },
  {
    id: "add-cuticle-oil",
    name: "Cuticle oil ritual",
    description: "Warm oil and a hand massage to finish the nails.",
    durationMin: 10,
    price: 12,
    appliesTo: ["svc-manicure", "svc-pedicure"],
  },
];

export function getAddOnById(id: string) {
  return addOns.find((a) => a.id === id);
}

/** Add-ons that can be attached to at least one of the given services. */
export function getCompatibleAddOns(serviceIds: string[]) {
  return addOns.filter((addOn) =>
    serviceIds.some(
      (id) => addOn.appliesTo === "all" || (addOn.appliesTo as string[]).includes(id),
    ),
  );
}
