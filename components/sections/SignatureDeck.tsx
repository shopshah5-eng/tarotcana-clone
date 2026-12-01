"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCw } from "lucide-react";
import { SIGNATURE_DECK_CARDS, TarotCard } from "@/lib/tarot-deck";
import { TarotCardBack, TarotCardFront } from "@/components/ui/TarotCard3D";

function TiltCard({
  card,
  onSelect,
}: {
  card: TarotCard;
  onSelect: (card: TarotCard) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(card)}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group relative h-[320px] w-[210px] shrink-0 snap-center text-left transition-transform duration-200 ease-out focus:outline-none md:h-[360px] md:w-[236px]"
    >
      <TarotCardFront card={card} />
      <span className="mt-3 block text-center text-[10px] uppercase tracking-[0.2em] text-[#30271F]/55 opacity-0 transition-opacity group-hover:opacity-100">
        Inspect Card ↗
      </span>
    </button>
  );
}

export function SignatureDeck() {
  const [activeCard, setActiveCard] = useState<TarotCard | null>(null);
  const [flipped, setFlipped] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const openCard = (card: TarotCard) => {
    setActiveCard(card);
    setFlipped(false);
  };

  return (
    <section
      id="signature-deck"
      className="hairline-t bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
              05 — Signature Tarot Collection
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]">
              Each card holds a different story.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#30271F]/70">
            Browse nine foundational archetypes from the collection. Drag or
            scroll horizontally, and select any card to flip and read its
            reflection.
          </p>
        </div>
      </div>

      {/* Horizontal Interactive Gallery */}
      <div
        ref={scrollRef}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-10 pt-4 md:px-10"
        style={{ scrollbarWidth: "none" }}
      >
        {SIGNATURE_DECK_CARDS.map((card) => (
          <TiltCard key={card.id} card={card} onSelect={openCard} />
        ))}
      </div>

      {/* Card Preview & 3D Flip Modal */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30271F]/45 p-4 backdrop-blur-sm"
            onClick={() => setActiveCard(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-2xl grid-cols-1 gap-8 rounded-2xl border border-[#B99A6A]/40 bg-[#F8F5EF] p-6 shadow-2xl md:grid-cols-12 md:p-8"
            >
              <button
                type="button"
                aria-label="Close card preview"
                onClick={() => setActiveCard(null)}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#30271F]/15 text-[#30271F] hover:bg-[#FFFFFF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center md:col-span-5">
                <div
                  onClick={() => setFlipped((f) => !f)}
                  className="perspective-1200 h-[310px] w-[200px] cursor-pointer"
                >
                  <div
                    className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                      flipped ? "rotate-y-180" : ""
                    }`}
                  >
                    <div className="backface-hidden absolute inset-0">
                      <TarotCardFront card={activeCard} />
                    </div>
                    <div className="backface-hidden rotate-y-180 absolute inset-0">
                      <TarotCardBack />
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B99A6A] hover:text-[#30271F]"
                >
                  <RotateCw className="h-3 w-3" />
                  Flip Card
                </button>
              </div>

              <div className="flex flex-col justify-center md:col-span-7">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#7D8976]">
                  {activeCard.arcana} Arcana · {activeCard.element}
                </span>
                <h3 className="mt-2 font-serif text-3xl text-[#30271F]">
                  {activeCard.number}. {activeCard.name}
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#30271F]/80">
                  <p>
                    <strong className="font-medium text-[#30271F]">
                      Upright:
                    </strong>{" "}
                    {activeCard.upright}
                  </p>
                  <p>
                    <strong className="font-medium text-[#30271F]">
                      Reversed:
                    </strong>{" "}
                    {activeCard.reversed}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#30271F]/10 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B99A6A]">
                    Reflection Prompt
                  </span>
                  <p className="mt-1 font-serif text-lg italic text-[#30271F]">
                    {activeCard.reflectionPrompt}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
