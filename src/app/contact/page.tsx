"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormState("loading");
    // TODO: wire up to a form backend (e.g. Loops, Formspree, or a custom API route)
    await new Promise((r) => setTimeout(r, 800));
    setFormState("success");
  }

  return (
    <>
      {/* ── Page header ── */}
      <section className="bg-[var(--color-primary)] px-4 py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="label-sm mb-3 text-[var(--color-on-primary-container)] uppercase tracking-widest">
            Contact
          </p>
          <h1 className="headline-lg text-[var(--color-on-primary)] md:text-4xl">
            Get in touch
          </h1>
          <p className="body-lg mt-4 max-w-lg text-[var(--color-on-primary-container)]">
            Our team is based in Kigali &amp; the US. We&apos;d love to hear
            from you.
          </p>
        </div>
      </section>

      {/* ── Form ── */}
      <section className="bg-[var(--color-surface)] px-4 py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-lg">
            {formState === "success" ? (
              <div className="flex flex-col items-center gap-4 rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-secondary-container)]">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 13L9 17L19 7"
                      stroke="var(--color-secondary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2 className="headline-sm text-[var(--color-primary)]">
                  Message sent!
                </h2>
                <p className="body-md text-[var(--color-on-surface-variant)]">
                  Thanks for reaching out. We&apos;ll get back to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 rounded-lg border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] p-8"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="label-sm text-[var(--color-on-surface-variant)]"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Amina Mukamana"
                    className="input-field"
                    disabled={formState === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="label-sm text-[var(--color-on-surface-variant)]"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="input-field"
                    disabled={formState === "loading"}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="label-sm text-[var(--color-on-surface-variant)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help…"
                    className="input-field resize-none"
                    disabled={formState === "loading"}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === "loading"}
                  className="btn-primary py-3 disabled:opacity-60"
                >
                  {formState === "loading" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
