"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { READER_PROFILE } from "@/lib/site-content";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "My Story", href: "#meet-reader" },
  { label: "My Deck", href: "#signature-deck" },
  { label: "Three-Card Pull", href: "#interactive-reading" },
  { label: "Readings", href: "#services" },
  { label: "Journal", href: "#journal" },
  { label: "Instagram", href: "#instagram" },
];

export function StickyNav({
  onSelectService,
}: {
  onSelectService?: (serviceId: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBookClick = () => {
    setMobileOpen(false);
    if (onSelectService) onSelectService("personal");
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#F8F5EF]/90 backdrop-blur-md border-b border-[#30271F]/10 py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            className="group flex items-baseline gap-2.5 text-[#30271F] focus:outline-none"
          >
            <span className="font-serif text-xl md:text-2xl tracking-tight font-normal">
              {READER_PROFILE.name}
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]">
              Tarot &amp; Reflection
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] uppercase tracking-[0.18em] text-[#30271F]/75 hover:text-[#30271F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBookClick}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#B99A6A]/70 bg-[#FFFFFF]/80 px-5 py-2 text-[11px] uppercase tracking-[0.18em] text-[#30271F] transition-all duration-300 hover:bg-[#30271F] hover:text-[#F8F5EF] hover:border-[#30271F]"
            >
              Book a Reading
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30271F]/15 text-[#30271F]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F8F5EF] px-6 py-8 lg:hidden">
          <div className="flex items-center justify-between border-b border-[#30271F]/10 pb-4">
            <span className="font-serif text-2xl text-[#30271F]">
              {READER_PROFILE.name}
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#30271F]/15 text-[#30271F]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 py-8">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 font-serif text-3xl text-[#30271F] hover:text-[#B99A6A] transition-colors"
              >
                <span className="text-xs font-sans tracking-[0.2em] text-[#B99A6A]">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#30271F]/10 pt-6">
            <button
              type="button"
              onClick={handleBookClick}
              className="w-full rounded-full bg-[#30271F] py-3.5 text-xs uppercase tracking-[0.2em] text-[#F8F5EF]"
            >
              Book a Personal Reading
            </button>
          </div>
        </div>
      )}
    </>
  );
}
