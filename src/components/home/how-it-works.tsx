import { Compass, CalendarCheck, Star } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Compass,
    title: "Discover",
    description:
      "Browse top-rated salons and spas near you, filtered by service type, price, and real client reviews.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Book",
    description:
      "Pick a service, choose a time that works for you, and confirm your appointment instantly — no calls needed.",
  },
  {
    number: "03",
    icon: Star,
    title: "Enjoy",
    description:
      "Show up, get pampered, and leave a review to help other Filipinos discover great local businesses.",
  },
];

export function HowItWorks() {
  return (
    <section aria-label="How NAVAFIED works" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
          How NAVAFIED works
        </h2>
        <p className="mt-3 text-muted-foreground">
          Three simple steps to your next beauty appointment.
        </p>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-3">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="relative">
              {i < STEPS.length - 1 && (
                <div className="absolute top-7 left-[calc(50%+2rem)] hidden h-px w-[calc(100%-4rem)] bg-border sm:block" />
              )}
              <div className="relative flex flex-col items-center text-center sm:items-start sm:text-left">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                  <Icon className="size-6" />
                </div>
                <span className="mt-4 font-mono text-xs text-muted-foreground">
                  {step.number}
                </span>
                <h3 className="mt-1 font-serif text-xl font-normal text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
