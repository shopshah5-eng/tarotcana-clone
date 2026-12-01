"use client";

import React, { useState } from "react";
import { SITE_INFO } from "@/lib/tarotcana-data";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/tarotcana/Icons";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [readingType, setReadingType] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !consent) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F9F3EA] py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1140px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <h1 className="font-display text-[38px] md:text-[50px] leading-[1.12] text-[#0B2A23]">
            Get in Touch
          </h1>
          <p className="mt-4 font-editorial text-[19px] leading-[1.65] text-[#4A5B55]">
            If you’re curious about our tarot reading services, want to learn
            more about how our sessions work, or have any special requests, feel
            free to reach out.
          </p>
        </div>

        {/* Asymmetric 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Photo + Overlapping Dark Green Contact Card */}
          <div className="lg:col-span-5 relative pb-12 lg:pb-16">
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/4.8] bg-[#0B2A23]">
              <img
                src="/images/contact-desk.webp"
                alt="Tarot desk with candles and a notebook"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-5 lg:mt-0 lg:absolute lg:bottom-0 lg:right-0 lg:left-8 rounded-2xl bg-[#0F3D32] text-[#F9F3EA] p-7 shadow-xl">
              <h2 className="font-display text-[20px] tracking-[0.06em] text-[#C6A36B]">
                CONTACT LYDIA
              </h2>
              <p className="mt-2 font-editorial text-[16.5px] text-[#F9F3EA]/85">
                By appointment only. The booking calendar reflects current
                availability.
              </p>

              <div className="mt-4 space-y-1.5 font-ui text-[14.5px]">
                <p>
                  <a
                    href={SITE_INFO.emailHref}
                    className="hover:text-[#C6A36B] transition-colors"
                  >
                    {SITE_INFO.email}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="hover:text-[#C6A36B] transition-colors"
                  >
                    {SITE_INFO.phone}
                  </a>
                </p>
              </div>

              <div className="mt-5 flex items-center gap-4 text-[#F9F3EA]">
                <a
                  href={SITE_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#C6A36B] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#C6A36B] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_INFO.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="hover:text-[#C6A36B] transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_INFO.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-[#C6A36B] transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] p-7 md:p-10 shadow-xs">
            <h2 className="font-display text-[26px] text-[#0B2A23] mb-6">
              SEND A MESSAGE
            </h2>

            {submitted ? (
              <div className="rounded-xl bg-[#EFE8DC] border border-[#D9CFBF] p-8 text-center space-y-3">
                <p className="font-display text-[22px] text-[#0B2A23]">
                  MESSAGE RECEIVED
                </p>
                <p className="font-editorial text-[18px] text-[#4A5B55]">
                  Thank you, {name}. Lydia will respond to{" "}
                  <span className="font-semibold text-[#0B2A23]">{email}</span>{" "}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setReadingType("");
                    setMessage("");
                    setConsent(false);
                  }}
                  className="mt-2 inline-flex rounded-full bg-[#173D33] text-[#F9F3EA] font-display text-[12px] tracking-[0.14em] px-6 py-2.5 cursor-pointer"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg bg-[#F9F3EA]/50 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23] focus:outline-none focus:border-[#173D33]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg bg-[#F9F3EA]/50 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23] focus:outline-none focus:border-[#173D33]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (312) 000-0000"
                      className="w-full rounded-lg bg-[#F9F3EA]/50 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23] placeholder:text-[#8C8272] focus:outline-none focus:border-[#173D33]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-reading-type"
                      className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5"
                    >
                      Preferred reading type
                    </label>
                    <select
                      id="contact-reading-type"
                      value={readingType}
                      onChange={(e) => setReadingType(e.target.value)}
                      className="w-full rounded-lg bg-[#F9F3EA]/50 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23] focus:outline-none focus:border-[#173D33]"
                    >
                      <option value="">Choose one</option>
                      <option value="30-Minute Intuitive Tarot Reading via Zoom">
                        30-Minute Intuitive Tarot Reading via Zoom
                      </option>
                      <option value="15-Minute Intuitive Tarot Reading via Zoom">
                        15-Minute Intuitive Tarot Reading via Zoom
                      </option>
                      <option value="Intuitive Tarot Reading via Email">
                        Intuitive Tarot Reading via Email
                      </option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5"
                  >
                    How can I help? *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg bg-[#F9F3EA]/50 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23] focus:outline-none focus:border-[#173D33]"
                  />
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer font-ui text-[13.5px] text-[#4A5B55]">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="h-4 w-4 rounded border-[#D9CFBF] accent-[#173D33]"
                  />
                  <span>
                    I agree to be contacted by Tarotcana about my inquiry.
                  </span>
                </label>

                <button
                  type="submit"
                  className="rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-8 py-3.5 transition-all active:scale-[0.97] cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
