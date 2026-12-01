"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/site-content";

const CATEGORIES = ["All", "Rituals", "The Deck", "Portraits", "Journals"];

export function PortfolioGallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<
    (typeof GALLERY_ITEMS)[number] | null
  >(null);

  const visible =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="hairline-t bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
              07 — Readings &amp; Rituals
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]">
              Moments, symbols and stories.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  filter === cat
                    ? "bg-[#30271F] text-[#F8F5EF]"
                    : "border border-[#30271F]/15 text-[#30271F]/70 hover:border-[#B99A6A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Masonry Columns */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visible.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              onClick={() => setLightboxItem(item)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-[#30271F]/10 bg-[#F8F5EF] text-left focus:outline-none"
            >
              <div className={`relative w-full ${item.aspect} overflow-hidden`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 92vw, 380px"
                />
              </div>
              <div className="p-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B99A6A]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl text-[#30271F]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#30271F]/65">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30271F]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-[#F8F5EF] p-4 md:p-6"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#30271F] shadow"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  className="object-contain bg-[#EAE2D5]"
                  sizes="(max-width: 1024px) 94vw, 760px"
                />
              </div>
              <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B99A6A]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#30271F]">
                    {lightboxItem.title}
                  </h3>
                </div>
                <p className="max-w-sm text-xs text-[#30271F]/70">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
