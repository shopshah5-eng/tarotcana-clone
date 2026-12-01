"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SITE_INFO } from "@/lib/tarotcana-data";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "./Icons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0B2A23] text-[#F9F3EA] pt-14 pb-10 px-5 md:px-10">
      <div className="max-w-[1140px] mx-auto">
        {/* Floating Cream Newsletter Card */}
        <div className="bg-[#F9F3EA] text-[#0B2A23] rounded-[24px] px-6 py-8 md:px-12 md:py-10 shadow-xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-[140px_1fr_1.15fr] items-center gap-8">
            {/* Logo */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/logo.png"
                alt="Tarotcana"
                className="h-[118px] w-auto object-contain"
              />
            </div>

            {/* Copy */}
            <div className="text-center lg:text-left">
              <h2 className="font-display text-[25px] md:text-[28px] leading-[1.2] text-[#0B2A23]">
                JOIN THE TAROTCANA CIRCLE
              </h2>
              <p className="font-editorial text-[16px] text-[#4A5B55] mt-2">
                Occasional updates and insights. Unsubscribe anytime.
              </p>
            </div>

            {/* Form */}
            <div>
              {subscribed ? (
                <div className="rounded-xl bg-[#EFE8DC] border border-[#D9CFBF] px-5 py-4 text-center font-editorial text-[17px] text-[#0B2A23]">
                  Thank you for joining the Tarotcana Circle.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      aria-label="Your email address"
                      className="flex-1 rounded-lg bg-[#FFFDF8] border border-[#D9CFBF] px-4 py-2.5 font-ui text-[14px] text-[#0B2A23] placeholder:text-[#8C8272] focus:outline-none focus:border-[#173D33]"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-ui text-[14px] font-medium px-7 py-2.5 transition-all active:scale-[0.97] cursor-pointer shrink-0"
                    >
                      Subscribe
                    </button>
                  </div>
                  <label className="flex items-center gap-2.5 cursor-pointer font-ui text-[12.5px] text-[#4A5B55]">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="h-4 w-4 rounded border-[#D9CFBF] accent-[#173D33]"
                    />
                    <span>Yes, send me Tarotcana Circle emails. *</span>
                  </label>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          <div>
            <h3 className="font-display text-[15px] tracking-[0.12em] text-[#C6A36B] mb-4">
              TAROTCANA LLC
            </h3>
            <p className="font-editorial text-[16px] leading-[1.65] text-[#F9F3EA]/85 max-w-[260px]">
              Intuitive tarot readings by Lydia Laboy, online via Zoom and
              email, nationwide.
            </p>
          </div>

          <div>
            <h3 className="font-display text-[15px] tracking-[0.12em] text-[#C6A36B] mb-4">
              MENU
            </h3>
            <ul className="space-y-2 font-editorial text-[16px] text-[#F9F3EA]/85">
              <li>
                <Link href="/" className="hover:text-[#C6A36B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C6A36B] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/readings" className="hover:text-[#C6A36B] transition-colors">
                  Readings &amp; Booking
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#C6A36B] transition-colors">
                  FAQs &amp; Ethics
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#C6A36B] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C6A36B] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[15px] tracking-[0.12em] text-[#C6A36B] mb-4">
              CONTACT
            </h3>
            <ul className="space-y-2 font-editorial text-[16px] text-[#F9F3EA]/85">
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="hover:text-[#C6A36B] transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="hover:text-[#C6A36B] transition-colors"
                >
                  {SITE_INFO.phone}
                </a>
              </li>
              <li className="text-[#F9F3EA]/70">By appointment only</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[15px] tracking-[0.12em] text-[#C6A36B] mb-4">
              FOLLOW
            </h3>
            <div className="flex items-center gap-4 text-[#F9F3EA]">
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
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[#C6A36B]/25 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 font-ui text-[12.5px] text-[#F9F3EA]/65">
          <p className="text-center md:text-left">{SITE_INFO.disclaimer}</p>
          <p className="shrink-0">
            © 2026 Tarotcana LLC · Powered by{" "}
            <a
              href="https://www.gozoek.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#C6A36B] transition-colors"
            >
              Gozoek.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
