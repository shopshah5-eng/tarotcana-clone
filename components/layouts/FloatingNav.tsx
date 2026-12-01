"use client";

import { ArrowUpRight } from "lucide-react";

interface FloatingNavProps {
  onOpenBooking: (tierId?: string) => void;
}

export function FloatingNav({ onOpenBooking }: FloatingNavProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-5 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex w-full max-w-4xl items-center justify-between rounded-full border border-[#EDE5D8]/12 bg-[#12100E]/72 px-4 py-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-5"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm tracking-tight text-[#EDE5D8] transition-opacity duration-200 hover:opacity-80"
        >
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#C89B54]"
            aria-hidden="true"
          />
          <span className="font-serif text-lg italic tracking-normal">
            Vespera Arcana
          </span>
        </a>

        <div className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EDE5D8]/65 md:flex">
          <a
            href="#manifesto"
            className="transition-colors duration-200 hover:text-[#EDE5D8]"
          >
            Ethos
          </a>
          <a
            href="#ritual"
            className="transition-colors duration-200 hover:text-[#EDE5D8]"
          >
            3-Card Draw
          </a>
          <a
            href="#archive"
            className="transition-colors duration-200 hover:text-[#EDE5D8]"
          >
            Archive
          </a>
          <a
            href="#sessions"
            className="transition-colors duration-200 hover:text-[#EDE5D8]"
          >
            Sessions
          </a>
        </div>

        <button
          type="button"
          onClick={() => onOpenBooking("sovereign")}
          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C89B54]/40 bg-[#C89B54]/12 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EDE5D8] transition-[transform,background-color,border-color] duration-200 ease-out hover:border-[#C89B54] hover:bg-[#C89B54]/22 active:scale-[0.97]"
        >
          <span>Book Reading</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C89B54] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </nav>
    </header>
  );
}
