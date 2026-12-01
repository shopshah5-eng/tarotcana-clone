"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/tarotcana-data";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(1); // Starts on Sarah M like tarotcana.com/about

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <div className="relative max-w-[780px] mx-auto">
      <div className="rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] px-8 py-10 md:px-14 md:py-12 text-center shadow-xs">
        <p className="font-editorial italic text-[20px] md:text-[23px] leading-[1.65] text-[#0B2A23]">
          “{current.quote}”
        </p>
        <div className="mt-7">
          <p className="font-display text-[16px] tracking-[0.08em] text-[#C6A36B]">
            {current.author}
          </p>
          <p className="font-ui text-[13px] text-[#4A5B55] mt-0.5">
            {current.location}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="w-10 h-10 rounded-full border border-[#D9CFBF] bg-[#FFFDF8] hover:border-[#0B2A23] text-[#0B2A23] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.author}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? "w-6 bg-[#173D33]" : "w-2 bg-[#D9CFBF]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="w-10 h-10 rounded-full border border-[#D9CFBF] bg-[#FFFDF8] hover:border-[#0B2A23] text-[#0B2A23] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
