"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { MAJOR_ARCANA, type ArcanaCard } from "@/lib/tarot-data";
import { ArcanaSigil } from "@/components/ui/ArcanaSigil";

export function ArcanaArchive() {
  const [activeCard, setActiveCard] = useState<ArcanaCard | null>(null);

  return (
    <section
      id="archive"
      className="relative border-b border-[#EDE5D8]/10 bg-[#0A0908] px-5 py-24 sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
              [ ARCANA INDEX · 12 PLATES ]
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.96] tracking-[-0.03em] text-[#EDE5D8]">
              Study the <em className="italic text-[#C89B54]">archetypes</em>.
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-[#EDE5D8]/58">
            Select any plate to inspect its upright signal, shadow inversion,
            and presiding inquiry.
          </p>
        </div>

        {/* 1px Swiss Hairline Index Grid */}
        <div className="grid grid-cols-2 border-t border-l border-[#EDE5D8]/10 sm:grid-cols-3 lg:grid-cols-4">
          {MAJOR_ARCANA.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveCard(card)}
              className="group flex cursor-pointer flex-col justify-between border-r border-b border-[#EDE5D8]/10 bg-[#0A0908] p-5 text-left transition-colors duration-200 hover:bg-[#12100E]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDE5D8]/45">
                <span>[ {card.numeral} ]</span>
                <span className="text-[#C89B54] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  INSPECT
                </span>
              </div>

              <div className="my-5 flex justify-center">
                <ArcanaSigil
                  sigil={card.sigil}
                  className="h-20 w-20 opacity-80 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:opacity-100"
                />
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#EDE5D8]">
                  {card.name}
                </h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#EDE5D8]/45">
                  {card.archetype}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Editorial Client Reflection Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#EDE5D8]/10 pt-12 md:grid-cols-2">
          <blockquote className="border-l border-[#C89B54]/45 pl-5">
            <p className="font-serif text-xl leading-snug text-[#EDE5D8]/88">
              &ldquo;No vague mysticism—just an uncannily sharp mirror that
              helped me restructure a two-year founder impasse in forty-five
              minutes.&rdquo;
            </p>
            <footer className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/45">
              MARA K. · ARCHITECTURAL DIRECTOR, ZÜRICH
            </footer>
          </blockquote>

          <blockquote className="border-l border-[#C89B54]/45 pl-5">
            <p className="font-serif text-xl leading-snug text-[#EDE5D8]/88">
              &ldquo;The written dossier after my Year-Ahead Wheel became the
              quietest strategic document on my desk all year.&rdquo;
            </p>
            <footer className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/45">
              DEVON R. · CREATIVE PRODUCER, NEW YORK
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Card Meaning Inspection Modal */}
      <AnimatePresence>
        {activeCard && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="arcana-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveCard(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-md rounded-[22px] border border-[#C89B54]/35 bg-[#12100E] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-7"
            >
              <div className="flex items-start justify-between border-b border-[#EDE5D8]/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
                    [ {activeCard.numeral} ] · {activeCard.element}
                  </span>
                  <h3
                    id="arcana-modal-title"
                    className="mt-1 font-serif text-3xl text-[#EDE5D8]"
                  >
                    {activeCard.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCard(null)}
                  aria-label="Close card meaning"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EDE5D8]/15 text-[#EDE5D8]/70 hover:border-[#C89B54] hover:text-[#EDE5D8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-5 flex justify-center">
                <ArcanaSigil sigil={activeCard.sigil} className="h-28 w-28" />
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C89B54]">
                    UPRIGHT SIGNAL
                  </span>
                  <p className="mt-1 leading-relaxed text-[#EDE5D8]/78">
                    {activeCard.upright}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E2A24]">
                    SHADOW INVERSION
                  </span>
                  <p className="mt-1 leading-relaxed text-[#EDE5D8]/68">
                    {activeCard.shadow}
                  </p>
                </div>

                <div className="border-t border-[#EDE5D8]/10 pt-3">
                  <p className="font-serif text-base italic text-[#EDE5D8]/85">
                    &ldquo;{activeCard.question}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
