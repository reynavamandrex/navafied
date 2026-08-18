import Link from "next/link";
import { Button } from "@/components/ui/button";

export function BookServiceButton({
  salonSlug,
  serviceId,
  label = "Book",
  className,
  size,
}: {
  salonSlug: string;
  serviceId: string;
  label?: string;
  className?: string;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Button
      size={size}
      className={className}
      nativeButton={false}
      render={<Link href={`/book/${salonSlug}?service=${serviceId}`} />}
    >
      {label}
    </Button>
  );
}
