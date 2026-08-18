import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center sm:px-6">
      <span className="font-serif text-6xl font-light text-primary">404</span>
      <h1 className="mt-4 font-serif text-2xl font-normal text-foreground">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Button className="mt-6" nativeButton={false} render={<Link href="/" />}>
        Back to home
      </Button>
    </main>
  );
}
