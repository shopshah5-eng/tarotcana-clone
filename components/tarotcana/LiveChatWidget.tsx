"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { SparkleFilledIcon } from "./Icons";

export function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          className="mb-3 w-[340px] max-w-[calc(100vw-2.5rem)] rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Live Chat"
        >
          {/* Chat Header */}
          <div className="bg-[#173D33] text-[#F9F3EA] px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <SparkleFilledIcon className="w-4 h-4 text-[#E6D3AF]" />
              <div>
                <p className="font-ui text-[15px] font-bold leading-tight">
                  Live Chat
                </p>
                <p className="font-ui text-[11.5px] text-[#F9F3EA]/75">
                  Tarotcana
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-[#F9F3EA]/80 hover:text-white cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-5 space-y-4 bg-[#F9F3EA]">
            {submitted ? (
              <div className="rounded-xl bg-[#EFE8DC] border border-[#D9CFBF] p-4 text-center">
                <p className="font-editorial text-[16px] text-[#0B2A23]">
                  Thank you, {fullName || "friend"}. Lydia will reach out to{" "}
                  <span className="font-semibold">{email}</span> as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setOpen(false);
                  }}
                  className="mt-3 text-[12px] font-ui underline text-[#173D33] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="font-ui text-[13px] text-[#4A5B55] leading-relaxed">
                  Share your details to connect with us. We&apos;ll respond as soon as possible.
                </p>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-lg bg-[#FFFDF8] border border-[#D9CFBF] px-3.5 py-2 font-ui text-[13.5px] text-[#0B2A23] placeholder:text-[#8C8272] focus:outline-none focus:border-[#173D33]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email *"
                  className="w-full rounded-lg bg-[#FFFDF8] border border-[#D9CFBF] px-3.5 py-2 font-ui text-[13.5px] text-[#0B2A23] placeholder:text-[#8C8272] focus:outline-none focus:border-[#173D33]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full rounded-lg bg-[#FFFDF8] border border-[#D9CFBF] px-3.5 py-2 font-ui text-[13.5px] text-[#0B2A23] placeholder:text-[#8C8272] focus:outline-none focus:border-[#173D33]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-ui text-[13px] font-medium py-2.5 transition-colors cursor-pointer"
                >
                  Send Details
                </button>
              </form>
            )}
          </div>

          {/* Offline composer bar */}
          <div className="bg-[#EFE8DC] border-t border-[#D9CFBF] px-4 py-2.5 text-center">
            <span className="font-ui text-[12px] text-[#8C8272]">
              The chat is currently offline.
            </span>
          </div>
        </div>
      )}

      {/* Floating Pill Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] border border-[#F9F3EA]/25 px-5 py-3 shadow-xl transition-all active:scale-[0.97] cursor-pointer"
        aria-label="Get in touch live chat"
      >
        <SparkleFilledIcon className="w-4 h-4 text-[#F9F3EA]" />
        <span className="font-editorial text-[16px] tracking-[0.02em]">
          Get in touch
        </span>
      </button>
    </div>
  );
}
