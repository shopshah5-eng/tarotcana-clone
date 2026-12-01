import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES } from "@/lib/tarotcana-data";
import { ServiceCard } from "@/components/tarotcana/ServiceCard";
import { WaveDivider } from "@/components/tarotcana/WaveDivider";
import {
  ClockIcon,
  MailOutlineIcon,
  SparkleIcon,
  VideoCameraIcon,
} from "@/components/tarotcana/Icons";

export const metadata: Metadata = {
  title: "Readings & Booking | Tarotcana",
  description:
    "Book an online intuitive tarot reading with Lydia Laboy via Zoom or email.",
};

export default function ReadingsPage() {
  return (
    <div className="bg-[#F9F3EA]">
      {/* 1. HEADER & HERO CARD */}
      <section className="pt-14 pb-20 md:pt-20 md:pb-24 px-5 md:px-10 bg-[#F9F3EA]">
        <div className="max-w-[1140px] mx-auto text-center">
          <h1 className="font-display text-[38px] md:text-[50px] leading-[1.15] text-[#0B2A23]">
            Book Your Reading
          </h1>
          <p className="mt-3 font-editorial text-[19px] text-[#4A5B55] max-w-[620px] mx-auto">
            Secure online booking. All times display in your local time at
            checkout.
          </p>

          {/* Wide Hero Photo with Overlapping 3-Column Summary Bar */}
          <div className="mt-10 relative">
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-[16/8] md:aspect-[16/7] bg-[#0B2A23]">
              <img
                src="/images/readings-overhead.webp"
                alt="Overhead tarot spread with candles and crystals"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10 -mt-10 md:-mt-14 mx-auto max-w-[880px] rounded-2xl bg-[#F9F3EA] border border-[#D9CFBF] shadow-lg grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D9CFBF] px-4 py-5">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/booking-calendar/${svc.slug}`}
                  className="py-3 md:py-1 px-4 text-center hover:bg-[#EFE8DC]/60 rounded-xl transition-colors"
                >
                  <p className="font-display text-[22px] text-[#0B2A23]">
                    {svc.summary}
                  </p>
                  <p className="font-ui text-[12px] tracking-[0.14em] text-[#C6A36B] font-bold mt-0.5">
                    {svc.shortTag}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-8 font-display text-[15px] tracking-[0.16em] text-[#4A5B55]">
            Love • Career • Life Challenges • Personal Growth
          </p>
        </div>
      </section>

      {/* 2. FIND THE RIGHT SESSION */}
      <section
        className="relative py-28 md:py-36 px-5 md:px-10 bg-[#EFE8DC] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/pattern-sage-bg.jpg')" }}
      >
        <WaveDivider fill="#F9F3EA" position="top" variant="swave" />

        <div className="relative z-10 max-w-[1160px] mx-auto">
          <div className="text-center max-w-[680px] mx-auto mb-14">
            <h2 className="font-display text-[32px] md:text-[38px] text-[#0B2A23]">
              FIND THE RIGHT SESSION
            </h2>
            <p className="mt-3 font-editorial text-[18.5px] leading-[1.65] text-[#4A5B55]">
              Every reading is with Lydia and focused on your unique needs.
              Payment is taken online to confirm your booking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>

        <WaveDivider fill="#0B2A23" position="bottom" variant="swave" />
      </section>

      {/* 3. BEFORE YOUR READING */}
      <section className="relative py-20 md:py-28 px-5 md:px-10 bg-[#0B2A23] text-[#F9F3EA]">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2 className="font-display text-[32px] md:text-[38px] leading-[1.2]">
              BEFORE YOUR READING
            </h2>
            <div className="mt-8 flex justify-center lg:justify-start">
              <img
                src="/images/ring-gold.png"
                alt=""
                aria-hidden="true"
                className="w-[260px] md:w-[320px] opacity-65 select-none"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-start gap-5 rounded-2xl bg-[#173D33] p-6">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#0B2A23] flex items-center justify-center text-[#C6A36B]">
                <VideoCameraIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-[19px] tracking-[0.05em]">
                  JOIN VIA YOUR ZOOM LINK
                </h3>
                <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                  Your confirmation email includes everything you need to join
                  your online session at your scheduled time.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5 rounded-2xl bg-[#173D33] p-6">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#0B2A23] flex items-center justify-center text-[#C6A36B]">
                <SparkleIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-[19px] tracking-[0.05em]">
                  FIND A QUIET SPACE
                </h3>
                <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                  Choose a calm, private space where you can speak freely and
                  reflect on your questions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5 rounded-2xl bg-[#173D33] p-6">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#0B2A23] flex items-center justify-center text-[#C6A36B]">
                <ClockIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-[19px] tracking-[0.05em]">
                  RESCHEDULING
                </h3>
                <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                  Rescheduling requires 24 hours’ notice, and there are no
                  refunds.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5 rounded-2xl bg-[#173D33] p-6">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#0B2A23] flex items-center justify-center text-[#C6A36B]">
                <MailOutlineIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-[19px] tracking-[0.05em]">
                  EMAIL READINGS
                </h3>
                <p className="mt-1 font-editorial text-[17px] text-[#F9F3EA]/80">
                  Share your questions in the booking form and receive a
                  detailed, intuitive reading in your inbox.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="relative py-28 md:py-36 px-5 text-center text-[#F9F3EA] bg-[#0B2A23] overflow-hidden">
        <WaveDivider fill="#0B2A23" position="top" variant="convex" />
        <img
          src="/images/contact-desk.webp"
          alt="Tarot desk with candles and notebook"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0B2A23]/78" aria-hidden="true" />

        <div className="relative z-10 max-w-[740px] mx-auto pt-4">
          <h2 className="font-display text-[32px] md:text-[42px] leading-[1.15]">
            HAVE A QUESTION BEFORE YOU BOOK?
          </h2>
          <p className="mt-3 font-editorial text-[19px] text-[#F9F3EA]/90">
            Find answers in the FAQs, or send Lydia a note.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/faqs"
              className="inline-flex items-center justify-center rounded-full border border-[#F9F3EA]/80 hover:bg-[#F9F3EA]/10 text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all min-w-[200px]"
            >
              READ THE FAQS
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#C6A36B] hover:bg-[#A8854F] text-[#0B2A23] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all min-w-[200px]"
            >
              CONTACT LYDIA
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
