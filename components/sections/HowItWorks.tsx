"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HOW_IT_WORKS_STEPS } from "@/lib/site-content";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="hairline-t bg-[#EAE2D5] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-xl">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            09 — How a Session Works
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]">
            From booking to reflection.
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Connecting animated horizontal line on desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] origin-left bg-[#B99A6A]/55"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="relative"
              >
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#B99A6A] bg-[#F8F5EF] font-serif text-lg text-[#30271F]">
                  {step.number}
                </div>

                <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-xl border border-[#30271F]/10 bg-[#F8F5EF]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 92vw, 280px"
                  />
                </div>

                <h3 className="mt-5 font-serif text-2xl text-[#30271F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#30271F]/75">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
