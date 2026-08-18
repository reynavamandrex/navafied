import type { Metadata } from "next";
import { ProfileView } from "@/components/profile/profile-view";

export const metadata: Metadata = {
  title: "Profile — NAVAFIED",
};

export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <ProfileView />
    </main>
  );
}
