import type { DashboardRole } from "@/lib/types";

export type Capability =
  | "settings"
  | "catalogEdit"
  | "availabilityEdit"
  | "appointmentsEdit"
  | "customersView"
  | "reviewsEdit"
  | "galleryEdit"
  | "analytics";

export const ROLE_INFO: Record<DashboardRole, { label: string; name: string; summary: string }> = {
  owner: {
    label: "Owner",
    name: "Élise Marchand",
    summary: "Full access: appointments, catalog, staff, availability, settings and analytics.",
  },
  manager: {
    label: "Manager",
    name: "Margaux Delcourt",
    summary: "Day-to-day operations, catalog and availability. Settings are read-only.",
  },
  stylist: {
    label: "Stylist",
    name: "Théo Laurent",
    summary: "Calendar, appointments and customers. Catalog and settings are read-only.",
  },
};

const MATRIX: Record<Capability, DashboardRole[]> = {
  settings: ["owner"],
  catalogEdit: ["owner", "manager"],
  availabilityEdit: ["owner", "manager"],
  appointmentsEdit: ["owner", "manager", "stylist"],
  customersView: ["owner", "manager", "stylist"],
  reviewsEdit: ["owner", "manager"],
  galleryEdit: ["owner", "manager"],
  analytics: ["owner", "manager"],
};

export function can(role: DashboardRole | null, capability: Capability) {
  if (!role) return false;
  return MATRIX[capability].includes(role);
}

export const DEMO_ROLES: DashboardRole[] = ["owner", "manager", "stylist"];
