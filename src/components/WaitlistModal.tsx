"use client";

import { useEffect, useRef, useState } from "react";
import { useWaitlist } from "@/context/WaitlistContext";

type FormState = "idle" | "loading" | "success" | "error";

export default function WaitlistModal() {
  const { isOpen, closeWaitlist } = useWaitlist();
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWaitlist();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeWaitlist]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Something went wrong. Please try again.");
      }

      setFormState("success");
      setEmail("");
    } catch (err) {
      setFormState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[var(--color-on-surface)]/50"
        onClick={closeWaitlist}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md rounded-lg bg-[var(--color-surface-container-lowest)] p-8 shadow-xl">
        {/* Close button */}
        <button
          onClick={closeWaitlist}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-on-surface-variant)] transition-colors hover:bg-[var(--color-surface-container-high)]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 4L4 12M4 4L12 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {formState === "success" ? (
          <div className="flex flex-col items-center gap-4 py-4 text-center">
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
            <h2 id="waitlist-title" className="headline-sm text-[var(--color-primary)]">
              You&apos;re on the list!
            </h2>
            <p className="body-md text-[var(--color-on-surface-variant)]">
              We&apos;ll let you know as soon as Jamii Vault is ready for you.
            </p>
            <button onClick={closeWaitlist} className="btn-primary mt-2">
              Done
            </button>
          </div>
        ) : (
          <>
            <h2
              id="waitlist-title"
              className="headline-sm mb-2 text-[var(--color-primary)]"
            >
              Join the Waitlist
            </h2>
            <p className="body-md mb-6 text-[var(--color-on-surface-variant)]">
              Be the first to know when Jamii Vault launches. No spam — just a
              single email when we&apos;re ready.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="waitlist-email"
                  className="label-sm text-[var(--color-on-surface-variant)]"
                >
                  Email address
                </label>
                <input
                  ref={inputRef}
                  id="waitlist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field"
                  disabled={formState === "loading"}
                />
              </div>

              {formState === "error" && (
                <p className="body-md text-[var(--color-error)]">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={formState === "loading"}
                className="btn-primary disabled:opacity-60"
              >
                {formState === "loading" ? "Joining…" : "Join the Waitlist"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
