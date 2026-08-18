"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Sparkles, CalendarDays, Wallet, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CATEGORIES, PRICE_TIERS, PROVINCES } from "@/lib/data";

const STEPS = [
  { key: "where", label: "Where", icon: MapPin },
  { key: "what", label: "What", icon: Sparkles },
  { key: "when", label: "When", icon: CalendarDays },
  { key: "budget", label: "Budget", icon: Wallet },
] as const;

const WHEN_OPTIONS = ["Anytime", "Today", "This week", "This month"];

export function SmartSearch() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [province, setProvince] = useState(PROVINCES[0]);
  const [category, setCategory] = useState<string | null>(null);
  const [when, setWhen] = useState(WHEN_OPTIONS[0]);
  const [budget, setBudget] = useState<number | null>(null);

  function goNext() {
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function handleSearch() {
    const params = new URLSearchParams();
    if (province !== PROVINCES[0]) params.set("province", province);
    if (category) params.set("category", category);
    if (budget) params.set("price", String(budget));
    router.push(`/explore${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <section aria-label="Smart booking search" className="relative z-10 mx-auto -mt-16 w-full max-w-4xl px-4 sm:px-6">
      <div className="rounded-2xl border border-border bg-card p-2 shadow-xl shadow-primary/5 sm:p-3">
        <div className="px-3 pt-3 sm:px-4">
          <h2 className="font-serif text-xl font-normal text-foreground sm:text-2xl">
            Find your perfect match
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Answer a few quick questions and we&rsquo;ll surface the best salons for you.
          </p>
        </div>

        <div className="mt-4 flex gap-1 overflow-x-auto px-3 sm:px-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === step;
            const isDone = i < step;
            return (
              <button
                key={s.key}
                type="button"
                aria-label={`Step: ${s.label}`}
                onClick={() => setStep(i)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isActive
                    ? "border-primary/20 bg-primary text-primary-foreground"
                    : isDone
                      ? "border-transparent bg-accent text-accent-foreground"
                      : "border-transparent text-muted-foreground hover:bg-muted"
                )}
              >
                {isDone ? <Check className="size-3.5" /> : <Icon className="size-3.5" />}
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="min-h-[132px] p-4 sm:p-5">
          {step === 0 && (
            <div className="grid gap-2">
              <Label htmlFor="province">Where&rsquo;d you like to go?</Label>
              <Select value={province} onValueChange={(v) => v && setProvince(v)}>
                <SelectTrigger id="province" className="h-11 w-full">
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
          )}

          {step === 1 && (
            <div className="grid gap-2">
              <Label>What are you in the mood for?</Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setCategory(c.value)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      category === c.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:bg-muted"
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-2">
              <Label>When do you need it?</Label>
              <div className="flex flex-wrap gap-2">
                {WHEN_OPTIONS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWhen(w)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      when === w
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:bg-muted"
                    )}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-2">
              <Label>What&rsquo;s your budget?</Label>
              <div className="flex flex-wrap gap-2">
                {PRICE_TIERS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setBudget(t.value)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      budget === t.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:bg-muted"
                    )}
                  >
                    {t.symbol} {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border px-4 py-3 sm:px-5">
          {step < STEPS.length - 1 ? (
            <Button onClick={goNext}>Next</Button>
          ) : (
            <Button onClick={handleSearch}>Search salons</Button>
          )}
        </div>
      </div>
    </section>
  );
}
