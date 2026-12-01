import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  CompassIcon,
  HeartOutlineIcon,
  SparkleIcon,
  SunIcon,
  VideoCameraIcon,
} from "@/components/tarotcana/Icons";
import { WaveDivider } from "@/components/tarotcana/WaveDivider";
import { TestimonialCarousel } from "@/components/tarotcana/TestimonialCarousel";

export const metadata: Metadata = {
  title: "About Lydia Laboy | Tarotcana",
  description:
    "Discover clarity and guidance through intuitive tarot with Lydia Laboy, Certified Trusted Tarot Advisor and Professional Tarot Reader.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F9F3EA]">
      {/* 1. HERO */}
      <section className="relative bg-[#EFE8DC] pt-16 pb-24 md:pt-20 md:pb-28 px-5 md:px-10 overflow-hidden">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display text-[38px] md:text-[50px] leading-[1.12] text-[#0B2A23]">
              About Tarotcana
            </h1>
            <p className="font-editorial italic text-[24px] md:text-[28px] leading-[1.35] text-[#4A5B55]">
              Discover Clarity &amp; Guidance Through Intuitive Tarot
            </p>
            <div className="pt-3">
              <Link
                href="/readings"
                className="inline-flex items-center justify-center rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all active:scale-[0.97]"
              >
                BOOK A READING
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[460px]">
              <img
                src="/images/lydia-portrait-about.webp"
                alt="Lydia Laboy smiling in front of a large tarot card"
                className="w-full h-auto object-contain rounded-2xl"
              />
              {/* 3 Floating Credential Badges */}
              <div className="mt-4 lg:mt-0 lg:absolute lg:-left-10 lg:top-10 flex items-center gap-2.5 rounded-xl bg-[#FFFDF8]/95 backdrop-blur-md border border-[#D9CFBF] px-4 py-2.5 shadow-md">
                <SparkleIcon className="w-4 h-4 text-[#C6A36B] shrink-0" />
                <span className="font-editorial text-[15px] text-[#0B2A23]">
                  Certified Trusted Tarot Advisor
                </span>
              </div>
              <div className="mt-2.5 lg:mt-0 lg:absolute lg:-right-6 lg:top-1/2 flex items-center gap-2.5 rounded-xl bg-[#FFFDF8]/95 backdrop-blur-md border border-[#D9CFBF] px-4 py-2.5 shadow-md">
                <CompassIcon className="w-4 h-4 text-[#C6A36B] shrink-0" />
                <span className="font-editorial text-[15px] text-[#0B2A23]">
                  Professional Tarot Reader
                </span>
              </div>
              <div className="mt-2.5 lg:mt-0 lg:absolute lg:-left-4 lg:bottom-8 flex items-center gap-2.5 rounded-xl bg-[#FFFDF8]/95 backdrop-blur-md border border-[#D9CFBF] px-4 py-2.5 shadow-md">
                <VideoCameraIcon className="w-4 h-4 text-[#C6A36B] shrink-0" />
                <span className="font-editorial text-[15px] text-[#0B2A23]">
                  Readings via Zoom &amp; Email
                </span>
              </div>
            </div>
          </div>
        </div>
        <WaveDivider fill="#F9F3EA" position="bottom" variant="convex" />
      </section>

      {/* 2. STORY SECTION */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Pull-Quote Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B2A23] text-[#F9F3EA] p-8 md:p-10 shadow-lg">
              <p className="font-editorial italic text-[24px] md:text-[27px] leading-[1.45] text-[#F9F3EA]">
                “It’s not about predicting your future. It’s about empowering
                you to shape it.”
              </p>
              <p className="mt-6 font-display text-[15px] tracking-[0.12em] text-[#C6A36B]">
                LYDIA LABOY
              </p>
            </div>
          </div>

          {/* Right Story */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-[30px] md:text-[36px] text-[#0B2A23]">
              HOW TAROTCANA BEGAN
            </h2>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
              I began my tarot journey when I really needed some clarity a while
              back. The cards helped me so much; they basically became my
              personal guide. This inspired me to assist other people in finding
              their way too.
            </p>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
              That’s when Tarotcana LLC started up. I’m a Certified Trusted
              Tarot Advisor and Professional Tarot Reader, and I aim to give
              folks honest, compassionate, and totally judgment-free guidance.
            </p>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
              Whenever you need help with relationships, career stuff, or just
              personal growth, I can offer accurate readings during our Online
              Intuitive Tarot Sessions.
            </p>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
              An Intuitive Tarot Reading by Lydia Laboy isn’t about predicting
              your future. It’s about empowering you to shape it.
            </p>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#0B2A23] font-medium">
              Welcome to Tarot Services that truly care. Welcome to Tarotcana.
            </p>
          </div>
        </div>
      </section>

      {/* 3. VALUES BAND */}
      <section
        className="relative py-28 md:py-36 px-5 md:px-10 bg-[#0B2A23] bg-cover bg-center text-[#F9F3EA]"
        style={{ backgroundImage: "url('/images/pattern-forest-bg.jpg')" }}
      >
        <WaveDivider fill="#F9F3EA" position="top" variant="swave" />

        <div className="relative z-10 max-w-[1180px] mx-auto">
          <h2 className="font-display text-[30px] md:text-[38px] text-center leading-[1.2] mb-14">
            WHAT EVERY READING{" "}
            <span className="text-[#C6A36B]">STANDS FOR</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F9F3EA]/15">
            <div className="py-6 sm:px-6 text-center flex flex-col items-center">
              <HeartOutlineIcon className="w-7 h-7 text-[#C6A36B] mb-4" />
              <h3 className="font-display text-[18px] tracking-[0.06em] text-[#F9F3EA]">
                HONEST &amp; COMPASSIONATE
              </h3>
              <p className="mt-2 font-editorial text-[17px] text-[#F9F3EA]/80">
                Straightforward insight, shared with care.
              </p>
            </div>

            <div className="py-6 sm:px-6 text-center flex flex-col items-center">
              <SparkleIcon className="w-7 h-7 text-[#C6A36B] mb-4" />
              <h3 className="font-display text-[18px] tracking-[0.06em] text-[#F9F3EA]">
                JUDGMENT-FREE
              </h3>
              <p className="mt-2 font-editorial text-[17px] text-[#F9F3EA]/80">
                A kind, open space for whatever you bring.
              </p>
            </div>

            <div className="py-6 sm:px-6 text-center flex flex-col items-center">
              <SunIcon className="w-7 h-7 text-[#C6A36B] mb-4" />
              <h3 className="font-display text-[18px] tracking-[0.06em] text-[#F9F3EA]">
                EMPOWERING GUIDANCE
              </h3>
              <p className="mt-2 font-editorial text-[17px] text-[#F9F3EA]/80">
                Clarity that helps you make your own choices.
              </p>
            </div>

            <div className="py-6 sm:px-6 text-center flex flex-col items-center">
              <CompassIcon className="w-7 h-7 text-[#C6A36B] mb-4" />
              <h3 className="font-display text-[18px] tracking-[0.06em] text-[#F9F3EA]">
                GUIDANCE-FOCUSED
              </h3>
              <p className="mt-2 font-editorial text-[17px] text-[#F9F3EA]/80">
                Insight and direction, not fortune-telling.
              </p>
            </div>
          </div>
        </div>

        <WaveDivider fill="#F9F3EA" position="bottom" variant="swave" />
      </section>

      {/* 4. KIND WORDS CAROUSEL */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1000px] mx-auto">
          <h2 className="font-display text-[32px] md:text-[38px] text-center text-[#0B2A23] mb-10">
            KIND WORDS
          </h2>
          <TestimonialCarousel />
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <section className="relative py-28 md:py-36 px-5 text-center text-[#F9F3EA] bg-[#0B2A23] overflow-hidden">
        <WaveDivider fill="#F9F3EA" position="top" variant="convex" />
        <img
          src="/images/readings-overhead.webp"
          alt="Tarot cards spread overhead"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0B2A23]/75" aria-hidden="true" />
        <div className="relative z-10 max-w-[740px] mx-auto pt-4">
          <h2 className="font-display text-[34px] md:text-[42px] leading-[1.15]">
            READY FOR CLARITY?
          </h2>
          <p className="mt-3 font-editorial text-[19px] text-[#F9F3EA]/90">
            Book a Zoom session or an email reading, from wherever you are.
          </p>
          <div className="mt-8">
            <Link
              href="/readings"
              className="inline-flex items-center justify-center rounded-full bg-[#C6A36B] hover:bg-[#A8854F] text-[#0B2A23] font-display text-[13px] tracking-[0.14em] px-9 py-3.5 transition-all active:scale-[0.97]"
            >
              BOOK YOUR READING
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
