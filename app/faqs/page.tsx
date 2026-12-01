import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ALL_FAQS,
  ETHICS_PRINCIPLES,
  PLEASE_NOTE_ITEMS,
} from "@/lib/tarotcana-data";
import { FaqAccordion } from "@/components/tarotcana/FaqAccordion";
import { SparkleFilledIcon } from "@/components/tarotcana/Icons";
import { WaveDivider } from "@/components/tarotcana/WaveDivider";

export const metadata: Metadata = {
  title: "FAQs & Ethics | Tarotcana",
  description:
    "What to expect from a reading, how sessions work, and the ethical principles behind every reading at Tarotcana.",
};

export default function FaqsPage() {
  return (
    <div className="bg-[#F9F3EA]">
      {/* 1. HERO */}
      <section className="relative min-h-[380px] md:min-h-[460px] flex items-center overflow-hidden bg-[#F9F3EA] px-5 md:px-10 py-20">
        <img
          src="/images/faq-hero-desktop.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F9F3EA] via-[#F9F3EA]/90 to-[#F9F3EA]/20"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1140px] mx-auto w-full">
          <div className="max-w-[580px]">
            <h1 className="font-display text-[38px] md:text-[50px] leading-[1.12] text-[#0B2A23]">
              Questions &amp; Code of Ethics
            </h1>
            <p className="mt-4 font-editorial text-[19px] leading-[1.65] text-[#4A5B55]">
              What to expect from a reading, how sessions work, and the
              principles behind every reading at Tarotcana.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FAQ SECTION */}
      <section className="py-16 md:py-24 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-4">
            <h2 className="font-display text-[28px] md:text-[34px] leading-[1.2] text-[#0B2A23]">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="font-editorial text-[18px] leading-[1.65] text-[#4A5B55]">
              Still have a question? Send a note and Lydia will get back to you.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[12.5px] tracking-[0.14em] px-7 py-3 transition-all active:scale-[0.97]"
              >
                CONTACT LYDIA
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={ALL_FAQS} />
          </div>
        </div>
      </section>

      {/* 3. CODE OF ETHICS */}
      <section
        className="relative py-28 md:py-36 px-5 md:px-10 bg-[#0B2A23] bg-cover bg-center text-[#F9F3EA]"
        style={{ backgroundImage: "url('/images/pattern-emerald-bg.jpg')" }}
      >
        <WaveDivider fill="#F9F3EA" position="top" variant="swave" />

        <div className="relative z-10 max-w-[1100px] mx-auto">
          <h2 className="font-display text-[30px] md:text-[38px] text-center leading-[1.2] mb-14">
            THE PRINCIPLES BEHIND{" "}
            <span className="text-[#C6A36B]">EVERY READING</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ETHICS_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0B2A23]/80 border border-[#C6A36B]/25 p-7"
              >
                <h3 className="font-display text-[18px] tracking-[0.08em] text-[#C6A36B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-editorial text-[17.5px] leading-[1.65] text-[#F9F3EA]/85">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-12 text-center font-editorial italic text-[18.5px] text-[#E6D3AF] max-w-[780px] mx-auto">
            Adhering to these ethical principles will help me build trust,
            credibility, and a positive reputation for my tarot business while
            providing valuable guidance and support to my clients.
          </p>
        </div>

        <WaveDivider fill="#F9F3EA" position="bottom" variant="swave" />
      </section>

      {/* 4. PLEASE NOTE DISCLAIMER BOX */}
      <section className="py-16 md:py-24 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[900px] mx-auto rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] p-8 md:p-12 shadow-xs">
          <h2 className="font-display text-[26px] md:text-[30px] text-[#0B2A23] mb-6">
            PLEASE NOTE
          </h2>
          <ul className="space-y-4">
            {PLEASE_NOTE_ITEMS.map((note) => (
              <li key={note} className="flex items-start gap-3.5">
                <SparkleFilledIcon className="w-4 h-4 text-[#C6A36B] mt-1.5 shrink-0" />
                <span className="font-editorial text-[18px] leading-[1.65] text-[#4A5B55]">
                  {note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
