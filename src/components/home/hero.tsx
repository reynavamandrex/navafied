"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { value: "500+", label: "Partner salons & spas" },
  { value: "10+", label: "Cities nationwide" },
  { value: "4.8★", label: "Average client rating" },
];

export function Hero() {
  return (
    <section aria-label="Hero" className="relative flex min-h-[92vh] items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1633681138600-295fcd688876?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/55 to-foreground/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-xl"
        >
          <span className="mb-6 inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <Sparkles className="mr-1 size-3" />
            The Philippines&rsquo; beauty &amp; wellness marketplace
          </span>

          <h1 className="font-serif text-5xl font-light leading-[1.08] text-white sm:text-6xl">
            Beauty on
            <br />
            your terms.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            Compare real prices, real reviews, and real open slots at top
            salons and spas near you — then book in under a minute. No phone
            tag, no guesswork.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="h-11 px-6 text-sm"
              nativeButton={false}
              render={<Link href="/explore" />}
            >
              Explore Near Me
              <ArrowRight className="ml-1 size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 border-white/40 bg-white/10 px-6 text-sm text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
              nativeButton={false}
              render={<Link href="/partners" />}
            >
              Become a Partner
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-2xl font-normal text-white">{stat.value}</dd>
                <dd className="mt-0.5 text-xs leading-snug text-white/70">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
