"use client";

import { useState } from "react";

export type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={item.question}
            className={`overflow-hidden rounded-2xl border bg-white/75 transition-all duration-500 motion-reduce:transition-none ${
              isOpen
                ? "border-[#d4a353] shadow-[0_18px_40px_-22px_rgba(139,30,45,0.45)]"
                : "border-[#e4d5c5] hover:border-[#d4b896]"
            }`}
          >
            <h2>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span
                  className={`font-serif text-lg leading-snug transition-colors duration-300 sm:text-xl ${
                    isOpen ? "text-[#8b1e2d]" : "text-[#4a3b30]"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 motion-reduce:transition-none ${
                    isOpen
                      ? "rotate-180 border-[#8b1e2d] bg-[#8b1e2d] text-[#fdf5e6]"
                      : "border-[#d4b896] bg-[#faf6f1] text-[#a67c52]"
                  }`}
                >
                  <span className="absolute h-[2px] w-3.5 rounded bg-current" />
                  <span
                    className={`absolute h-3.5 w-[2px] rounded bg-current transition-transform duration-500 motion-reduce:transition-none ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h2>

            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`mx-5 border-t border-[#e4d5c5]/80 pb-5 pt-4 text-[16px] leading-7 text-[#5c4a3d] transition-all duration-500 motion-reduce:transition-none sm:mx-6 sm:text-[17px] sm:leading-8 ${
                    isOpen
                      ? "translate-y-0 opacity-100 delay-100"
                      : "-translate-y-2 opacity-0"
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
