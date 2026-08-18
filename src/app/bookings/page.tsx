import type { Metadata } from "next";
import { BookingsView } from "@/components/bookings/bookings-view";

export const metadata: Metadata = {
  title: "My Bookings — NAVAFIED",
};

export default function BookingsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <BookingsView />
    </main>
  );
}
