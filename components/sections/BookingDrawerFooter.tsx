"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { READING_TIERS } from "@/lib/tarot-data";

export function ClosingDoorFooter({
  onOpenBooking,
}: {
  onOpenBooking: (tierId?: string) => void;
}) {
  return (
    <footer className="relative bg-[#070606] px-5 pt-24 pb-10 sm:px-10 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        {/* Closing Door CTA */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#EDE5D8]/12 pb-16 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
              [ 05 / THE DOOR ]
            </span>
            <h2 className="mt-3 max-w-[14ch] font-serif text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.92] tracking-[-0.035em] text-[#EDE5D8]">
              Sit down when the <em className="italic text-[#C89B54]">signal</em>{" "}
              is quiet.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking("sovereign")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EDE5D8] px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#070606] transition-[transform,background-color] duration-200 ease-out hover:bg-[#C89B54] active:scale-[0.97]"
          >
            <span>Book a Private Sitting</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Meta Row */}
        <div className="mt-10 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EDE5D8]/45 sm:flex-row">
          <span>VESPERA ARCANA · PRIVATE COUNSEL</span>
          <span>BY APPOINTMENT · WORLDWIDE ENCRYPTED VIDEO</span>
          <span>© 2026</span>
        </div>

        {/* Monumental Wordmark */}
        <div className="mt-12 overflow-hidden pt-4">
          <p
            aria-hidden="true"
            className="select-none text-center font-serif text-[clamp(3.2rem,13.5vw,12rem)] leading-[0.82] tracking-[-0.04em] text-[#EDE5D8]/[0.07]"
          >
            VESPERA
          </p>
        </div>
      </div>
    </footer>
  );
}

interface BookingDrawerProps {
  open: boolean;
  selectedTierId: string;
  onClose: () => void;
}

const TIME_SLOTS = ["TUE · 19:00 EST", "THU · 14:30 EST", "SAT · 11:00 EST"];

export function BookingDrawer({
  open,
  selectedTierId,
  onClose,
}: BookingDrawerProps) {
  const [tierId, setTierId] = useState(selectedTierId);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [intention, setIntention] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeTier =
    READING_TIERS.find((t) => t.id === (tierId || selectedTierId)) ??
    READING_TIERS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-[24px] border border-[#EDE5D8]/16 bg-[#12100E] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.8)] sm:p-8"
          >
            <div className="flex items-start justify-between border-b border-[#EDE5D8]/10 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
                  PRIVATE RESERVATION
                </span>
                <h3
                  id="booking-title"
                  className="mt-1 font-serif text-3xl text-[#EDE5D8]"
                >
                  {submitted ? "Request Received" : "Reserve Your Sitting"}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close reservation dialog"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EDE5D8]/15 text-[#EDE5D8]/70 transition-colors hover:border-[#C89B54] hover:text-[#EDE5D8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B54]/40 bg-[#C89B54]/12 text-[#C89B54]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-4 font-serif text-2xl text-[#EDE5D8]">
                  {activeTier.title} · {slot}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EDE5D8]/65">
                  A private calendar invitation and preparation note have been
                  queued for <span className="text-[#EDE5D8]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 cursor-pointer rounded-full bg-[#EDE5D8] px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#070606] transition-transform active:scale-[0.97]"
                >
                  Return to Sanctuary
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/55">
                    Reading Format
                  </label>
                  <select
                    value={activeTier.id}
                    onChange={(e) => setTierId(e.target.value)}
                    className="w-full rounded-xl border border-[#EDE5D8]/15 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#EDE5D8] focus:border-[#C89B54] focus:outline-none"
                  >
                    {READING_TIERS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} — {t.duration} ({t.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/55">
                    Preferred Window
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {TIME_SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 font-mono text-[10px] tracking-[0.12em] transition-colors ${
                          slot === s
                            ? "border-[#C89B54] bg-[#C89B54]/15 text-[#EDE5D8]"
                            : "border-[#EDE5D8]/12 bg-[#0A0908] text-[#EDE5D8]/55 hover:border-[#EDE5D8]/30"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/55">
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
                      className="w-full rounded-xl border border-[#EDE5D8]/15 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#EDE5D8] placeholder:text-[#EDE5D8]/25 focus:border-[#C89B54] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/55">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@studio.co"
                      className="w-full rounded-xl border border-[#EDE5D8]/15 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#EDE5D8] placeholder:text-[#EDE5D8]/25 focus:border-[#C89B54] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDE5D8]/55">
                    Threshold / Question (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={intention}
                    onChange={(e) => setIntention(e.target.value)}
                    placeholder="What crossroads or decision are you bringing to the table?"
                    className="w-full resize-none rounded-xl border border-[#EDE5D8]/15 bg-[#0A0908] px-3.5 py-2.5 text-sm text-[#EDE5D8] placeholder:text-[#EDE5D8]/25 focus:border-[#C89B54] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#C89B54] py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#070606] transition-[transform,background-color] duration-200 ease-out hover:bg-[#EDE5D8] active:scale-[0.98]"
                >
                  Confirm Sitting · {activeTier.price}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
