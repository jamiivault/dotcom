"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useWaitlist } from "@/context/WaitlistContext";

const navLinks = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { openWaitlist } = useWaitlist();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)]"
      style={{ backdropFilter: "blur(8px)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        {/* Wordmark */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className="headline-sm text-[var(--color-primary)]"
            style={{ letterSpacing: "-0.02em" }}
          >
            Jamii Vault
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`body-md transition-colors hover:text-[var(--color-primary)] ${
                pathname === link.href
                  ? "font-semibold text-[var(--color-primary)]"
                  : "text-[var(--color-on-surface-variant)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button onClick={openWaitlist} className="btn-primary">
            Join the Waitlist
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-5 bg-[var(--color-on-surface)] transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-[var(--color-on-surface)] transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-[var(--color-on-surface)] transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`body-md ${
                  pathname === link.href
                    ? "font-semibold text-[var(--color-primary)]"
                    : "text-[var(--color-on-surface-variant)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                openWaitlist();
              }}
              className="btn-primary mt-2 w-full"
            >
              Join the Waitlist
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
