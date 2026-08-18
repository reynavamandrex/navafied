"use client";

import { Sparkles, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SignInDialog } from "@/components/auth/sign-in-dialog";
import { useAuth } from "@/lib/auth-context";

export function ProfileView() {
  const { user, signOut } = useAuth();

  if (!user) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Sparkles className="size-5" />
        </div>
        <h1 className="mt-4 font-serif text-2xl font-normal text-foreground">
          Sign in to view your profile
        </h1>
        <SignInDialog trigger={<Button className="mt-6">Sign In</Button>} />
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-3xl font-light text-foreground">Profile</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage your account details.
      </p>

      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <UserIcon className="size-6" />
        </div>
        <div>
          <p className="font-medium text-foreground">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="profile-name">Full name</Label>
            <Input id="profile-name" defaultValue={user.name} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="profile-email">Email</Label>
            <Input id="profile-email" defaultValue={user.email} type="email" />
          </div>
        </div>
        <Separator className="my-5" />
        <div className="flex flex-wrap gap-2">
          <Button>Save changes</Button>
          <Button variant="outline" onClick={signOut}>
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
