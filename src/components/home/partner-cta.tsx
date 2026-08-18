import Link from "next/link";
import { ArrowRight, TrendingUp, CalendarClock, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

const PERKS = [
  { icon: TrendingUp, text: "Reach thousands of new clients searching nearby" },
  { icon: CalendarClock, text: "Cut no-shows with instant, confirmed bookings" },
  { icon: Wallet, text: "Free to list — pay nothing until you get booked" },
];

export function PartnerCta() {
  return (
    <section aria-label="Become a partner" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-primary-foreground sm:px-16">
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-16 size-72 rounded-full bg-white/5 blur-2xl"
          aria-hidden
        />
        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="max-w-lg font-serif text-3xl font-light sm:text-4xl">
              Partner with NAVAFIED
            </h2>
            <p className="mt-4 max-w-md text-primary-foreground/80">
              Grow your salon or spa with the Philippines&rsquo; leading beauty
              booking platform. Free to list, easy to manage.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="mt-8 h-11 px-6 text-sm"
              nativeButton={false}
              render={<Link href="/partners" />}
            >
              Become a Partner
              <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>

          <ul className="grid gap-4">
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <li key={perk.text} className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon className="size-4" />
                  </span>
                  <span className="pt-1.5 text-sm leading-relaxed text-primary-foreground/90">
                    {perk.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
