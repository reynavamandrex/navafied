import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SalonCard } from "@/components/salon/salon-card";
import { SALONS } from "@/lib/data";

export function FeaturedSalons() {
  const featured = SALONS.filter((s) => s.featured).slice(0, 4);

  return (
    <section aria-label="Featured salons" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium tracking-wider text-primary uppercase">
            Handpicked for you
          </p>
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            Featured this week
          </h2>
        </div>
        <Link
          href="/explore"
          className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          View all salons
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((salon) => (
          <SalonCard key={salon.id} salon={salon} />
        ))}
      </div>
    </section>
  );
}
