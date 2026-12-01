"use client";

import type { ArcanaCard } from "@/lib/tarot-data";
import { ArcanaSigil } from "./ArcanaSigil";

interface TarotCardFaceProps {
  card: ArcanaCard;
  reversed?: boolean;
  label?: string;
}

export function TarotCardFace({ card, reversed = false, label }: TarotCardFaceProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-[22px] border border-[#C89B54]/30 bg-[#12100E] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
      {/* Double-Bezel Inner Concentric Frame */}
      <div className="flex h-full w-full flex-col justify-between rounded-[14px] border border-[#EDE5D8]/12 bg-gradient-to-b from-[#171411] via-[#100E0C] to-[#0A0908] p-4 sm:p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDE5D8]/55">
          <span>[ {card.numeral} ]</span>
          <span>{reversed ? "REVERSED" : card.element}</span>
        </div>

        <div
          className={`my-auto flex flex-col items-center justify-center py-4 transition-transform duration-500 ${
            reversed ? "rotate-180" : ""
          }`}
        >
          <ArcanaSigil sigil={card.sigil} className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>

        <div className="border-t border-[#EDE5D8]/10 pt-3 text-center">
          {label && (
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
              {label}
            </p>
          )}
          <h3 className="font-serif text-2xl tracking-tight text-[#EDE5D8]">
            {card.name}
          </h3>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#EDE5D8]/45">
            {card.archetype}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TarotCardBack({ indexLabel }: { indexLabel?: string }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-[22px] border border-[#EDE5D8]/15 bg-[#12100E] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
      <div className="flex h-full w-full flex-col items-center justify-between rounded-[14px] border border-[#C89B54]/25 bg-[#0B0A09] p-5">
        <div className="flex w-full items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-[#C89B54]/60">
          <span>VESPERA</span>
          <span>{indexLabel ?? "ARCANA"}</span>
        </div>

        <svg
          viewBox="0 0 120 160"
          fill="none"
          className="h-36 w-28 opacity-75"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="104"
            height="144"
            rx="6"
            stroke="#C89B54"
            strokeOpacity="0.35"
            strokeWidth="0.75"
          />
          <circle
            cx="60"
            cy="80"
            r="34"
            stroke="#C89B54"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          <polygon
            points="60,30 88,80 60,130 32,80"
            stroke="#EDE5D8"
            strokeOpacity="0.28"
            strokeWidth="0.75"
          />
          <circle cx="60" cy="80" r="4" fill="#C89B54" fillOpacity="0.75" />
        </svg>

        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#EDE5D8]/45">
          TAP TO REVEAL
        </span>
      </div>
    </div>
  );
}
