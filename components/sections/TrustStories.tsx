"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SESSION_EXPECTATIONS } from "@/lib/site-content";

export function TrustStories() {
  return (
    <section
      id="trust"
      className="hairline-t bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            10 — Trust &amp; Transparency
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.08] text-[#30271F]">
            Some conversations stay with us.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#30271F]/70">
            Rather than displaying placeholder praise as real client reviews,
            this space is reserved for verified client reflections once
            published. Here is what you can genuinely expect from every session:
          </p>

          <div className="mt-8 space-y-6 border-t border-[#30271F]/12 pt-8">
            {SESSION_EXPECTATIONS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="flex gap-5"
              >
                <span className="font-serif text-xl text-[#B99A6A]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-[#30271F]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#30271F]/75">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#30271F]/10 bg-[#EAE2D5]">
            <Image
              src="/images/ritual-still-life.jpg"
              alt="Tarot cards, linen journal, and dried sage prepared for a session"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 92vw, 420px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
