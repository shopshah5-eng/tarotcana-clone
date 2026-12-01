"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Shuffle, ArrowUpRight } from "lucide-react";
import { MAJOR_ARCANA, type ArcanaCard } from "@/lib/tarot-data";
import { TarotCardBack, TarotCardFace } from "@/components/ui/TarotCardFace";

interface DrawnSlot {
  position: string;
  card: ArcanaCard;
  reversed: boolean;
  revealed: boolean;
}

const POSITIONS = ["I · PAST", "II · THRESHOLD", "III · HORIZON"];

function pickThreeCards(): DrawnSlot[] {
  const pool = [...MAJOR_ARCANA];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return POSITIONS.map((position, idx) => ({
    position,
    card: pool[idx],
    reversed: Math.random() < 0.25,
    revealed: false,
  }));
}

const INITIAL_SPREAD: DrawnSlot[] = [
  { position: POSITIONS[0], card: MAJOR_ARCANA[4], reversed: false, revealed: false },
  { position: POSITIONS[1], card: MAJOR_ARCANA[7], reversed: false, revealed: false },
  { position: POSITIONS[2], card: MAJOR_ARCANA[9], reversed: false, revealed: false },
];

export function TarotSpreadPeak({
  onOpenBooking,
}: {
  onOpenBooking: (tierId?: string) => void;
}) {
  const [slots, setSlots] = useState<DrawnSlot[]>(INITIAL_SPREAD);
  const [shuffleKey, setShuffleKey] = useState(0);

  const revealedSlots = slots.filter((s) => s.revealed);
  const allRevealed = revealedSlots.length === 3;

  const handleShuffle = () => {
    setShuffleKey((k) => k + 1);
    setSlots(pickThreeCards());
  };

  const handleReveal = (index: number) => {
    setSlots((prev) =>
      prev.map((slot, idx) =>
        idx === index ? { ...slot, revealed: true } : slot
      )
    );
  };

  return (
    <section
      id="ritual"
      className="relative border-b border-[#EDE5D8]/10 bg-[#0B0A09] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#EDE5D8]/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
              [ 03 / INTERACTIVE RITUAL ]
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.03em] text-[#EDE5D8]">
              Draw a <em className="italic text-[#C89B54]">three-card</em>{" "}
              threshold.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#EDE5D8]/18 bg-[#12100E] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EDE5D8] transition-[transform,border-color,background-color] duration-200 ease-out hover:border-[#C89B54] hover:bg-[#191613] active:scale-[0.97]"
            >
              {revealedSlots.length > 0 ? (
                <RotateCcw className="h-3.5 w-3.5 text-[#C89B54]" />
              ) : (
                <Shuffle className="h-3.5 w-3.5 text-[#C89B54]" />
              )}
              <span>
                {revealedSlots.length > 0 ? "Reset & Shuffle" : "Shuffle Deck"}
              </span>
            </button>
          </div>
        </div>

        {/* 3-Card Stage */}
        <div
          key={shuffleKey}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8"
        >
          {slots.map((slot, idx) => (
            <motion.div
              key={`${shuffleKey}-${slot.position}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDE5D8]/50">
                <span>{slot.position}</span>
                <span>{slot.revealed ? "REVEALED" : "FACE DOWN"}</span>
              </div>

              <button
                type="button"
                onClick={() => handleReveal(idx)}
                aria-label={`Reveal ${slot.position} card`}
                className="perspective-1200 group relative aspect-[2/3] w-full cursor-pointer text-left focus:outline-none"
              >
                <div
                  className="preserve-3d relative h-full w-full transition-transform duration-700"
                  style={{
                    transform: slot.revealed
                      ? "rotateY(180deg)"
                      : "rotateY(0deg)",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {/* Front (Face-Down Card Back) */}
                  <div className="backface-hidden absolute inset-0 transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                    <TarotCardBack indexLabel={slot.position} />
                  </div>

                  {/* Back (Revealed Card Face) */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0">
                    <TarotCardFace
                      card={slot.card}
                      reversed={slot.reversed}
                      label={slot.position}
                    />
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Synthesized Reading Output */}
        <AnimatePresence mode="wait">
          {revealedSlots.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 rounded-[22px] border border-[#EDE5D8]/12 bg-[#12100E] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#EDE5D8]/10 pb-5 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
                    SPREAD SYNTHESIS · {revealedSlots.length}/3 DRAWN
                  </span>
                  <h3 className="mt-1 font-serif text-2xl text-[#EDE5D8]">
                    {allRevealed
                      ? "Your three-card threshold is complete."
                      : "Tap the remaining cards to complete the arc."}
                  </h3>
                </div>

                {allRevealed && (
                  <button
                    type="button"
                    onClick={() => onOpenBooking("threshold")}
                    className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-[#C89B54] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#070606] transition-transform duration-200 hover:bg-[#EDE5D8] active:scale-[0.97]"
                  >
                    <span>Unpack in Live Session</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {slots.map((slot) =>
                  slot.revealed ? (
                    <div
                      key={slot.position}
                      className="rounded-xl border border-[#EDE5D8]/8 bg-[#0A0908] p-5"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#C89B54]">
                        <span>{slot.position}</span>
                        <span>
                          {slot.card.numeral} ·{" "}
                          {slot.reversed ? "SHADOW" : "UPRIGHT"}
                        </span>
                      </div>
                      <h4 className="mt-2 font-serif text-xl text-[#EDE5D8]">
                        {slot.card.name}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#EDE5D8]/72">
                        {slot.reversed ? slot.card.shadow : slot.card.upright}
                      </p>
                      <p className="mt-3 border-t border-[#EDE5D8]/10 pt-3 font-serif text-sm italic text-[#EDE5D8]/58">
                        &ldquo;{slot.card.question}&rdquo;
                      </p>
                    </div>
                  ) : (
                    <div
                      key={slot.position}
                      className="flex items-center justify-center rounded-xl border border-dashed border-[#EDE5D8]/12 p-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDE5D8]/30"
                    >
                      AWAITING {slot.position}
                    </div>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
