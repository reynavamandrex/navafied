import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SaveButton } from "@/components/salon/save-button";
import { BookServiceButton } from "@/components/salon/book-service-button";
import { Faq } from "@/components/shared/faq";
import { CATEGORIES, getSalonBySlug, priceRangeLabel, SALONS } from "@/lib/data";
import { salonFaq } from "@/lib/faq-data";

export function generateStaticParams() {
  return SALONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const salon = getSalonBySlug(slug);
  if (!salon) return { title: "Salon not found — NAVAFIED" };
  return {
    title: `${salon.name} — NAVAFIED`,
    description: salon.tagline,
  };
}

export default async function SalonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const salon = getSalonBySlug(slug);
  if (!salon) notFound();

  const categoryLabel = CATEGORIES.find((c) => c.value === salon.category)?.label ?? salon.category;
  const price = priceRangeLabel(salon);
  const prices = salon.services.map((s) => s.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const faqItems = salonFaq(
    salon.name,
    salon.services.map((s) => s.name),
    minPrice,
    maxPrice,
    `${price.symbol} ${price.label}`,
    `${salon.city}, ${salon.province} | PH`
  );

  return (
    <main>
      <div className="relative h-72 w-full overflow-hidden bg-muted sm:h-96">
        <Image src={salon.image} alt={salon.name} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
          <Button
            variant="secondary"
            size="sm"
            className="bg-white/90 backdrop-blur-sm hover:bg-white"
            nativeButton={false}
            render={<Link href="/explore" />}
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
        </div>
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
          <SaveButton />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 py-10 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="capitalize">
                {categoryLabel}
              </Badge>
              <Badge variant="outline">
                {price.symbol} {price.label}
              </Badge>
            </div>
            <h1 className="mt-3 font-serif text-4xl font-light text-foreground">{salon.name}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0" />
              {salon.address} | PH
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
              <Star className="size-4 fill-primary text-primary" />
              {salon.rating.toFixed(1)}
              <span className="font-normal text-muted-foreground">
                ({salon.reviewCount} reviews)
              </span>
            </p>
            <p className="mt-4 max-w-xl text-muted-foreground italic">&ldquo;{salon.tagline}&rdquo;</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {salon.description}
            </p>

            <Separator className="my-10" />

            <section aria-label="Services">
              <h2 className="font-serif text-2xl font-normal text-foreground">Services</h2>
              <div className="mt-5 divide-y divide-border rounded-2xl border border-border">
                {salon.services.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5"
                  >
                    <div>
                      <h3 className="font-medium text-foreground">{service.name}</h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="size-3.5" />
                        {service.durationMin} min
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-lg text-foreground">
                        ₱{service.price.toLocaleString()}
                      </span>
                      <BookServiceButton salonSlug={salon.slug} serviceId={service.id} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <Separator className="my-10" />

            <section aria-label="Reviews">
              <h2 className="font-serif text-2xl font-normal text-foreground">Reviews</h2>
              <div className="mt-5 rounded-2xl border border-dashed border-border p-8 text-center">
                <p className="text-sm text-muted-foreground">No reviews yet. Be the first!</p>
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Starting from
              </p>
              <p className="mt-1 font-serif text-3xl font-normal text-foreground">
                ₱{minPrice.toLocaleString()}
              </p>
              <Separator className="my-4" />
              <p className="flex items-center gap-1.5 text-sm text-foreground">
                <MapPin className="size-4 shrink-0 text-muted-foreground" />
                {salon.city}, {salon.province} | PH
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-foreground">
                <span className="font-mono text-primary">{price.symbol}</span>
                {price.label}
              </p>
              <BookServiceButton
                salonSlug={salon.slug}
                serviceId={salon.services[0].id}
                className="mt-5 w-full"
                size="lg"
                label="Book Appointment"
              />
            </div>
          </aside>
        </div>
      </div>

      <Faq eyebrow={`About ${salon.name}`} title="Common questions" items={faqItems} />
    </main>
  );
}
