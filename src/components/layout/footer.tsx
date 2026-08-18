import Link from "next/link";

const EXPLORE_LINKS = [
  { href: "/explore", label: "Browse Salons" },
  { href: "/explore?category=spa", label: "Spas" },
  { href: "/explore?category=hair", label: "Hair Salons" },
  { href: "/explore?category=nails", label: "Nail Studios" },
  { href: "/explore?category=barber", label: "Barbershops" },
];

const BUSINESS_LINKS = [
  { href: "/partners", label: "List Your Business" },
  { href: "/dashboard", label: "Owner Dashboard" },
  { href: "/legal/partner-terms", label: "Partner Terms" },
];

const ACCOUNT_LINKS = [
  { href: "/bookings", label: "My Bookings" },
  { href: "/profile", label: "Profile" },
];

const LEGAL_LINKS = [
  { href: "/legal/privacy-policy", label: "Privacy Policy" },
  { href: "/legal/terms", label: "Terms & Conditions" },
  { href: "/legal/cancellation-policy", label: "Cancellation Policy" },
  { href: "/legal/refund-policy", label: "Refund Policy" },
  { href: "/legal/data-handling", label: "Data Handling" },
];

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={heading}>
      <h3 className="mb-4 font-serif text-sm font-normal text-foreground">{heading}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 md:col-span-2">
            <span className="font-serif text-2xl font-light tracking-wide text-primary">
              NAVAFIED
            </span>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Discover and book the best salons and spas near you — anywhere in
              the Philippines.
            </p>
          </div>
          <FooterColumn heading="Explore" links={EXPLORE_LINKS} />
          <FooterColumn heading="Business" links={BUSINESS_LINKS} />
          <FooterColumn heading="Account" links={ACCOUNT_LINKS} />
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NAVAFIED. All rights reserved.
          </p>
          <nav aria-label="Legal documents" className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
