"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Banknote,
  Check,
  CheckCircle2,
  ChevronLeft,
  Landmark,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { useAuth } from "@/lib/auth-context";
import { addBooking } from "@/lib/bookings-store";
import { cn } from "@/lib/utils";
import type { Salon } from "@/lib/data";

const STEPS = ["Services", "Date & Time", "Pay"];

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const PAYMENT_METHODS = [
  { id: "cash", label: "Cash on arrival", icon: Banknote },
  { id: "gcash", label: "GCash", icon: Smartphone },
  { id: "card", label: "Debit / Credit Card", icon: Landmark },
] as const;

export function BookingWizard({
  salon,
  initialServiceId,
}: {
  salon: Salon;
  initialServiceId?: string;
}) {
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>(
    initialServiceId ? [initialServiceId] : []
  );
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string | undefined>();
  const [payment, setPayment] = useState<(typeof PAYMENT_METHODS)[number]["id"]>("cash");
  const [confirmed, setConfirmed] = useState(false);

  const selectedServices = salon.services.filter((s) => selected.includes(s.id));
  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const minDate = useMemo(() => new Date(), []);

  function handleConfirm() {
    if (!date || !time) return;
    addBooking({
      salonName: salon.name,
      salonSlug: salon.slug,
      services: selectedServices.map((s) => ({ name: s.name, price: s.price })),
      date: date.toISOString(),
      time,
      total,
      paymentMethod: PAYMENT_METHODS.find((m) => m.id === payment)?.label ?? payment,
    });
    setConfirmed(true);
  }

  function toggleService(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <p className="font-serif text-2xl font-normal text-foreground">{salon.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">Book appointment</p>
        <div className="mx-auto mt-8 max-w-xs">
          <p className="font-medium text-foreground">Sign in to book</p>
          <p className="mt-1 text-sm text-muted-foreground">
            You need an account to make appointments.
          </p>
          <SignInDialog
            trigger={
              <Button className="mt-5 w-full" size="lg">
                Sign In
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-5 font-serif text-2xl font-normal text-foreground">
          Booking confirmed!
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your appointment at <strong className="text-foreground">{salon.name}</strong> is set
          for {date?.toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" })}
          {" "}at {time}. A confirmation has been sent to {user.email}.
        </p>
        <div className="mx-auto mt-8 flex max-w-xs flex-col gap-2">
          <Button render={<Link href="/bookings" />} nativeButton={false}>
            View My Bookings
          </Button>
          <Button
            variant="outline"
            render={<Link href={`/salon/${salon.slug}`} />}
            nativeButton={false}
          >
            Back to {salon.name}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm">
      <div className="border-b border-border p-5 sm:p-6">
        <p className="font-serif text-2xl font-normal text-foreground">{salon.name}</p>
        <p className="text-sm text-muted-foreground">Book appointment</p>

        <div className="mt-5 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <div
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                  i < step
                    ? "bg-primary text-primary-foreground"
                    : i === step
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                )}
              >
                {i < step ? <Check className="size-3.5" /> : i + 1}
              </div>
              <span
                className={cn(
                  "hidden text-sm font-medium sm:inline",
                  i === step ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && <div className="h-px flex-1 bg-border" />}
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {step === 0 && (
          <div>
            <h2 className="font-medium text-foreground">Choose one or more services</h2>
            <div className="mt-4 grid gap-2">
              {salon.services.map((service) => {
                const isSelected = selected.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={cn(
                      "flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors",
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:bg-muted"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex size-5 shrink-0 items-center justify-center rounded-md border",
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        )}
                      >
                        {isSelected && <Check className="size-3.5" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{service.name}</p>
                        <p className="text-xs text-muted-foreground">{service.durationMin} min</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      ₱{service.price.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-medium text-foreground">Pick a date</h2>
            <div className="mt-4 flex justify-center rounded-xl border border-border p-2 sm:justify-start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={{ before: minDate }}
              />
            </div>

            <h2 className="mt-6 font-medium text-foreground">Pick a time</h2>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                    time === slot
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-foreground hover:bg-muted"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-medium text-foreground">Order summary</h2>
            <div className="mt-4 rounded-xl border border-border p-4">
              {selectedServices.map((s) => (
                <div key={s.id} className="flex justify-between py-1.5 text-sm">
                  <span className="text-foreground">{s.name}</span>
                  <span className="text-muted-foreground">₱{s.price.toLocaleString()}</span>
                </div>
              ))}
              <Separator className="my-3" />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium text-foreground">
                  {date?.toLocaleDateString("en-PH", { month: "short", day: "numeric" })} at {time}
                </span>
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between font-medium">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">₱{total.toLocaleString()}</span>
              </div>
            </div>

            <h2 className="mt-6 font-medium text-foreground">Payment method</h2>
            <div className="mt-4 grid gap-2">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPayment(method.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors",
                      payment === method.id
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border text-foreground hover:bg-muted"
                    )}
                  >
                    <Icon className="size-4 text-muted-foreground" />
                    {method.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border p-5 sm:p-6">
        <Button
          variant="ghost"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          <ChevronLeft className="size-4" />
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button
            disabled={
              (step === 0 && selected.length === 0) || (step === 1 && (!date || !time))
            }
            onClick={() => setStep((s) => s + 1)}
          >
            Continue
          </Button>
        ) : (
          <Button onClick={handleConfirm}>Confirm &amp; Pay ₱{total.toLocaleString()}</Button>
        )}
      </div>
    </div>
  );
}
