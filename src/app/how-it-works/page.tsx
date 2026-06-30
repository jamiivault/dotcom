"use client";

import Link from "next/link";
import { useWaitlist } from "@/context/WaitlistContext";

const steps = [
  {
    number: "01",
    title: "Create Your Vault",
    body: "Sign up in under two minutes to become your family's Custodian. Name your vault (e.g., Urugo rwa Mukamana) to serve as the secure, digital home for your family's history.",
  },
  {
    number: "02",
    title: "Build the Family Tree",
    body: "Map out your family. Add your parents, grandparents, aunties, and even trusted community elders (umuturanyi), highlighting those whose stories need to be captured first.",
  },
  {
    number: "03",
    title: "Choose an Elder & A Prompt",
    body: "Not sure what to ask? Jamii Vault provides suggested story chapters (Childhood, Marriage, Work, Later Years) and specific prompts like, \"What were the paths you walked as a child going to school?\"",
  },
  {
    number: "04",
    title: "Record with Zero Friction",
    body: "Record in-person using our app's built-in teleprompter, or send a secure WhatsApp/SMS link to your elder. They don't need to download an app or remember a password—they simply tap the link, hit record, and tell their story.",
  },
];

export default function HowItWorksPage() {
  const { openWaitlist } = useWaitlist();

  return (
    <>
      {/* ── Page header ── */}
      <section className="bg-[var(--color-primary)] px-4 py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="label-sm mb-3 text-[var(--color-on-primary-container)] uppercase tracking-widest">
            How It Works
          </p>
          <h1 className="headline-lg text-[var(--color-on-primary)] md:text-4xl">
            Preserving Your Legacy in 4 Simple Steps
          </h1>
          <p className="body-lg mt-4 max-w-xl text-[var(--color-on-primary-container)]">
            Jamii Vault is designed for the modern family structure—where a
            younger &ldquo;custodian&rdquo; acts as the bridge between elders
            and technology.
          </p>
        </div>
      </section>

      {/* ── Steps ── */}
      <section className="bg-[var(--color-surface)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-6">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="flex flex-col gap-4 rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-8 sm:flex-row sm:items-start sm:gap-8"
              >
                {/* Step number */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]">
                  <span className="label-sm text-[var(--color-on-primary)]">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h2 className="headline-sm mb-3 text-[var(--color-primary)]">
                    {step.title}
                  </h2>
                  <p className="body-lg text-[var(--color-on-surface-variant)]">
                    {step.body}
                  </p>
                </div>

                {/* Connector line between steps */}
                {i < steps.length - 1 && (
                  <div className="hidden" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[var(--color-surface-container-low)] px-4 py-16">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="headline-md mb-4 text-[var(--color-primary)]">
            Ready to start preserving your family&apos;s story?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={openWaitlist} className="btn-primary px-8 py-3">
              Start Your 14-Day Free Trial
            </button>
            <Link href="/pricing" className="btn-secondary px-8 py-3">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
