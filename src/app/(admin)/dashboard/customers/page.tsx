import type { Metadata } from "next";
import { CustomersView } from "@/components/dashboard/customers-view";

export const metadata: Metadata = { title: "Customers" };

export const instant = false;

export default function CustomersPage() {
  return <CustomersView />;
}