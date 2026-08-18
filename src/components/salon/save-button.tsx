"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { useAuth } from "@/lib/auth-context";

export function SaveButton() {
  const { user } = useAuth();

  if (user) {
    return (
      <Button
        variant="secondary"
        size="icon"
        aria-label="Save salon"
        className="bg-white/90 backdrop-blur-sm hover:bg-white"
      >
        <Heart className="size-4" />
      </Button>
    );
  }

  return (
    <SignInDialog
      trigger={
        <Button
          variant="secondary"
          size="icon"
          aria-label="Sign in to save"
          className="bg-white/90 backdrop-blur-sm hover:bg-white"
        >
          <Heart className="size-4" />
        </Button>
      }
    />
  );
}
