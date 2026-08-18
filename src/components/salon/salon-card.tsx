"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { useAuth } from "@/lib/auth-context";
import { CATEGORIES, priceRangeLabel, type Salon } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SalonCard({ salon, className }: { salon: Salon; className?: string }) {
  const { user } = useAuth();
  const categoryLabel = CATEGORIES.find((c) => c.value === salon.category)?.label ?? salon.category;
  const price = priceRangeLabel(salon);

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg hover:shadow-primary/5",
        className
      )}
    >
      <Link href={`/salon/${salon.slug}`} aria-label={`View ${salon.name}`} className="relative block aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={salon.image}
          alt={salon.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Badge className="bg-black/55 text-white backdrop-blur-sm">{categoryLabel}</Badge>
          <Badge variant="secondary" className="bg-white/85 text-foreground backdrop-blur-sm">
            {price.symbol}
          </Badge>
        </div>
      </Link>

      {user ? (
        <button
          aria-label="Save salon"
          className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
        >
          <Heart className="size-4" />
        </button>
      ) : (
        <SignInDialog
          trigger={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Sign in to save"
              className="absolute top-3 right-3 size-8 rounded-full bg-black/40 text-white backdrop-blur-sm hover:bg-black/60 hover:text-white"
            >
              <Heart className="size-4" />
            </Button>
          }
        />
      )}

      <Link href={`/salon/${salon.slug}`} className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg font-normal text-foreground">{salon.name}</h3>
          <span className="mt-0.5 flex shrink-0 items-center gap-1 text-xs font-medium text-foreground">
            <Star className="size-3.5 fill-primary text-primary" />
            {salon.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{salon.tagline}</p>
        <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" />
          {salon.city}, {salon.province}
        </p>
      </Link>
    </div>
  );
}
