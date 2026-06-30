"use client";

import { useWaitlist } from "@/context/WaitlistContext";

export default function AboutPage() {
  const { openWaitlist } = useWaitlist();

  return (
    <>
      {/* ── Page header ── */}
      <section className="bg-[var(--color-primary)] px-4 py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="label-sm mb-3 text-[var(--color-on-primary-container)] uppercase tracking-widest">
            About Us
          </p>
          <h1 className="headline-lg text-[var(--color-on-primary)] md:text-4xl">
            Why we built Jamii Vault
          </h1>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="bg-[var(--color-surface)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="label-sm mb-3 text-[var(--color-secondary)] uppercase tracking-widest">
                The Problem
              </p>
              <h2 className="headline-md mb-6 text-[var(--color-primary)]">
                Stories disappear within three generations.
              </h2>
              <p className="body-lg mb-4 text-[var(--color-on-surface-variant)] leading-relaxed">
                For families across the diaspora, capturing the life stories of
                aging relatives is deeply meaningful—but it consistently fails
                to happen. Geographic distance, busy lives, and the absence of
                the right tools mean that precious oral histories are lost
                before they can be preserved.
              </p>
              <p className="body-lg text-[var(--color-on-surface-variant)] leading-relaxed">
                Research shows that oral family history typically fades within
                three generations unless stories are deliberately recorded.
                Once an elder passes, that knowledge is gone forever.
              </p>
            </div>

            <div>
              <p className="label-sm mb-3 text-[var(--color-secondary)] uppercase tracking-widest">
                Our Mission
              </p>
              <h2 className="headline-md mb-6 text-[var(--color-primary)]">
                Bridging generations. Preserving oral histories.
              </h2>
              <p className="body-lg mb-4 text-[var(--color-on-surface-variant)] leading-relaxed">
                Jamii Vault removes the overwhelming friction of this process.
                We provide the structure, the tools, and the prompts so
                families can begin rebuilding those threads today—starting with
                the elders who are still here.
              </p>
              <p className="body-lg text-[var(--color-on-surface-variant)] leading-relaxed">
                We are building from Kigali and the US, for families across
                Africa and the diaspora, with deep respect for the languages,
                cultures, and traditions that make each family&apos;s story
                unique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-[var(--color-surface-container-low)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <p className="label-sm mb-3 text-[var(--color-secondary)] uppercase tracking-widest">
            What Drives Us
          </p>
          <h2 className="headline-md mb-10 text-[var(--color-primary)]">
            Our values
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Family First",
                body: "Every design decision is made with the real family structure in mind — elders who don't use smartphones, diaspora children working across time zones.",
              },
              {
                title: "Privacy by Default",
                body: "Your family's memories are yours. We provide a fully private, ad-free space that is never monetised through your data.",
              },
              {
                title: "Cultural Respect",
                body: "We build for the full richness of African and diaspora family life — multilingual, multigenerational, and deeply rooted in oral tradition.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-6"
              >
                <div className="mb-3 h-1 w-8 rounded-full bg-[var(--color-secondary)]" />
                <h3 className="headline-sm mb-3 text-[var(--color-primary)]">
                  {v.title}
                </h3>
                <p className="body-md text-[var(--color-on-surface-variant)]">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[var(--color-primary)] px-4 py-16">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="headline-md mb-4 text-[var(--color-on-primary)]">
            Help us preserve the next generation of stories.
          </h2>
          <button
            onClick={openWaitlist}
            className="inline-flex items-center justify-center rounded-md bg-[var(--color-secondary-container)] px-8 py-3 text-sm font-semibold text-[var(--color-on-secondary-container)] transition-opacity hover:opacity-90"
          >
            Join the Waitlist
          </button>
        </div>
      </section>
    </>
  );
}
