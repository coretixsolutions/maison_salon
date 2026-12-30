import type { Booking, Customer } from "@/lib/types";
import { addDays, toISODate } from "@/lib/utils";

/** Deterministic reference codes keep the seed safe for server prerender. */
const SEED_REFS = [
  "K7M2QA", "P4X9RB", "T8N3WC", "H2D6YE", "V5J8ZF", "B9L4SG", "R3C7UH", "W6F2VI",
  "N8K5XJ", "Q2P9AL", "Y7M3BD", "E4T6CN", "G9H2DR", "S5W8FK", "U3Z7GM", "A6Q4HN",
  "C8J5KP", "L2V9NR",
];

/**
 * Seed bookings are built relative to "today" so the demo always looks alive.
 * All names, emails and telephone numbers are fictional.
 */
export function createSeedCustomers(today: Date): Customer[] {
  const created = (daysAgo: number) => toISODate(addDays(today, -daysAgo));
  return [
    { id: "cus-camille", name: "Camille Rousseau", email: "camille.rousseau@example.com", phone: "+33 6 12 00 00 01", notes: "Prefers morning appointments.", createdAt: created(120) },
    { id: "cus-noah", name: "Noah Bennett", email: "noah.bennett@example.com", phone: "+33 6 12 00 00 02", notes: "Skin fade, scissor top.", createdAt: created(96) },
    { id: "cus-ines", name: "Inès Toussaint", email: "ines.toussaint@example.com", phone: "+33 6 12 00 00 03", createdAt: created(88) },
    { id: "cus-lucas", name: "Lucas Delacroix", email: "lucas.delacroix@example.com", phone: "+33 6 12 00 00 04", createdAt: created(64) },
    { id: "cus-marion", name: "Marion Castellane", email: "marion.castellane@example.com", phone: "+33 6 12 00 00 05", notes: "Sensitive scalp.", createdAt: created(51) },
    { id: "cus-juliette", name: "Juliette Moreau", email: "juliette.moreau@example.com", phone: "+33 6 12 00 00 06", notes: "Bridal client, wedding in spring.", createdAt: created(40) },
    { id: "cus-adrien", name: "Adrien Lefèvre", email: "adrien.lefevre@example.com", phone: "+33 6 12 00 00 07", createdAt: created(22) },
    { id: "cus-sarah", name: "Sarah Lindqvist", email: "sarah.lindqvist@example.com", phone: "+33 6 12 00 00 08", createdAt: created(9) },
  ];
}

interface SeedBookingInput {
  customerIndex: number;
  serviceIds: string[];
  stylistId: string;
  dayOffset: number;
  time: string;
  durationMin: number;
  totalPrice: number;
  status: Booking["status"];
  notes?: string;
}

function nextOpenDate(today: Date, dayOffset: number) {
  return toISODate(addDays(today, dayOffset));
}

export function createSeedBookings(today: Date, customers: Customer[]): Booking[] {
  // Offsets are chosen on open days (Tue–Sat). The resolver below shifts a
  // closed-day offset forward to the next open day so the seed stays valid.
  const shiftToOpen = (date: Date) => {
    const d = new Date(date);
    let guard = 0;
    while ((d.getDay() === 0 || d.getDay() === 1) && guard < 7) {
      d.setDate(d.getDate() + 1);
      guard++;
    }
    return d;
  };

  const rows: SeedBookingInput[] = [
    { customerIndex: 0, serviceIds: ["svc-signature-cut"], stylistId: "sty-elise", dayOffset: -6, time: "10:00", durationMin: 75, totalPrice: 120, status: "completed" },
    { customerIndex: 1, serviceIds: ["svc-barber-cut"], stylistId: "sty-theo", dayOffset: -5, time: "14:00", durationMin: 45, totalPrice: 65, status: "completed" },
    { customerIndex: 2, serviceIds: ["svc-balayage"], stylistId: "sty-amara", dayOffset: -3, time: "10:00", durationMin: 180, totalPrice: 290, status: "completed" },
    { customerIndex: 3, serviceIds: ["svc-blowdry"], stylistId: "sty-julien", dayOffset: -2, time: "16:00", durationMin: 45, totalPrice: 70, status: "completed" },
    { customerIndex: 4, serviceIds: ["svc-scalp"], stylistId: "sty-sofia", dayOffset: -1, time: "11:00", durationMin: 50, totalPrice: 85, status: "completed" },
    { customerIndex: 5, serviceIds: ["svc-bridal"], stylistId: "sty-sofia", dayOffset: 0, time: "10:00", durationMin: 120, totalPrice: 350, status: "confirmed", notes: "Trial session before the spring wedding." },
    { customerIndex: 6, serviceIds: ["svc-barber-cut", "svc-beard"], stylistId: "sty-theo", dayOffset: 0, time: "15:00", durationMin: 85, totalPrice: 120, status: "confirmed" },
    { customerIndex: 7, serviceIds: ["svc-gloss-tone"], stylistId: "sty-amara", dayOffset: 1, time: "11:30", durationMin: 60, totalPrice: 95, status: "confirmed" },
    { customerIndex: 0, serviceIds: ["svc-keratin"], stylistId: "sty-elise", dayOffset: 2, time: "13:00", durationMin: 90, totalPrice: 160, status: "confirmed" },
    { customerIndex: 1, serviceIds: ["svc-beard"], stylistId: "sty-theo", dayOffset: 3, time: "16:00", durationMin: 40, totalPrice: 55, status: "pending" },
    { customerIndex: 2, serviceIds: ["svc-couture-colour"], stylistId: "sty-amara", dayOffset: 4, time: "09:30", durationMin: 150, totalPrice: 240, status: "confirmed" },
    { customerIndex: 3, serviceIds: ["svc-signature-cut"], stylistId: "sty-julien", dayOffset: 5, time: "11:00", durationMin: 75, totalPrice: 120, status: "confirmed" },
    { customerIndex: 4, serviceIds: ["svc-blowdry"], stylistId: "sty-sofia", dayOffset: 6, time: "10:30", durationMin: 45, totalPrice: 70, status: "confirmed" },
    { customerIndex: 5, serviceIds: ["svc-gloss-tone"], stylistId: "sty-julien", dayOffset: 8, time: "15:00", durationMin: 60, totalPrice: 95, status: "cancelled", notes: "Client rescheduled by phone." },
    { customerIndex: 6, serviceIds: ["svc-signature-cut"], stylistId: "sty-elise", dayOffset: 9, time: "14:00", durationMin: 75, totalPrice: 120, status: "confirmed" },
    { customerIndex: 7, serviceIds: ["svc-balayage"], stylistId: "sty-amara", dayOffset: 11, time: "10:00", durationMin: 180, totalPrice: 290, status: "confirmed" },
    { customerIndex: 0, serviceIds: ["svc-scalp"], stylistId: "sty-sofia", dayOffset: -12, time: "12:00", durationMin: 50, totalPrice: 85, status: "cancelled" },
    { customerIndex: 1, serviceIds: ["svc-barber-cut"], stylistId: "sty-theo", dayOffset: -19, time: "10:30", durationMin: 45, totalPrice: 65, status: "completed" },
  ];

  return rows.map((row, index) => {
    const date = shiftToOpen(addDays(today, row.dayOffset));
    const c = customers[row.customerIndex];
    return {
      id: `bkg-seed-${String(index + 1).padStart(2, "0")}`,
      reference: `MS-${SEED_REFS[index % SEED_REFS.length]}`,
      customer: { name: c.name, email: c.email, phone: c.phone },
      serviceIds: row.serviceIds,
      stylistId: row.stylistId,
      date: nextOpenDate(date, 0),
      time: row.time,
      durationMin: row.durationMin,
      totalPrice: row.totalPrice,
      status: row.status,
      notes: row.notes,
      createdAt: toISODate(addDays(date, -(3 + (index % 5)))),
    } satisfies Booking;
  });
}
