"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BotanicalSprig, SunMoonMotif } from "@/components/ui/BotanicalMotifs";
import { TarotCardFront } from "@/components/ui/TarotCard3D";
import { FULL_TAROT_DECK } from "@/lib/tarot-deck";

export function HeroEditorial({
  onBookClick,
}: {
  onBookClick: () => void;
}) {
  const featuredCard = FULL_TAROT_DECK[2]; // The High Priestess

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#F8F5EF] pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* Subtle botanical & celestial accents */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 0.55, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute top-24 left-6 hidden lg:block"
      >
        <BotanicalSprig className="w-12 h-20" />
      </motion.div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Typography & CTAs */}
        <div className="lg:col-span-6 lg:pr-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 flex items-center gap-3"
          >
            <SunMoonMotif className="h-7 w-7" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
              The Art of Intuition
            </span>
          </motion.div>

          <h1 className="font-serif text-[clamp(2.85rem,5.4vw,5.1rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#30271F]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="block"
            >
              Sometimes,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22 }}
              className="block italic text-[#30271F]/90"
            >
              the answers are
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="block"
            >
              already within you.
            </motion.span>
          </h1>

          {/* Fine gold line drawing itself */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="my-7 h-[1px] w-28 origin-left bg-[#B99A6A]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-lg text-base leading-relaxed text-[#30271F]/75 md:text-lg"
          >
            Through the quiet language of tarot, I help you pause, reflect, and
            discover a deeper understanding of your journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#30271F] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F8F5EF] transition-all duration-300 hover:bg-[#B99A6A] hover:text-[#FFFFFF]"
            >
              Book a Personal Reading
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <a
              href="#meet-reader"
              className="inline-flex items-center gap-2 rounded-full border border-[#30271F]/20 bg-[#FFFFFF]/60 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#30271F] transition-colors hover:border-[#B99A6A] hover:bg-[#FFFFFF]"
            >
              Discover My World
            </a>
          </motion.div>

          {/* Vertical scroll indicator */}
          <motion.a
            href="#meet-reader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="mt-14 hidden items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#30271F]/55 hover:text-[#30271F] lg:inline-flex"
          >
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#B99A6A]/50"
            >
              <ArrowDown className="h-3 w-3 text-[#B99A6A]" />
            </motion.span>
            <span>Explore her world</span>
          </motion.a>
        </div>

        {/* Right: Art-directed portrait + floating tarot card */}
        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0% round 16px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-2xl border border-[#B99A6A]/30 bg-[#EAE2D5] shadow-[0_28px_70px_rgba(48,39,31,0.12)] lg:ml-auto lg:mr-0"
          >
            <Image
              src="/images/hero-portrait.jpg"
              alt="Clara Vale holding an ivory and gold tarot card in warm morning light"
              fill
              priority
              className="object-cover animate-ken-burns"
              sizes="(max-width: 1024px) 90vw, 448px"
            />
          </motion.div>

          {/* Floating tarot card detail */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -6 }}
            animate={{ opacity: 1, y: [0, -8, 0], rotate: [-4, -2, -4] }}
            transition={{
              opacity: { duration: 0.9, delay: 0.5 },
              y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
              rotate: { repeat: Infinity, duration: 8, ease: "easeInOut" },
            }}
            className="hidden sm:block absolute -bottom-6 left-2 md:left-6 lg:-left-6 h-48 w-32"
          >
            <TarotCardFront card={featuredCard} compact />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
