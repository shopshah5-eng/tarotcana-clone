"use client";

import { motion } from "framer-motion";
import { PHILOSOPHY_PRINCIPLES } from "@/lib/site-content";
import { SunMoonMotif } from "@/components/ui/BotanicalMotifs";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="hairline-t bg-[#F8F5EF] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 text-center md:px-10">
        <div className="mx-auto mb-6 flex justify-center">
          <SunMoonMotif className="h-10 w-10" />
        </div>
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
          04 — Her Philosophy
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="mx-auto mt-5 max-w-4xl font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] font-light leading-[1.12] text-[#30271F] text-balance"
        >
          Tarot isn&apos;t about controlling tomorrow.{" "}
          <span className="italic text-[#B99A6A]">
            It&apos;s about understanding today.
          </span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#30271F]/12 pt-12 text-left md:grid-cols-3 md:gap-10">
          {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="border-l border-[#B99A6A]/50 pl-6"
            >
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B99A6A]">
                {item.number}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-normal text-[#30271F]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#30271F]/75">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-xs tracking-wide text-[#30271F]/55">
          Offered as a reflective spiritual practice—never as a substitute for
          medical, legal, or financial counsel.
        </p>
      </div>
    </section>
  );
}
