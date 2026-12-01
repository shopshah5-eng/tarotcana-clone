"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { UserAvatarCircleIcon } from "./Icons";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/readings", label: "READINGS & BOOKING" },
  { href: "/faqs", label: "FAQS & ETHICS" },
  { href: "/blog", label: "BLOG" },
  { href: "/contact", label: "CONTACT" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginSent, setLoginSent] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Top Announcement Bar */}
        <div className="bg-[#0F3D32] text-[#F9F3EA] text-center py-2 px-4 font-ui text-[13px] tracking-[0.02em]">
          <span>Now booking online readings, </span>
          <Link
            href="/readings"
            className="underline underline-offset-2 hover:text-[#E6D3AF] transition-colors"
          >
            reserve your session today.
          </Link>
        </div>

        {/* Main Navbar */}
        <div className="bg-[#F9F3EA]/95 backdrop-blur-md border-b border-[#D9CFBF]/60">
          <div className="max-w-[1320px] mx-auto px-5 md:px-10 h-[96px] md:h-[108px] flex items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="shrink-0 flex items-center"
              aria-label="Tarotcana Home"
            >
              <img
                src="/images/logo.png"
                alt="Tarotcana Logo"
                className="h-[74px] md:h-[86px] w-auto object-contain"
              />
            </Link>

            {/* Center Nav Links */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-7 xl:gap-9"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-display text-[13.5px] tracking-[0.1em] transition-colors whitespace-nowrap ${
                      active
                        ? "text-[#C6A36B]"
                        : "text-[#0B2A23] hover:text-[#C6A36B]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Utilities */}
            <div className="hidden lg:flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLoginSent(false);
                  setLoginOpen(true);
                }}
                className="inline-flex items-center gap-2 font-display text-[13px] tracking-[0.1em] text-[#0B2A23] hover:text-[#C6A36B] transition-colors cursor-pointer"
              >
                <UserAvatarCircleIcon className="w-[26px] h-[26px] text-[#0B2A23]" />
                <span>LOG IN</span>
              </button>

              <Link
                href="/readings"
                className="inline-flex items-center justify-center rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[12.5px] tracking-[0.14em] px-6 py-3 transition-all active:scale-[0.97]"
              >
                BOOK A READING
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#0B2A23] hover:text-[#C6A36B] transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#F9F3EA] border-b border-[#D9CFBF] px-6 py-6 space-y-4 shadow-lg">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`font-display text-[15px] tracking-[0.12em] py-1.5 ${
                      active ? "text-[#C6A36B]" : "text-[#0B2A23]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-[#D9CFBF] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setLoginSent(false);
                  setLoginOpen(true);
                }}
                className="inline-flex items-center gap-2 font-display text-[14px] tracking-[0.1em] text-[#0B2A23]"
              >
                <UserAvatarCircleIcon className="w-6 h-6 text-[#0B2A23]" />
                <span>LOG IN</span>
              </button>
              <Link
                href="/readings"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#173D33] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-6 py-3"
              >
                BOOK A READING
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Member Log In Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2A23]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-[#F9F3EA] border border-[#D9CFBF] p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setLoginOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#4A5B55] hover:text-[#0B2A23] cursor-pointer"
              aria-label="Close login modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <img
                src="/images/logo.png"
                alt="Tarotcana"
                className="h-16 w-auto mx-auto mb-3"
              />
              <h2
                id="login-modal-title"
                className="font-display text-[26px] text-[#0B2A23] tracking-[0.04em]"
              >
                CLIENT LOG IN
              </h2>
              <p className="font-editorial text-[16px] text-[#4A5B55] mt-1">
                Sign in to manage your upcoming Tarotcana bookings.
              </p>
            </div>

            {loginSent ? (
              <div className="rounded-xl bg-[#EFE8DC] border border-[#D9CFBF] p-5 text-center">
                <p className="font-editorial text-[17px] text-[#0B2A23]">
                  If an account exists for <span className="font-semibold">{loginEmail}</span>, a sign-in link has been sent to your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => setLoginOpen(false)}
                  className="mt-4 rounded-full bg-[#173D33] text-[#F9F3EA] font-display text-[12px] tracking-[0.14em] px-6 py-2.5 cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (loginEmail.trim()) setLoginSent(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="member-email"
                    className="block font-ui text-[13px] text-[#4A5B55] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="member-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg bg-[#FFFDF8] border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23] focus:outline-none focus:border-[#173D33]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] py-3 transition-all active:scale-[0.98] cursor-pointer"
                >
                  CONTINUE WITH EMAIL
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
