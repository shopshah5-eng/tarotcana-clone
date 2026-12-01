"use client";

import Image from "next/image";
import { TarotCard } from "@/lib/tarot-deck";

function MotifGlyph({ motif }: { motif: TarotCard["motif"] }) {
  switch (motif) {
    case "sun":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <circle cx="24" cy="24" r="9" stroke="#B99A6A" strokeWidth="1.2" />
          <path
            d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4.2 4.2M33.3 33.3l4.2 4.2M37.5 10.5l-4.2 4.2M14.7 33.3l-4.2 4.2"
            stroke="#B99A6A"
            strokeWidth="1"
          />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M28 10a14 14 0 1 0 10 24A11 11 0 0 1 28 10Z"
            stroke="#B99A6A"
            strokeWidth="1.2"
            fill="#B99A6A"
            fillOpacity="0.12"
          />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 6l3.8 14.2L42 24l-14.2 3.8L24 42l-3.8-14.2L6 24l14.2-3.8L24 6Z"
            stroke="#B99A6A"
            strokeWidth="1.1"
            fill="#B99A6A"
            fillOpacity="0.1"
          />
        </svg>
      );
    case "chalice":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M14 12h20c0 9-4 15-10 15s-10-6-10-15ZM24 27v11M17 38h14"
            stroke="#B99A6A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sword":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 7v29M17 30h14M24 7l3 5h-6l3-5Z"
            stroke="#B99A6A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "wand":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 39V11M24 11c3 2 5 5 5 8M24 18c-3 1-5 4-5 7"
            stroke="#7D8976"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "pentacle":
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <circle cx="24" cy="24" r="14" stroke="#B99A6A" strokeWidth="1.1" />
          <path
            d="M24 12l3.4 9.5H37l-7.6 5.6 2.8 9.4-8.2-5.7-8.2 5.7 2.8-9.4L11 21.5h9.6L24 12Z"
            stroke="#B99A6A"
            strokeWidth="1"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 39V11M24 28c-6-2-9-6-9-11 5 1 8 5 9 11ZM24 22c6-2 9-6 9-11-5 1-8 5-9 11Z"
            stroke="#7D8976"
            strokeWidth="1.1"
          />
        </svg>
      );
  }
}

export function TarotCardBack({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-xl border border-[#B99A6A]/50 bg-[#EAE2D5] shadow-[0_14px_34px_rgba(48,39,31,0.10)] ${className}`}
    >
      <Image
        src="/images/tarot-card-back.jpg"
        alt="Illustrated ivory and gold tarot card back"
        fill
        className="object-cover"
        sizes="(max-width: 768px) 180px, 240px"
      />
      <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#B99A6A]/45" />
    </div>
  );
}

export function TarotCardFront({
  card,
  reversed = false,
  compact = false,
  className = "",
}: {
  card: TarotCard;
  reversed?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between rounded-xl border border-[#B99A6A]/55 bg-[#FFFFFF] p-4 text-[#30271F] shadow-[0_16px_40px_rgba(48,39,31,0.10)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#B99A6A]/35" />

      <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#B99A6A]">
        <span>{card.number}</span>
        <span>{card.element}</span>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center my-auto">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full border border-[#B99A6A]/35 bg-[#F8F5EF] transition-transform duration-500 ${
            reversed ? "rotate-180" : ""
          }`}
        >
          <MotifGlyph motif={card.motif} />
        </div>
        {!compact && (
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {card.keywords.slice(0, 2).map((kw) => (
              <span
                key={kw}
                className="text-[9px] uppercase tracking-[0.16em] text-[#7D8976]"
              >
                {kw}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 text-center">
        <p className="font-serif text-lg leading-tight text-[#30271F]">
          {card.name}
        </p>
        {reversed && (
          <span className="mt-0.5 inline-block text-[9px] uppercase tracking-[0.2em] text-[#C9A6A0]">
            Reversed
          </span>
        )}
      </div>
    </div>
  );
}
