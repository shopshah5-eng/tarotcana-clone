"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { FAQ_ITEMS, READING_TIERS } from "@/lib/tarot-data";

export function ReadingsBento({
  onOpenBooking,
}: {
  onOpenBooking: (tierId?: string) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="sessions"
      className="relative border-b border-[#EDE5D8]/10 bg-[#070606] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
              [ 04 / PRIVATE SESSIONS &amp; CRAFT ]
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.03em] text-[#EDE5D8]">
              Structured <em className="italic text-[#C89B54]">counsel</em>,
              <br />
              held in confidence.
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-[#EDE5D8]/62">
            Every consultation is recorded, mapped, and archived for your
            private reference. Limited to twelve live sessions per week.
          </p>
        </div>

        {/* Asymmetric BentoGrid (7/5 + 5/7) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {READING_TIERS.map((tier, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-5"
                : idx === 1
                ? "lg:col-span-7"
                : idx === 2
                ? "lg:col-span-7"
                : "lg:col-span-5";

            return (
              <div
                key={tier.id}
                className={`${spanClass} group relative flex flex-col justify-between rounded-[22px] border p-7 transition-[border-color,background-color] duration-200 ease-out sm:p-8 ${
                  tier.featured
                    ? "border-[#C89B54]/45 bg-[#12100E] hover:border-[#C89B54]"
                    : "border-[#EDE5D8]/12 bg-[#0D0C0A] hover:border-[#EDE5D8]/28 hover:bg-[#12100E]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDE5D8]/50">
                    <span>
                      [ {tier.index} ] · {tier.duration}
                    </span>
                    <span className="text-[#C89B54]">{tier.format}</span>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl tracking-tight text-[#EDE5D8]">
                      {tier.title}
                    </h3>
                    <span className="tabular-nums font-serif text-3xl text-[#C89B54]">
                      {tier.price}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[#EDE5D8]/68">
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-[#EDE5D8]/10 pt-5 text-xs text-[#EDE5D8]/60">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          className="h-1 w-1 rounded-full bg-[#C89B54]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/40">
                    {tier.featured ? "MOST REQUESTED" : "OPEN AVAILABILITY"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(tier.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-[transform,background-color,border-color] duration-200 ease-out active:scale-[0.97] ${
                      tier.featured
                        ? "bg-[#C89B54] text-[#070606] hover:bg-[#EDE5D8]"
                        : "border border-[#EDE5D8]/20 bg-transparent text-[#EDE5D8] hover:border-[#C89B54] hover:text-[#C89B54]"
                    }`}
                  >
                    <span>Reserve</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimalist +/- FAQ */}
        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-[#EDE5D8]/10 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
              [ QUESTIONS ]
            </span>
            <h3 className="mt-3 font-serif text-3xl text-[#EDE5D8]">
              Method &amp; Etiquette
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#EDE5D8]/58">
              Clear expectations before you sit at the table.
            </p>
          </div>

          <div className="divide-y divide-[#EDE5D8]/10 border-y border-[#EDE5D8]/10 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-xl text-[#EDE5D8] sm:text-2xl">
                      {item.q}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#EDE5D8]/15 text-[#C89B54]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm leading-relaxed text-[#EDE5D8]/66">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
