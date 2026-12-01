"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/lib/tarotcana-data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span className="font-display text-[19px] md:text-[21px] text-[#0B2A23] leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#4A5B55] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#C6A36B]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pt-0 font-editorial text-[17.5px] leading-[1.7] text-[#4A5B55]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
