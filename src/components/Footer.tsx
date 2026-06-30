import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-outline-variant)] bg-[var(--color-surface-container)]">
      <div className="mx-auto max-w-[1200px] px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3 md:max-w-xs">
            <span className="headline-sm text-[var(--color-primary)]">
              Jamii Vault
            </span>
            <p className="body-md text-[var(--color-on-surface-variant)]">
              Bridging generations. Preserving oral histories.
            </p>
            <p className="body-md text-[var(--color-on-surface-variant)]">
              Get in touch with our team in Kigali &amp; the US.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="body-md text-[var(--color-on-surface-variant)] transition-colors hover:text-[var(--color-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-[var(--color-outline-variant)] pt-6">
          <p className="label-sm text-[var(--color-outline)]">
            © {new Date().getFullYear()} Jamii Vault. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
