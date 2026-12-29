"use client";

import { useId, useState } from "react";
import styles from "./home.module.css";
import type { FaqItem } from "./home-content";

export function HomeFaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-white/[0.07] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111113]">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left text-[15px] font-semibold text-white transition-colors hover:text-[#e6cf9a] focus-visible:bg-white/[0.03] focus-visible:outline-none sm:px-8 sm:py-6 sm:text-base"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? "rotate-45 border-[#c9a961]/60 text-[#e6cf9a]" : "border-white/15 text-[#a3a3ab]"
                  }`}
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              className={`${styles.faqPanel} ${isOpen ? styles.faqPanelOpen : ""}`}
            >
              <div className="overflow-hidden">
                <p
                  className={`px-6 pb-6 text-[15px] leading-relaxed text-[#a3a3ab] sm:px-8 ${
                    isOpen ? "visible" : "invisible"
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
