"use client";

export interface StoredBooking {
  id: string;
  salonName: string;
  salonSlug: string;
  services: { name: string; price: number }[];
  date: string;
  time: string;
  total: number;
  paymentMethod: string;
  createdAt: string;
}

const KEY = "navafied.demo-bookings";

export function getBookings(): StoredBooking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addBooking(booking: Omit<StoredBooking, "id" | "createdAt">) {
  const existing = getBookings();
  const record: StoredBooking = {
    ...booking,
    id: `${booking.salonSlug}-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  const next = [record, ...existing];
  window.localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("navafied-bookings-updated"));
}
