import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSalonBySlug, SALONS } from "@/lib/data";
import { BookingWizard } from "@/components/booking/booking-wizard";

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
  return { title: salon ? `Book at ${salon.name} — NAVAFIED` : "Book — NAVAFIED" };
}

export default async function BookPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { slug } = await params;
  const { service } = await searchParams;
  const salon = getSalonBySlug(slug);
  if (!salon) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <BookingWizard salon={salon} initialServiceId={service} />
    </main>
  );
}
