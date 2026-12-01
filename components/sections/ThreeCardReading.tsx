"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shuffle, RotateCcw, Share2, Check } from "lucide-react";
import {
  FULL_TAROT_DECK,
  DrawnCard,
  synthesizeThreeCardReading,
} from "@/lib/tarot-deck";
import { TarotCardBack, TarotCardFront } from "@/components/ui/TarotCard3D";

const POSITIONS: ("Past" | "Present" | "Future")[] = [
  "Past",
  "Present",
  "Future",
];

export function ThreeCardReading({
  onBookPersonal,
}: {
  onBookPersonal: () => void;
}) {
  const [question, setQuestion] = useState("");
  const [allowReversed, setAllowReversed] = useState(true);
  const [isShuffling, setIsShuffling] = useState(false);
  const [drawn, setDrawn] = useState<DrawnCard[]>([]);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const [copied, setCopied] = useState(false);

  const handleDrawThree = () => {
    setIsShuffling(true);
    setRevealed([false, false, false]);

    setTimeout(() => {
      const pool = [...FULL_TAROT_DECK];
      const picks: DrawnCard[] = [];
      for (let i = 0; i < 3; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        const [card] = pool.splice(idx, 1);
        picks.push({
          card,
          reversed: allowReversed ? Math.random() < 0.3 : false,
          position: POSITIONS[i],
        });
      }
      setDrawn(picks);
      setIsShuffling(false);
    }, 550);
  };

  const toggleReveal = (index: number) => {
    setRevealed((prev) => prev.map((val, i) => (i === index ? true : val)));
  };

  const revealAll = () => setRevealed([true, true, true]);

  const handleReset = () => {
    setDrawn([]);
    setRevealed([false, false, false]);
    setQuestion("");
  };

  const allRevealed = drawn.length === 3 && revealed.every(Boolean);

  const handleShare = async () => {
    if (!allRevealed) return;
    const summary = drawn
      .map(
        (d) =>
          `${d.position}: ${d.card.name}${d.reversed ? " (Reversed)" : ""}`
      )
      .join(" · ");
    const text = question
      ? `My Three-Card Reflection ("${question}"): ${summary}`
      : `My Three-Card Reflection: ${summary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="interactive-reading"
      className="hairline-t bg-[#F8F5EF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            06 — Interactive Three-Card Spread
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] font-light leading-[1.08] text-[#30271F]">
            Take a breath. Trust your intuition.{" "}
            <span className="italic">Choose your cards.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#30271F]/70">
            Drawn from a complete 78-card Rider-Waite-aligned deck. This
            self-guided interactive spread offers general reflection and is
            separate from Clara&apos;s personalized one-to-one sessions.
          </p>
        </div>

        {/* Controls */}
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#30271F]/12 bg-[#FFFFFF] p-5 shadow-[0_12px_32px_rgba(48,39,31,0.05)] md:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Optional: Hold a question in mind..."
              className="w-full rounded-full border border-[#30271F]/15 bg-[#F8F5EF] px-5 py-3 text-sm text-[#30271F] placeholder:text-[#30271F]/45 focus:border-[#B99A6A] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleDrawThree}
              disabled={isShuffling}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#30271F] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F8F5EF] transition-colors hover:bg-[#B99A6A] disabled:opacity-60"
            >
              <Shuffle className={`h-3.5 w-3.5 ${isShuffling ? "animate-spin" : ""}`} />
              {drawn.length ? "Draw Again" : "Shuffle & Draw"}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#30271F]/65">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={allowReversed}
                onChange={(e) => setAllowReversed(e.target.checked)}
                className="accent-[#B99A6A]"
              />
              <span>Include reversed card orientations</span>
            </label>

            {drawn.length > 0 && (
              <div className="flex items-center gap-4">
                {!allRevealed && (
                  <button
                    type="button"
                    onClick={revealAll}
                    className="uppercase tracking-[0.16em] text-[#B99A6A] hover:text-[#30271F]"
                  >
                    Reveal All
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 uppercase tracking-[0.16em] text-[#30271F]/60 hover:text-[#30271F]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Spread Display */}
        {drawn.length === 0 ? (
          <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
            {POSITIONS.map((pos, i) => (
              <motion.button
                key={pos}
                type="button"
                onClick={handleDrawThree}
                whileHover={{ y: -6 }}
                className="group flex flex-col items-center focus:outline-none"
              >
                <div
                  className={`aspect-[2/3] w-full max-w-[180px] transition-transform duration-300 ${
                    isShuffling ? "animate-pulse scale-95" : ""
                  } ${i === 1 ? "-translate-y-2" : ""}`}
                >
                  <TarotCardBack />
                </div>
                <span className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[#30271F]/55 group-hover:text-[#B99A6A]">
                  {pos}
                </span>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="mt-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {drawn.map((item, idx) => {
                const isFlipped = revealed[idx];
                return (
                  <div key={item.card.id} className="flex flex-col items-center">
                    <span className="mb-3 text-[10px] uppercase tracking-[0.24em] text-[#B99A6A]">
                      0{idx + 1} · {item.position}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleReveal(idx)}
                      aria-label={`Reveal ${item.position} card`}
                      className="perspective-1200 h-[320px] w-[210px] cursor-pointer focus:outline-none"
                    >
                      <div
                        className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                          isFlipped ? "rotate-y-180" : ""
                        }`}
                      >
                        <div className="backface-hidden absolute inset-0">
                          <TarotCardBack />
                        </div>
                        <div className="backface-hidden rotate-y-180 absolute inset-0">
                          <TarotCardFront
                            card={item.card}
                            reversed={item.reversed}
                          />
                        </div>
                      </div>
                    </button>

                    <div className="mt-5 min-h-[110px] text-center max-w-xs">
                      {!isFlipped ? (
                        <button
                          type="button"
                          onClick={() => toggleReveal(idx)}
                          className="text-xs uppercase tracking-[0.18em] text-[#7D8976] underline underline-offset-4 hover:text-[#30271F]"
                        >
                          Tap card to reveal
                        </button>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <p className="text-sm leading-relaxed text-[#30271F]/80">
                            {item.reversed
                              ? item.card.reversed
                              : item.card.upright}
                          </p>
                          <p className="mt-2 font-serif text-sm italic text-[#7D8976]">
                            {item.card.reflectionPrompt}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {allRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#B99A6A]/40 bg-[#FFFFFF] p-7 text-center shadow-sm"
              >
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#B99A6A]">
                  Combined Synthesis
                </span>
                <p className="mt-3 font-serif text-xl leading-relaxed text-[#30271F]">
                  {synthesizeThreeCardReading(drawn)}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center gap-2 rounded-full border border-[#30271F]/20 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#30271F] hover:border-[#B99A6A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7D8976]" />
                        Copied Summary
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        Copy Reading
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onBookPersonal}
                    className="inline-flex items-center gap-2 rounded-full bg-[#30271F] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F8F5EF] hover:bg-[#B99A6A]"
                  >
                    Book a Personal 1:1 Reading
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
