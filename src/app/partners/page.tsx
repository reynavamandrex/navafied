import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Faq } from "@/components/shared/faq";
import { PARTNER_BENEFITS, PARTNER_FAQ, PARTNER_STEPS } from "@/lib/partner-data";

export const metadata: Metadata = {
  title: "For Partners — List Your Salon on NAVAFIED",
  description:
    "Grow your salon or spa with the Philippines' leading beauty booking platform. Free to list, easy to manage, thousands of clients waiting.",
};

export default function PartnersPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
              For salon &amp; spa owners
            </span>
            <h1 className="mt-5 font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">
              Grow your business, one booking at a time.
            </h1>
            <p className="mt-5 max-w-md text-muted-foreground">
              Join hundreds of salons and spas already using NAVAFIED to fill
              their chairs, cut no-shows, and stop chasing bookings over the
              phone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-11 px-6 text-sm" nativeButton={false} render={<Link href="/dashboard" />}>
                Become a Partner
                <ArrowRight className="ml-1 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 px-6 text-sm"
                nativeButton={false}
                render={<Link href="#faq" />}
              >
                See how it works
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Free to list. No credit card required.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
            <Image
              src="https://images.unsplash.com/photo-1633681138600-295fcd688876?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200"
              alt="Salon interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            Everything you need to grow
          </h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {PARTNER_BENEFITS.map((b) => (
            <div key={b.title} className="rounded-2xl border border-border p-6">
              <CheckCircle2 className="size-6 text-primary" />
              <h3 className="mt-4 font-serif text-xl font-normal text-foreground">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
              Live in three simple steps
            </h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {PARTNER_STEPS.map((s) => (
              <div key={s.number} className="text-center sm:text-left">
                <span className="font-mono text-xs text-muted-foreground">{s.number}</span>
                <h3 className="mt-1 font-serif text-xl font-normal text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button size="lg" className="h-11 px-6 text-sm" nativeButton={false} render={<Link href="/dashboard" />}>
              Become a Partner
              <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      </section>

      <div id="faq">
        <Faq eyebrow="Partner support" title="Partner FAQ" items={PARTNER_FAQ} />
      </div>
    </main>
  );
}
