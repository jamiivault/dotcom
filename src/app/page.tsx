"use client";

import Link from "next/link";
import { useWaitlist } from "@/context/WaitlistContext";

const features = [
  {
    title: "The Family Vault",
    body: "Your primary workspace. Accessible via the mobile app or web browser, it securely holds all video recordings, audio files, photos, and text entries organised by family member and story chapter.",
  },
  {
    title: "Frictionless Recording Tools",
    body: "Record an elder during an in-person visit, or enable them to self-record asynchronously via a simple web link sent directly to their phone.",
  },
  {
    title: "Collaborative Viewing",
    body: "Invite other family members to your Vault so they can view, comment on, and contribute their own memories from any device.",
  },
  {
    title: "Built for Our Languages",
    body: "Starting with English and expanding with localised support to bridge the language gap between diaspora children and elders back home.",
  },
];

export default function HomePage() {
  const { openWaitlist } = useWaitlist();

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-[var(--color-primary)] px-4 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-2xl">
            <p className="label-sm mb-4 tracking-widest text-[var(--color-on-primary-container)] uppercase">
              Jamii Vault
            </p>
            <h1 className="headline-lg mb-6 text-[var(--color-on-primary)] md:text-5xl md:leading-tight">
              Every family deserves a living archive of the people who built it.
            </h1>
            <p className="body-lg mb-10 text-[var(--color-on-primary-container)] md:text-lg">
              Jamii Vault helps families across Africa and the diaspora capture,
              preserve, and share the life stories of their elders before those
              stories are lost forever.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={openWaitlist}
                className="inline-flex items-center justify-center rounded-md bg-[var(--color-secondary-container)] px-6 py-3 text-sm font-semibold text-[var(--color-on-secondary-container)] transition-opacity hover:opacity-90"
              >
                Start Your 14-Day Free Trial
              </button>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-md border border-[var(--color-on-primary-container)] px-6 py-3 text-sm font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary-container)]"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem / Why ── */}
      <section className="bg-[var(--color-surface-container-low)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-2xl">
            <p className="label-sm mb-3 text-[var(--color-secondary)] uppercase tracking-widest">
              Why Start Now
            </p>
            <h2 className="headline-lg mb-6 text-[var(--color-primary)]">
              Why Start Now?
            </h2>
            <p className="body-lg text-[var(--color-on-surface-variant)] leading-relaxed">
              For families across the diaspora, capturing the life stories of
              aging relatives is deeply meaningful—but it consistently fails to
              happen. Scheduling multi-hour recording sessions is difficult due
              to geographic distance, and without the right questions to ask,
              conversations can feel shallow or repetitive.
            </p>
            <p className="body-lg mt-4 text-[var(--color-on-surface-variant)] leading-relaxed">
              Research shows that oral family history typically fades within
              three generations unless stories are deliberately recorded. Once
              an elder passes, that knowledge is gone. Jamii Vault removes the
              overwhelming friction of this process. We provide the structure,
              the tools, and the prompts so you can begin rebuilding those
              threads today, starting with the elders who are still here.
            </p>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-[var(--color-surface)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <p className="label-sm mb-3 text-[var(--color-secondary)] uppercase tracking-widest">
            Features
          </p>
          <h2 className="headline-lg mb-12 text-[var(--color-primary)]">
            Everything You Need to Tell Your Story
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-6"
              >
                <h3 className="headline-sm mb-3 text-[var(--color-primary)]">
                  {f.title}
                </h3>
                <p className="body-md text-[var(--color-on-surface-variant)]">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing teaser ── */}
      <section className="bg-[var(--color-primary-container)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-xl">
            <p className="label-sm mb-3 text-[var(--color-on-primary-container)] uppercase tracking-widest">
              Pricing
            </p>
            <h2 className="headline-lg mb-4 text-[var(--color-on-primary)]">
              Secure Your Family&apos;s History
            </h2>
            <p className="body-lg mb-2 text-[var(--color-on-primary-container)]">
              One plan. Everything included.
            </p>
            <p className="mb-8 text-4xl font-bold text-[var(--color-secondary-container)]">
              $129
              <span className="body-lg ml-1 text-[var(--color-on-primary-container)]">
                / year
              </span>
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={openWaitlist} className="inline-flex items-center justify-center rounded-md bg-[var(--color-secondary-container)] px-6 py-3 text-sm font-semibold text-[var(--color-on-secondary-container)] transition-opacity hover:opacity-90">
                Try it free for 14 days
              </button>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-md border border-[var(--color-on-primary-container)] px-6 py-3 text-sm font-semibold text-[var(--color-on-primary)] transition-colors hover:bg-[var(--color-primary)]"
              >
                See full details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Waitlist CTA ── */}
      <section className="bg-[var(--color-surface)] px-4 py-20">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="headline-lg mb-4 text-[var(--color-primary)]">
            Start preserving your family&apos;s story today.
          </h2>
          <p className="body-lg mb-8 text-[var(--color-on-surface-variant)]">
            Join families across the diaspora who are capturing their
            elders&apos; voices before it&apos;s too late.
          </p>
          <button onClick={openWaitlist} className="btn-primary px-8 py-3 text-base">
            Join the Waitlist
          </button>
        </div>
      </section>
    </>
  );
}
