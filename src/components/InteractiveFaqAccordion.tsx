"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export default function InteractiveFaqAccordion({
  items,
  variant = "soft",
}: {
  items: FaqItem[];
  variant?: "soft" | "clean";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={item.q}
            className={
              variant === "clean"
                ? "overflow-hidden rounded-2xl border border-canvas-border bg-white transition hover:border-ink-900/10"
                : "overflow-hidden rounded-2xl border border-canvas-border bg-canvas-soft/60 transition"
            }
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={
                  variant === "clean"
                    ? "flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-ink-950 transition hover:text-brand-600 focus:outline-none sm:text-base"
                    : "flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-ink-950 transition hover:bg-white focus:outline-none"
                }
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-ink-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-brand-600" : ""
                  }`}
                />
              </button>
            </h3>

            {/* Keep every FAQ answer permanently in the SSR HTML DOM for full search indexing */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={
                    variant === "clean"
                      ? "border-t border-canvas-border px-5 pb-5 pt-3 text-sm leading-relaxed text-ink-500"
                      : "border-t border-canvas-border/50 bg-white px-5 pb-5 pt-3 text-sm leading-relaxed text-ink-600"
                  }
                >
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
