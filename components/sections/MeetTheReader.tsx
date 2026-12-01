"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SignatureScript } from "@/components/ui/BotanicalMotifs";
import { READER_PROFILE } from "@/lib/site-content";

export function MeetTheReader() {
  return (
    <section
      id="meet-reader"
      className="hairline-t bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: Natural Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-5"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#30271F]/10 bg-[#EAE2D5] shadow-[0_20px_50px_rgba(48,39,31,0.08)]">
            <Image
              src="/images/about-portrait.jpg"
              alt="Clara Vale writing in her studio journal beside a tarot deck"
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              sizes="(max-width: 1024px) 92vw, 420px"
            />
          </div>
        </motion.div>

        {/* Right: Editorial Introduction */}
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-[11px] uppercase tracking-[0.24em] text-[#7D8976]"
          >
            02 — The Woman Behind the Cards
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]"
          >
            Hello, I&apos;m {READER_PROFILE.name}.
          </motion.h2>

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="mt-6 border-l-2 border-[#B99A6A] pl-6 font-serif text-xl italic leading-relaxed text-[#30271F]/90 md:text-2xl"
          >
            &ldquo;More than a reader, I&apos;m someone who believes every person
            carries a story worth understanding.&rdquo;
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="mt-6 space-y-4 text-base leading-relaxed text-[#30271F]/75"
          >
            <p>
              Over time, tarot became my way of exploring emotions, questions,
              possibilities, and the quiet moments in life when we need to pause
              and listen to ourselves.
            </p>
            <p>
              My sessions are unhurried, grounded, and conversational. Rather
              than handing down rigid predictions, we sit together with the
              symbolism of the cards to bring language to what you already sense
              beneath the surface.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="mt-8 flex items-center gap-6"
          >
            <SignatureScript className="h-12 w-40" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C9A6A0]">
              Placeholder Bio · Replace with real reader story
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
