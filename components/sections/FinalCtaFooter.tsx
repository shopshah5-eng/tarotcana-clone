"use client";

import { ArrowUpRight } from "lucide-react";
import { READER_PROFILE } from "@/lib/site-content";
import { SunMoonMotif } from "@/components/ui/BotanicalMotifs";

export function FinalCtaFooter({ onBookClick }: { onBookClick: () => void }) {
  return (
    <footer className="hairline-t bg-[#F8F5EF] text-[#30271F]">
      {/* Section 14A: Final Emotional CTA */}
      <div className="mx-auto max-w-5xl px-6 py-24 text-center md:px-10 md:py-32">
        <div className="mx-auto mb-6 flex justify-center">
          <SunMoonMotif className="h-10 w-10" />
        </div>
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
          14 — A Personal Invitation
        </span>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.1] text-[#30271F] text-balance">
          Your next chapter begins with{" "}
          <span className="italic text-[#B99A6A]">a moment of reflection.</span>
        </h2>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-2 rounded-full bg-[#30271F] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F8F5EF] transition-colors hover:bg-[#B99A6A]"
          >
            Book Your Reading
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <a
            href={READER_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#30271F]/20 bg-[#FFFFFF] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#30271F] transition-colors hover:border-[#B99A6A]"
          >
            Follow My Journey
          </a>
        </div>
      </div>

      {/* Section 14B: Luxury Ivory Footer */}
      <div className="border-t border-[#B99A6A]/35 bg-[#F8F5EF] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <span className="font-serif text-2xl text-[#30271F]">
              {READER_PROFILE.name}
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#30271F]/70">
              An intimate space for tarot, quiet reflection, and thoughtful
              conversations—crafted to help you listen to your own intuition.
            </p>
          </div>

          <div className="md:col-span-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B99A6A]">
              Explore
            </span>
            <ul className="mt-3 space-y-2 text-sm text-[#30271F]/75">
              <li>
                <a href="#meet-reader" className="hover:text-[#30271F]">
                  My Story
                </a>
              </li>
              <li>
                <a href="#signature-deck" className="hover:text-[#30271F]">
                  The Deck
                </a>
              </li>
              <li>
                <a href="#interactive-reading" className="hover:text-[#30271F]">
                  Three-Card Pull
                </a>
              </li>
              <li>
                <a href="#journal" className="hover:text-[#30271F]">
                  Journal
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B99A6A]">
              Offerings
            </span>
            <ul className="mt-3 space-y-2 text-sm text-[#30271F]/75">
              <li>
                <a href="#services" className="hover:text-[#30271F]">
                  Quick Reading
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#30271F]">
                  Deep Reading
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#30271F]">
                  Personal Session
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#30271F]">
                  Book Online
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B99A6A]">
              Connect
            </span>
            <ul className="mt-3 space-y-2 text-sm text-[#30271F]/75">
              <li>{READER_PROFILE.email}</li>
              <li>{READER_PROFILE.instagramHandle}</li>
              <li>{READER_PROFILE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-[#30271F]/10 px-6 pt-8 text-xs text-[#30271F]/55 md:flex-row md:px-10">
          <p>
            © {new Date().getFullYear()} {READER_PROFILE.name}. All rights
            reserved.
          </p>
          <p className="max-w-xl">
            Disclaimer: Tarot readings are for personal reflection and
            spiritual insight only and do not constitute medical, legal,
            psychological, or financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
