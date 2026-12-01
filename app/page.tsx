import React from "react";
import Link from "next/link";
import {
  HOME_FAQS,
  SERVICES,
  SITE_INFO,
  TESTIMONIALS,
} from "@/lib/tarotcana-data";
import {
  CalendarCheckIcon,
  FacebookIcon,
  InstagramIcon,
  LockIcon,
  QuoteMarksIcon,
  SparkleIcon,
  TarotCardsIcon,
  TikTokIcon,
  VideoCameraIcon,
  YouTubeIcon,
} from "@/components/tarotcana/Icons";
import { WaveDivider } from "@/components/tarotcana/WaveDivider";
import { ServiceCard } from "@/components/tarotcana/ServiceCard";
import { FaqAccordion } from "@/components/tarotcana/FaqAccordion";

export default function HomePage() {
  const [featuredTestimonial, ...secondaryTestimonials] = TESTIMONIALS;

  return (
    <div className="bg-[#F9F3EA]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] md:min-h-[760px] flex items-center justify-center overflow-hidden bg-[#0B2A23] text-center px-5 py-24">
        <img
          src="/images/hero-table.webp"
          alt="Tarot table with green candle, framed tarot card, and brass chalice"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B2A23]/65 via-[#0B2A23]/55 to-[#0B2A23]/75"
          aria-hidden="true"
        />
        {/* Celestial Gold Ring */}
        <img
          src="/images/ring-gold.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[490px] md:w-[580px] opacity-40 select-none"
        />

        <div className="relative z-10 max-w-[820px] mx-auto pb-8">
          <h1 className="font-display text-[36px] sm:text-[46px] md:text-[54px] leading-[1.12] tracking-[0.02em] text-[#F9F3EA] text-balance">
            FIND CLARITY AND DIRECTION
            <span className="block text-[#C6A36B] mt-1">WITH TAROTCANA</span>
          </h1>
          <p className="mt-5 font-editorial text-[18px] md:text-[21px] leading-[1.6] text-[#F9F3EA]/90 max-w-[600px] mx-auto">
            Intuitive tarot readings online. Personal, honest, judgment-free
            guidance.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/readings"
              className="inline-flex items-center justify-center rounded-full bg-[#C6A36B] hover:bg-[#A8854F] text-[#0B2A23] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all active:scale-[0.97] min-w-[210px]"
            >
              BOOK A READING
            </Link>
            <Link
              href="/readings"
              className="inline-flex items-center justify-center rounded-full border border-[#F9F3EA]/80 hover:bg-[#F9F3EA]/10 text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all active:scale-[0.97] min-w-[230px]"
            >
              GET AN EMAIL READING
            </Link>
          </div>
        </div>

        <WaveDivider fill="#F9F3EA" position="bottom" variant="convex" />
      </section>

      {/* 2. INTRO VALUE-PROP BAND */}
      <section className="py-16 md:py-24 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1040px] mx-auto text-center">
          <h2 className="font-display text-[30px] md:text-[38px] leading-[1.2] text-[#0B2A23] text-balance">
            GUIDANCE THAT MEETS YOU WHERE YOU ARE
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#D9CFBF]">
            <div className="pb-10 md:pb-0 md:pr-12 flex flex-col items-center">
              <div className="text-[#C6A36B] mb-4">
                <VideoCameraIcon className="w-8 h-8" />
              </div>
              <h3 className="font-display text-[20px] tracking-[0.06em] text-[#0B2A23]">
                ONLINE, NATIONWIDE
              </h3>
              <p className="mt-2.5 font-editorial text-[18px] leading-[1.65] text-[#4A5B55] max-w-[340px]">
                Live readings via Zoom, or a detailed reading delivered by email.
              </p>
            </div>

            <div className="pt-10 md:pt-0 md:pl-12 flex flex-col items-center">
              <div className="text-[#C6A36B] mb-4">
                <CalendarCheckIcon className="w-8 h-8" />
              </div>
              <h3 className="font-display text-[20px] tracking-[0.06em] text-[#0B2A23]">
                BY APPOINTMENT
              </h3>
              <p className="mt-2.5 font-editorial text-[18px] leading-[1.65] text-[#4A5B55] max-w-[360px]">
                The booking calendar shows current availability. Pick the time
                that suits you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CHOOSE YOUR READING */}
      <section className="py-14 md:py-20 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-[32px] md:text-[38px] leading-[1.2] text-[#0B2A23]">
                CHOOSE YOUR READING
              </h2>
              <Link
                href="/readings"
                className="mt-5 inline-flex items-center justify-center rounded-full border border-[#0B2A23] hover:bg-[#0B2A23] hover:text-[#F9F3EA] text-[#0B2A23] font-display text-[12.5px] tracking-[0.14em] px-7 py-2.5 transition-colors"
              >
                VIEW ALL READINGS
              </Link>
            </div>
            <p className="font-editorial text-[18px] leading-[1.65] text-[#4A5B55] max-w-[440px]">
              Three ways to connect with Lydia, each one personal, honest and
              focused on your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. THREE SIMPLE STEPS TO CLARITY */}
      <section
        className="relative py-28 md:py-36 px-5 md:px-10 bg-[#EFE8DC] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/pattern-sage-bg.jpg')" }}
      >
        <WaveDivider fill="#F9F3EA" position="top" variant="swave" />

        <div className="relative z-10 max-w-[1160px] mx-auto">
          <div className="mb-12 md:mb-14">
            <h2 className="font-display text-[32px] md:text-[38px] leading-[1.2] text-[#0B2A23]">
              THREE SIMPLE STEPS TO CLARITY
            </h2>
            <p className="mt-3 font-editorial text-[18px] text-[#4A5B55]">
              Booking is quick and secure, and everything happens online.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            {/* Left Cutout Composition */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <img
                src="/images/ring-gold.png"
                alt=""
                aria-hidden="true"
                className="w-[340px] sm:w-[430px] max-w-full opacity-75 select-none"
              />
              <img
                src="/images/tarot-spread-cutout.webp"
                alt="Three green and gold tarot cards with crystals and eucalyptus"
                className="absolute w-[310px] sm:w-[400px] max-w-[92%] object-contain drop-shadow-xl"
              />
            </div>

            {/* Right 3 Stacked Emerald Cards */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-5 rounded-2xl bg-[#0B2A23] text-[#F9F3EA] p-6 shadow-md">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#173D33] flex items-center justify-center text-[#C6A36B]">
                  <TarotCardsIcon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-[20px] tracking-[0.04em] text-[#F9F3EA]">
                    CHOOSE YOUR READING
                  </h3>
                  <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                    A 15 or 30-minute Zoom session, or a reading by email.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl bg-[#0B2A23] text-[#F9F3EA] p-6 shadow-md">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#173D33] flex items-center justify-center text-[#C6A36B]">
                  <LockIcon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-[20px] tracking-[0.04em] text-[#F9F3EA]">
                    BOOK &amp; PAY SECURELY
                  </h3>
                  <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                    Pick a time that suits you and pay online to confirm.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-2xl bg-[#0B2A23] text-[#F9F3EA] p-6 shadow-md">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#173D33] flex items-center justify-center text-[#C6A36B]">
                  <SparkleIcon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-[20px] tracking-[0.04em] text-[#F9F3EA]">
                    MEET ON ZOOM OR RECEIVE BY EMAIL
                  </h3>
                  <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                    Join from a quiet space, or open your reading in your inbox.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider fill="#F9F3EA" position="bottom" variant="swave" />
      </section>

      {/* 5. HONEST, COMPASSIONATE GUIDANCE / MEET LYDIA */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-[32px] md:text-[38px] leading-[1.2] text-[#0B2A23]">
              HONEST, COMPASSIONATE GUIDANCE
            </h2>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
              I’m Lydia Laboy, a Certified Trusted Tarot Advisor and
              Professional Tarot Reader, and I aim to give folks honest,
              compassionate, and totally judgment-free guidance.
            </p>
            <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
              An Intuitive Tarot Reading by Lydia Laboy isn’t about predicting
              your future. It’s about empowering you to shape it.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all active:scale-[0.97]"
              >
                MEET LYDIA
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px]">
              <img
                src="/images/lydia-portrait-home.webp"
                alt="Lydia Laboy smiling in a warm candlelit tarot sanctuary"
                className="w-full rounded-2xl object-cover shadow-lg aspect-[4/4.3]"
              />
              <div className="absolute -bottom-5 left-4 sm:-left-6 inline-flex items-center gap-3 rounded-xl bg-[#FFFDF8] border border-[#D9CFBF] px-5 py-3.5 shadow-lg">
                <SparkleIcon className="w-5 h-5 text-[#0B2A23] shrink-0" />
                <span className="font-editorial text-[16px] text-[#0B2A23]">
                  Certified Trusted Tarot Advisor
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT CLIENTS SAY */}
      <section
        className="relative py-28 md:py-36 px-5 md:px-10 bg-[#0B2A23] bg-cover bg-center text-[#F9F3EA]"
        style={{ backgroundImage: "url('/images/pattern-forest-bg.jpg')" }}
      >
        <WaveDivider fill="#F9F3EA" position="top" variant="swave" />

        <div className="relative z-10 max-w-[1160px] mx-auto">
          <h2 className="font-display text-[32px] md:text-[38px] text-center leading-[1.2] mb-12">
            WHAT CLIENTS <span className="text-[#C6A36B]">SAY</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Left Testimonial */}
            <div className="lg:col-span-6 rounded-2xl bg-[#173D33] p-8 md:p-10 flex flex-col justify-between shadow-lg">
              <div>
                <QuoteMarksIcon className="w-8 h-8 text-[#C6A36B] mb-6" />
                <p className="font-editorial italic text-[21px] md:text-[23px] leading-[1.6] text-[#F9F3EA]">
                  {featuredTestimonial.quote}
                </p>
              </div>
              <div className="mt-8">
                <p className="font-display text-[16px] tracking-[0.08em] text-[#C6A36B]">
                  {featuredTestimonial.author}
                </p>
                <p className="font-ui text-[13px] text-[#F9F3EA]/70 mt-0.5">
                  {featuredTestimonial.location}
                </p>
              </div>
            </div>

            {/* Right Stacked Testimonials */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {secondaryTestimonials.map((item) => (
                <div
                  key={item.author}
                  className="flex-1 rounded-2xl border border-[#F9F3EA]/20 bg-[#0B2A23]/45 p-7 md:p-8 flex flex-col justify-between"
                >
                  <p className="font-editorial italic text-[17.5px] leading-[1.65] text-[#F9F3EA]/90">
                    {item.quote}
                  </p>
                  <div className="mt-5">
                    <p className="font-display text-[15px] tracking-[0.08em] text-[#C6A36B]">
                      {item.author}
                    </p>
                    <p className="font-ui text-[13px] text-[#F9F3EA]/70 mt-0.5">
                      {item.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <WaveDivider fill="#F9F3EA" position="bottom" variant="swave" />
      </section>

      {/* 7. QUESTIONS, ANSWERED */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-[32px] md:text-[38px] leading-[1.2] text-[#0B2A23]">
              QUESTIONS, ANSWERED
            </h2>
            <p className="font-editorial text-[18px] leading-[1.65] text-[#4A5B55]">
              A few things clients often ask before booking their first reading.
            </p>
            <div>
              <Link
                href="/faqs"
                className="inline-flex items-center justify-center rounded-full border border-[#0B2A23] hover:bg-[#0B2A23] hover:text-[#F9F3EA] text-[#0B2A23] font-display text-[12.5px] tracking-[0.14em] px-7 py-2.5 transition-colors"
              >
                VIEW ALL FAQS
              </Link>
            </div>
            <div className="pt-4">
              <img
                src="/images/faqs-windowsill.webp"
                alt="Crystals and tarot deck resting on a wooden windowsill"
                className="w-full rounded-2xl object-cover shadow-md aspect-[4/3]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CTA BANNER */}
      <section className="relative py-28 md:py-36 px-5 text-center text-[#F9F3EA] bg-[#0B2A23] overflow-hidden">
        <WaveDivider fill="#F9F3EA" position="top" variant="convex" />

        <img
          src="/images/cta-candles.webp"
          alt="Warm glowing candles in an evening tarot sanctuary"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[#0B2A23]/72"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[760px] mx-auto pt-4">
          <h2 className="font-display text-[34px] md:text-[44px] leading-[1.15] text-[#F9F3EA]">
            READY FOR CLARITY?
          </h2>
          <p className="font-display text-[22px] md:text-[26px] leading-[1.3] text-[#C6A36B] mt-2">
            YOUR READING IS A FEW CLICKS AWAY
          </p>
          <p className="mt-4 font-editorial text-[18px] text-[#F9F3EA]/90">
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

          <div className="mt-7 flex items-center justify-center gap-5 text-[#F9F3EA]">
            <a
              href={SITE_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#C6A36B] transition-colors"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a
              href={SITE_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#C6A36B] transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={SITE_INFO.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="hover:text-[#C6A36B] transition-colors"
            >
              <TikTokIcon className="w-5 h-5" />
            </a>
            <a
              href={SITE_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:text-[#C6A36B] transition-colors"
            >
              <YouTubeIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
