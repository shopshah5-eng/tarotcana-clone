"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { JOURNEY_CHAPTERS } from "@/lib/site-content";

export function HerJourney() {
  return (
    <section
      id="journey"
      className="hairline-t bg-[#EAE2D5] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            03 — Her Journey
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]">
            Every journey begins with a question.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#30271F]/70">
            Four chapters tracing how a quiet personal practice grew into a
            space for reflective sessions. (Placeholder milestones ready for her
            real story.)
          </p>
        </div>

        <div className="mt-14 space-y-12 md:space-y-16">
          {JOURNEY_CHAPTERS.map((chapter, index) => (
            <motion.article
              key={chapter.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: index * 0.05 }}
              className="grid grid-cols-1 items-center gap-8 border-t border-[#30271F]/12 pt-10 md:grid-cols-12"
            >
              <div className="md:col-span-2">
                <span className="font-serif text-5xl font-light text-[#B99A6A] md:text-6xl">
                  {chapter.number}
                </span>
              </div>

              <div className="md:col-span-5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#7D8976]">
                  {chapter.subtitle}
                </span>
                <h3 className="mt-2 font-serif text-3xl font-light text-[#30271F]">
                  {chapter.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#30271F]/78">
                  {chapter.body}
                </p>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#30271F]/10 bg-[#F8F5EF]">
                  <Image
                    src={chapter.image}
                    alt={chapter.caption}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 768px) 92vw, 420px"
                  />
                </div>
                <p className="mt-2.5 text-xs italic text-[#30271F]/60">
                  {chapter.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
