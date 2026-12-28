"use client";

import { useState } from "react";

type FaqItem = {
  question?: string;
  answer?: string;
};

type Config = {
  heading?: string;
  subheading?: string;
  items?: FaqItem[];
};

export function FaqSection({ config }: { config: Config }) {
  const items = Array.isArray(config.items)
    ? config.items.filter((i) => i.question?.trim() && i.answer?.trim())
    : [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (items.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
      {(config.heading || config.subheading) && (
        <div className="mb-8 text-center">
          {config.heading && (
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {config.heading}
            </h2>
          )}
          {config.subheading && (
            <p className="mt-2 text-sm text-neutral-500 sm:text-base">
              {config.subheading}
            </p>
          )}
        </div>
      )}

      <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="text-base font-medium text-neutral-900">
                  {item.question}
                </span>
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-transform"
                  style={{
                    color: isOpen ? "var(--color-accent)" : undefined,
                  }}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-neutral-600">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
