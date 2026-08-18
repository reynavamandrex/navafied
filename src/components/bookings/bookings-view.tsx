"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarX2, Clock, MapPin, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { useAuth } from "@/lib/auth-context";
import { getBookings, type StoredBooking } from "@/lib/bookings-store";

export function BookingsView() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<StoredBooking[]>([]);

  useEffect(() => {
    function refresh() {
      setBookings(getBookings());
    }
    refresh();
    window.addEventListener("navafied-bookings-updated", refresh);
    return () => window.removeEventListener("navafied-bookings-updated", refresh);
  }, []);

  if (!user) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Sparkles className="size-5" />
        </div>
        <h1 className="mt-4 font-serif text-2xl font-normal text-foreground">
          Sign in to see your bookings
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your upcoming and past appointments will show up here.
        </p>
        <SignInDialog trigger={<Button className="mt-6">Sign In</Button>} />
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <CalendarX2 className="size-5" />
        </div>
        <h1 className="mt-4 font-serif text-2xl font-normal text-foreground">
          No bookings yet
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          When you book a salon or spa, it&rsquo;ll show up here.
        </p>
        <Button className="mt-6" render={<Link href="/explore" />} nativeButton={false}>
          Explore salons
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-foreground">My Bookings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Appointments booked through this browser.
      </p>

      <div className="mt-8 grid gap-4">
        {bookings.map((b) => (
          <div key={b.id} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Link
                  href={`/salon/${b.salonSlug}`}
                  className="font-serif text-lg text-foreground hover:underline"
                >
                  {b.salonName}
                </Link>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="size-3.5" />
                  {new Date(b.date).toLocaleDateString("en-PH", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  at {b.time}
                </p>
              </div>
              <Badge>Confirmed</Badge>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {b.services.map((s) => (
                <li
                  key={s.name}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {s.name}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="size-3.5" />
                {b.paymentMethod}
              </span>
              <span className="font-medium text-foreground">₱{b.total.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
