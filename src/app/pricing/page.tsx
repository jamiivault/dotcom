"use client";

import { useWaitlist } from "@/context/WaitlistContext";

const included = [
  "Unlimited video and audio recordings",
  "Unlimited family member profiles",
  "Automated weekly story prompts",
  "Secure WhatsApp/SMS remote recording links",
  "Ad-free, private cloud storage",
  "AI-powered transcription",
];

export default function PricingPage() {
  const { openWaitlist } = useWaitlist();

  return (
    <>
      {/* ── Page header ── */}
      <section className="bg-[var(--color-primary)] px-4 py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="label-sm mb-3 text-[var(--color-on-primary-container)] uppercase tracking-widest">
            Pricing
          </p>
          <h1 className="headline-lg text-[var(--color-on-primary)] md:text-4xl">
            Secure Your Family&apos;s History
          </h1>
          <p className="body-lg mt-4 max-w-lg text-[var(--color-on-primary-container)]">
            Protecting your family&apos;s narrative requires a premium, secure
            environment.
          </p>
        </div>
      </section>

      {/* ── Pricing card ── */}
      <section className="bg-[var(--color-surface)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-lg">
            <div className="rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-8">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center rounded-full bg-[var(--color-secondary-container)] px-3 py-1">
                <span className="label-sm text-[var(--color-on-secondary-container)]">
                  The Jamii Vault Annual Plan
                </span>
              </div>

              {/* Price */}
              <div className="mb-2 flex items-end gap-1">
                <span className="text-5xl font-bold text-[var(--color-primary)]">
                  $129
                </span>
                <span className="body-lg mb-1 text-[var(--color-on-surface-variant)]">
                  / year
                </span>
              </div>
              <p className="body-md mb-8 text-[var(--color-on-surface-variant)]">
                Our annual subscription covers premium cloud storage, AI
                transcription, and a completely ad-free, private space for your
                family.
              </p>

              {/* Features list */}
              <ul className="mb-8 flex flex-col gap-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 shrink-0 text-[var(--color-secondary)]"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 8.5L6.5 12L13 5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="body-md text-[var(--color-on-surface-variant)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={openWaitlist}
                className="btn-primary w-full py-3 text-base"
              >
                Try it free for 14 days. No commitment.
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ / reassurance ── */}
      <section className="bg-[var(--color-surface-container-low)] px-4 py-16">
        <div className="mx-auto max-w-[1200px] max-w-2xl">
          <h2 className="headline-md mb-8 text-[var(--color-primary)]">
            Common questions
          </h2>
          <div className="flex flex-col gap-6">
            {[
              {
                q: "What happens after the 14-day trial?",
                a: "At the end of your trial you can choose to subscribe for $129/year. If you decide not to, your vault and all recordings remain accessible in read-only mode for 30 days.",
              },
              {
                q: "Is my family's data private?",
                a: "Completely. Jamii Vault is ad-free and we never sell or share your data. Your vault is private by default — only people you explicitly invite can access it.",
              },
              {
                q: "Do my elders need a smartphone?",
                a: "No. Elders can record via a simple web link sent by SMS or WhatsApp. They tap the link, press record, and tell their story — no app download or account required.",
              },
            ].map(({ q, a }) => (
              <div
                key={q}
                className="rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-6"
              >
                <h3 className="headline-sm mb-2 text-[var(--color-primary)]">
                  {q}
                </h3>
                <p className="body-md text-[var(--color-on-surface-variant)]">
                  {a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
