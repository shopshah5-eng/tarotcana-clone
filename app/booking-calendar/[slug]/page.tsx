"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/tarotcana-data";

const TIME_SLOTS = [
  "6:00 pm",
  "6:30 pm",
  "7:00 pm",
  "7:30 pm",
  "8:00 pm",
  "8:30 pm",
  "9:00 pm",
];

const TIMEZONES = [
  "Central Standard Time (CST)",
  "Eastern Standard Time (EST)",
  "Mountain Standard Time (MST)",
  "Pacific Standard Time (PST)",
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BookingCalendarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number>(15);
  const [selectedSlot, setSelectedSlot] = useState<string>("6:00 pm");
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [step, setStep] = useState<"calendar" | "details" | "confirmed">(
    "calendar"
  );

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientNotes, setClientNotes] = useState("");

  const baseDate = new Date(2026, 11 + monthOffset, 1);
  const monthLabel = baseDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const firstWeekday = baseDate.getDay();
  const daysInMonth = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth() + 1,
    0
  ).getDate();

  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectedDateFormatted = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    selectedDay
  ).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-[#F9F3EA] py-12 md:py-16 px-5 md:px-10 min-h-[75vh]">
      <div className="max-w-[1080px] mx-auto">
        <div className="mb-8">
          <Link
            href={`/service-page/${service.slug}`}
            className="font-ui text-[13.5px] text-[#4A5B55] hover:text-[#0B2A23] underline"
          >
            ← Back to {service.title}
          </Link>
          <h1 className="mt-4 font-display text-[32px] md:text-[42px] text-[#0B2A23]">
            Schedule your service
          </h1>
          <p className="mt-1 font-editorial text-[18.5px] text-[#4A5B55]">
            See available dates and times, and book what works for you
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Panel */}
          <div className="lg:col-span-8 rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] p-6 md:p-8 shadow-xs">
            {step === "calendar" && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D9CFBF]">
                  <h2 className="font-display text-[20px] tracking-[0.06em] text-[#0B2A23]">
                    SELECT A DATE AND TIME
                  </h2>
                  <select
                    aria-label="Time zone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="rounded-lg bg-[#F9F3EA] border border-[#D9CFBF] px-3 py-2 font-ui text-[13px] text-[#0B2A23] focus:outline-none"
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>
                        Time zone: {tz}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Calendar Grid */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <button
                        type="button"
                        onClick={() =>
                          setMonthOffset((m) => Math.max(0, m - 1))
                        }
                        aria-label="Previous month"
                        className="p-2 rounded-full hover:bg-[#EFE8DC] text-[#0B2A23] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-ui text-[15px] font-bold text-[#0B2A23]">
                        {monthLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMonthOffset((m) => m + 1)}
                        aria-label="Next month"
                        className="p-2 rounded-full hover:bg-[#EFE8DC] text-[#0B2A23] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center font-ui text-[12px] text-[#8C8272] mb-2">
                      {DAYS_OF_WEEK.map((d) => (
                        <div key={d} className="py-1">
                          {d}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center">
                      {cells.map((day, idx) => {
                        if (!day) return <div key={`empty-${idx}`} />;
                        const isSelected = day === selectedDay;
                        const hasDot = day % 2 === 1 || day % 3 === 0;
                        return (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            className={`relative h-10 rounded-full font-ui text-[13.5px] transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#173D33] text-[#F9F3EA] font-bold"
                                : "hover:bg-[#EFE8DC] text-[#0B2A23]"
                            }`}
                          >
                            {day}
                            {hasDot && !isSelected && (
                              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C6A36B]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <p className="font-ui text-[14px] font-bold text-[#0B2A23] mb-4">
                      {selectedDateFormatted}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-full border py-2.5 px-4 font-ui text-[13.5px] transition-colors cursor-pointer ${
                              active
                                ? "bg-[#173D33] border-[#173D33] text-[#F9F3EA] font-bold"
                                : "border-[#D9CFBF] bg-[#F9F3EA]/60 text-[#0B2A23] hover:border-[#173D33]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === "details" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!clientName.trim() || !clientEmail.trim()) return;
                  setStep("confirmed");
                }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#D9CFBF]">
                  <h2 className="font-display text-[22px] text-[#0B2A23]">
                    YOUR DETAILS
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep("calendar")}
                    className="font-ui text-[13px] underline text-[#4A5B55] cursor-pointer"
                  >
                    Change time
                  </button>
                </div>

                <div>
                  <label className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full rounded-lg bg-[#F9F3EA]/60 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23]"
                  />
                </div>

                <div>
                  <label className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full rounded-lg bg-[#F9F3EA]/60 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23]"
                  />
                </div>

                <div>
                  <label className="block font-ui text-[13.5px] text-[#0B2A23] mb-1.5">
                    Questions or focus for your reading (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    className="w-full rounded-lg bg-[#F9F3EA]/60 border border-[#D9CFBF] px-4 py-2.5 font-ui text-[15px] text-[#0B2A23]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] py-3.5 cursor-pointer"
                >
                  CONFIRM BOOKING ({service.price})
                </button>
              </form>
            )}

            {step === "confirmed" && (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#173D33] mx-auto" />
                <h2 className="font-display text-[28px] text-[#0B2A23]">
                  BOOKING REQUEST RECEIVED
                </h2>
                <p className="font-editorial text-[18.5px] text-[#4A5B55] max-w-[480px] mx-auto">
                  Thank you, {clientName}. Your{" "}
                  <span className="text-[#0B2A23] font-medium">
                    {service.title}
                  </span>{" "}
                  is scheduled for{" "}
                  <span className="text-[#0B2A23] font-medium">
                    {selectedDateFormatted} at {selectedSlot}
                  </span>{" "}
                  ({timezone}). Confirmation details have been sent to{" "}
                  {clientEmail}.
                </p>
                <div className="pt-4">
                  <Link
                    href="/"
                    className="inline-flex rounded-full bg-[#173D33] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-8 py-3"
                  >
                    RETURN HOME
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Service Details Sidebar */}
          <aside className="lg:col-span-4 rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] p-6 md:p-7 shadow-xs space-y-5">
            <h2 className="font-display text-[20px] text-[#0B2A23] pb-3 border-b border-[#D9CFBF]">
              Service details
            </h2>

            <div>
              <p className="font-display text-[18px] text-[#0B2A23]">
                {service.title}
              </p>
              <p className="font-ui text-[14px] text-[#4A5B55] mt-1">
                {selectedDateFormatted} at {selectedSlot}
              </p>
              <p className="font-ui text-[13px] text-[#8C8272] mt-1">
                {service.duration} · {service.price}
              </p>
            </div>

            {step === "calendar" && (
              <button
                type="button"
                onClick={() => setStep("details")}
                className="w-full rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] py-3.5 transition-all active:scale-[0.98] cursor-pointer"
              >
                Next
              </button>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
