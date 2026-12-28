"use client";

import { useState } from "react";

type Config = {
  heading?: string;
  subheading?: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  tone?: "brand" | "accent" | "muted";
};

export function NewsletterSection({
  config,
  slug,
}: {
  config: Config;
  slug: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const tone = config.tone || "muted";
  const isDark = tone === "brand" || tone === "accent";

  const bgStyle: React.CSSProperties =
    tone === "brand"
      ? { backgroundColor: "var(--color-brand)" }
      : tone === "accent"
        ? { backgroundColor: "var(--color-accent)" }
        : {};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-org-slug": slug,
        },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Subscription failed");
      }
      setSubmitted(true);
      setEmail("");
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      style={bgStyle}
      className={`w-full py-14 px-4 sm:px-6 ${
        isDark ? "text-white" : "border-y border-neutral-200 bg-neutral-50 text-neutral-900"
      }`}
    >
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {config.heading || "Join our list"}
        </h2>
        {config.subheading && (
          <p
            className={`mt-2 text-sm sm:text-base ${
              isDark ? "text-white/80" : "text-neutral-600"
            }`}
          >
            {config.subheading}
          </p>
        )}

        {submitted ? (
          <div
            className={`mt-6 rounded-full px-5 py-3 text-sm font-medium ${
              isDark ? "bg-white/15 text-white" : "bg-neutral-900 text-white"
            }`}
          >
            {config.successMessage || "Thanks for subscribing!"}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={config.placeholder || "Enter your email"}
              className={`flex-1 rounded-full px-4 py-3 text-sm focus:outline-none ${
                isDark
                  ? "bg-white text-neutral-900 placeholder:text-neutral-400"
                  : "border border-neutral-300 bg-white text-neutral-900 focus:border-neutral-900"
              }`}
              required
            />
            <button
              type="submit"
              disabled={submitting}
              style={
                !isDark
                  ? { backgroundColor: "var(--color-accent)" }
                  : undefined
              }
              className={`rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50 ${
                isDark
                  ? "bg-white text-neutral-900"
                  : "text-white"
              }`}
            >
              {submitting ? "Joining…" : config.buttonLabel || "Subscribe"}
            </button>
          </form>
        )}

        {error && (
          <p
            className={`mt-2 text-xs ${
              isDark ? "text-red-200" : "text-red-600"
            }`}
          >
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
