import { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreView } from "@/components/explore/explore-view";
import { Faq } from "@/components/shared/faq";
import { EXPLORE_FAQ } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Explore Salons & Spas — NAVAFIED",
  description:
    "Browse and filter top-rated salons, spas, nail studios, and barbershops across the Philippines by category, price, and location.",
};

export default function ExplorePage() {
  return (
    <main>
      <Suspense>
        <ExploreView />
      </Suspense>
      <Faq eyebrow="Beauty in the Philippines" items={EXPLORE_FAQ} />
    </main>
  );
}
