"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { READING_SERVICES } from "@/lib/site-content";

const TIME_WINDOWS = [
  "Morning (10:00 AM)",
  "Midday (1:30 PM)",
  "Afternoon (4:00 PM)",
  "Evening (7:00 PM)",
];

export function BookingSection({
  selectedServiceId,
  onSelectService,
}: {
  selectedServiceId: string;
  onSelectService: (id: string) => void;
}) {
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_WINDOWS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedService =
    READING_SERVICES.find((s) => s.id === selectedServiceId) ??
    READING_SERVICES[2];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="booking"
      className="hairline-t bg-[#EAE2D5] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 md:px-10 lg:grid-cols-12">
        {/* Left: Portrait & Personal Invitation */}
        <div className="lg:col-span-5">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            13 — Reserve a Reading
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.08] text-[#30271F]">
            Your time, your questions, your reading.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#30271F]/75">
            Every session is held one-to-one in a calm, confidential space.
            Share your preferred window below to request an appointment.
          </p>

          <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-2xl border border-[#30271F]/10 bg-[#F8F5EF]">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Clara Vale welcoming you to a personal tarot reading"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 92vw, 420px"
            />
          </div>
        </div>

        {/* Right: Editorial Booking Form */}
        <div className="rounded-2xl border border-[#30271F]/12 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_rgba(48,39,31,0.06)] md:p-10 lg:col-span-7">
          {submitted ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#7D8976]" />
              <h3 className="mt-4 font-serif text-3xl text-[#30271F]">
                Request Received
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#30271F]/75">
                Thank you, {name}. Your request for{" "}
                <strong className="font-medium text-[#30271F]">
                  {selectedService.title}
                </strong>{" "}
                ({preferredDate || "flexible date"}, {timeSlot}) has been noted
                in this preview flow.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 rounded-full border border-[#30271F]/25 px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#30271F] hover:border-[#B99A6A]"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]">
                  01 · Select Reading Format
                </label>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {READING_SERVICES.map((service) => {
                    const active = service.id === selectedService.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className={`rounded-xl border p-3.5 text-left transition-all ${
                          active
                            ? "border-[#B99A6A] bg-[#F8F5EF]"
                            : "border-[#30271F]/12 bg-[#FFFFFF] hover:border-[#30271F]/30"
                        }`}
                      >
                        <span className="block font-serif text-lg text-[#30271F]">
                          {service.title}
                        </span>
                        <span className="mt-1 block text-[11px] text-[#30271F]/65">
                          {service.duration} · {service.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]"
                  >
                    02 · Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#30271F]/15 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#30271F] focus:border-[#B99A6A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]"
                  >
                    03 · Preferred Time Window
                  </label>
                  <select
                    id="booking-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#30271F]/15 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#30271F] focus:border-[#B99A6A] focus:outline-none"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First & last name"
                    className="mt-2 w-full rounded-lg border border-[#30271F]/15 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:border-[#B99A6A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-[#30271F]/15 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:border-[#B99A6A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-question"
                  className="block text-[10px] uppercase tracking-[0.22em] text-[#7D8976]"
                >
                  Question or Theme (Optional)
                </label>
                <textarea
                  id="booking-question"
                  rows={3}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Share what has been on your mind or what you hope to explore..."
                  className="mt-2 w-full rounded-lg border border-[#30271F]/15 bg-[#F8F5EF] px-4 py-2.5 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:border-[#B99A6A] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs text-[#30271F]/55">
                  Demo request form · Live calendar sync intentionally disabled
                </span>
                <button
                  type="submit"
                  className="rounded-full bg-[#30271F] px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F8F5EF] transition-colors hover:bg-[#B99A6A]"
                >
                  Request Appointment
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
