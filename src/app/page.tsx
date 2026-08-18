import { Hero } from "@/components/home/hero";
import { SmartSearch } from "@/components/home/smart-search";
import { HowItWorks } from "@/components/home/how-it-works";
import { FeaturedSalons } from "@/components/home/featured-salons";
import { Faq } from "@/components/shared/faq";
import { PartnerCta } from "@/components/home/partner-cta";
import { HOME_FAQ } from "@/lib/faq-data";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <SmartSearch />
      <HowItWorks />
      <FeaturedSalons />
      <Faq items={HOME_FAQ} />
      <PartnerCta />
    </main>
  );
}
