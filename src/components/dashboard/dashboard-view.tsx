"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CalendarCheck,
  Plus,
  Sparkles,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { useAuth } from "@/lib/auth-context";
import { SALONS } from "@/lib/data";

const STATS = [
  { label: "Upcoming bookings", value: "18", icon: CalendarCheck },
  { label: "This month's revenue", value: "₱42,300", icon: Wallet },
  { label: "Average rating", value: "4.8", icon: Star },
  { label: "Profile views (30d)", value: "1,204", icon: TrendingUp },
];

const RECENT_BOOKINGS = [
  { client: "Anna Reyes", service: "Gel Manicure", date: "Aug 18, 10:00 AM", status: "Confirmed" },
  { client: "Miguel Cruz", service: "Signature Fade", date: "Aug 18, 2:00 PM", status: "Confirmed" },
  { client: "Jasmine Tan", service: "HydraFacial", date: "Aug 19, 11:00 AM", status: "Pending" },
  { client: "Paolo Ramos", service: "Hot Stone Therapy", date: "Aug 20, 3:00 PM", status: "Confirmed" },
];

export function DashboardView() {
  const { user } = useAuth();
  const [listings] = useState(SALONS.slice(0, 2));

  if (!user) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Sparkles className="size-5" />
        </div>
        <h1 className="mt-4 font-serif text-2xl font-normal text-foreground">
          Sign in to manage your business
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create and manage your salon or spa listings after signing in.
        </p>
        <SignInDialog trigger={<Button className="mt-6">Sign In</Button>} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-light text-foreground">Business Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your listings, services, and incoming bookings.
          </p>
        </div>
        <Button>
          <Plus className="size-4" />
          Add Listing
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
                <Icon className="size-4 text-primary" />
              </div>
              <p className="mt-3 font-serif text-2xl font-normal text-foreground">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-serif text-xl font-normal text-foreground">Recent bookings</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-secondary/50 text-left text-xs text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Client</th>
                  <th className="px-4 py-3 font-medium">Service</th>
                  <th className="hidden px-4 py-3 font-medium sm:table-cell">Date</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {RECENT_BOOKINGS.map((b) => (
                  <tr key={b.client}>
                    <td className="px-4 py-3 font-medium text-foreground">{b.client}</td>
                    <td className="px-4 py-3 text-muted-foreground">{b.service}</td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                      {b.date}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={b.status === "Confirmed" ? "default" : "secondary"}>
                        {b.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-xl font-normal text-foreground">Your listings</h2>
          <div className="mt-4 flex flex-col gap-3">
            {listings.map((salon) => (
              <div
                key={salon.id}
                className="flex items-center gap-3 rounded-2xl border border-border p-3"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image src={salon.image} alt={salon.name} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{salon.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {salon.city} &middot; {salon.services.length} services
                  </p>
                </div>
                <Badge variant="secondary" className="ml-auto shrink-0">
                  Live
                </Badge>
              </div>
            ))}
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-border p-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted"
            >
              <Plus className="size-4" />
              Add another listing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
