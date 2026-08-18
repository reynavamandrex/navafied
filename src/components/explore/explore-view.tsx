"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SalonCard } from "@/components/salon/salon-card";
import { cn } from "@/lib/utils";
import { CATEGORIES, PRICE_TIERS, PROVINCES, SALONS, type Category } from "@/lib/data";

type SortMode = "newest" | "rating" | "price-asc" | "price-desc";

const SORT_LABELS: Record<SortMode, string> = {
  newest: "Newest",
  rating: "Top rated",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

const CATEGORY_FILTERS: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All" },
  ...CATEGORIES,
];

export function ExploreView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [province, setProvince] = useState(searchParams.get("province") ?? PROVINCES[0]);
  const [category, setCategory] = useState<Category | "all">(
    (searchParams.get("category") as Category | null) ?? "all"
  );
  const [priceFilters, setPriceFilters] = useState<number[]>(
    searchParams.get("price") ? [Number(searchParams.get("price"))] : []
  );
  const [sort, setSort] = useState<SortMode>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");

  function togglePrice(tier: number) {
    setPriceFilters((prev) =>
      prev.includes(tier) ? prev.filter((t) => t !== tier) : [...prev, tier]
    );
  }

  function updateCategory(next: Category | "all") {
    setCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("category");
    else params.set("category", next);
    router.replace(`/explore${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  }

  const results = useMemo(() => {
    let list = SALONS.filter((s) => {
      const matchesQuery =
        query.trim().length === 0 ||
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.city.toLowerCase().includes(query.toLowerCase());
      const matchesProvince = province === PROVINCES[0] || s.province === province;
      const matchesCategory = category === "all" || s.category === category;
      const matchesPrice = priceFilters.length === 0 || priceFilters.includes(s.priceTier);
      return matchesQuery && matchesProvince && matchesCategory && matchesPrice;
    });

    list = [...list].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "price-asc") return a.priceTier - b.priceTier;
      if (sort === "price-desc") return b.priceTier - a.priceTier;
      return b.id.localeCompare(a.id);
    });

    return list;
  }, [query, province, category, priceFilters, sort]);

  return (
    <div>
      <div className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-xs font-medium tracking-wider text-primary uppercase">
            Philippines&rsquo; beauty directory
          </p>
          <h1 className="mt-2 max-w-xl font-serif text-4xl font-light text-foreground sm:text-5xl">
            Find your next beauty ritual
          </h1>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search salon name or location..."
                className="h-11 pl-9"
              />
            </div>
            <Select value={province} onValueChange={(v) => v && setProvince(v)}>
              <SelectTrigger className="h-11 w-full sm:w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROVINCES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
          <aside className="lg:w-64 lg:shrink-0">
            <div className="flex items-center gap-2 pb-3 text-sm font-medium text-foreground lg:hidden">
              <SlidersHorizontal className="size-4" />
              Filters
            </div>

            <div>
              <h2 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Category
              </h2>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1">
                {CATEGORY_FILTERS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => updateCategory(c.value)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors lg:w-full lg:rounded-lg lg:text-left",
                      category === c.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:bg-muted lg:border-transparent"
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Price
              </h2>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1">
                {PRICE_TIERS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => togglePrice(t.value)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors lg:w-full lg:rounded-lg lg:text-left",
                      priceFilters.includes(t.value)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:bg-muted lg:border-transparent"
                    )}
                  >
                    <span className="font-mono">{t.symbol}</span> {t.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <p className="text-sm text-muted-foreground" role="status">
                <span className="font-medium text-foreground">{results.length}</span>{" "}
                {results.length === 1 ? "salon" : "salons"} found
              </p>
              <div className="flex items-center gap-2">
                <Select value={sort} onValueChange={(v) => v && setSort(v as SortMode)}>
                  <SelectTrigger className="h-9 w-40 text-sm">
                    <SelectValue>{(v: SortMode) => SORT_LABELS[v]}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="rating">Top rated</SelectItem>
                    <SelectItem value="price-asc">Price: low to high</SelectItem>
                    <SelectItem value="price-desc">Price: high to low</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center rounded-lg border border-border p-0.5">
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setView("grid")}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-md transition-colors",
                      view === "grid" ? "bg-muted text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <LayoutGrid className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setView("list")}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-md transition-colors",
                      view === "list" ? "bg-muted text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <List className="size-4" />
                  </button>
                </div>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="font-serif text-xl text-foreground">No salons match your filters</p>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Try widening your search — clear a filter or search a nearby city.
                </p>
              </div>
            ) : (
              <div
                aria-label="Salon results"
                className={cn(
                  "mt-6 grid gap-6",
                  view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
                )}
              >
                {results.map((salon) => (
                  <SalonCard
                    key={salon.id}
                    salon={salon}
                    className={view === "list" ? "sm:flex-row sm:[&>a:first-child]:aspect-square sm:[&>a:first-child]:w-56" : undefined}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
