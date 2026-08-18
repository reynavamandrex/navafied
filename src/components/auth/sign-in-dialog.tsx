"use client";

import { cloneElement, useState, type ReactElement } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth-context";

export function SignInDialog({
  trigger,
  open,
  onOpenChange,
}: {
  trigger?: ReactElement<{ onClick?: () => void }>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const { signIn } = useAuth();
  const [internalOpen, setInternalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const isOpen = open ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    signIn({ name: name.trim(), email: email.trim() });
    setOpen(false);
    setName("");
    setEmail("");
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger ? cloneElement(trigger, { onClick: () => setOpen(true) }) : null}
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <div className="mb-1 flex size-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Sparkles className="size-4" />
          </div>
          <DialogTitle className="font-serif text-2xl font-normal">
            Welcome to NAVAFIED
          </DialogTitle>
          <DialogDescription>
            Sign in to book appointments, save your favorite salons, and manage
            your bookings. This is a demo — no password required.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="signin-name">Full name</Label>
            <Input
              id="signin-name"
              placeholder="Maria Santos"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="signin-email">Email</Label>
            <Input
              id="signin-email"
              type="email"
              placeholder="maria@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <DialogFooter className="mt-1">
            <Button type="submit" className="w-full">
              Continue
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
