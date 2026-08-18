import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Salon Dashboard — NAVAFIED",
  description: "Manage your salon or spa listings, services, and incoming bookings on NAVAFIED.",
};

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <DashboardView />
    </main>
  );
}
