"use client";

import { ArrowUpRight } from "lucide-react";
import { READING_SERVICES } from "@/lib/site-content";

export function ReadingServices({
  onSelectService,
}: {
  onSelectService: (serviceId: string) => void;
}) {
  return (
    <section
      id="services"
      className="hairline-t bg-[#F8F5EF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            08 — Reading Experiences
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]">
            Every question has its own spread.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#30271F]/70">
            Select a format below to pre-fill your appointment request.
            Durations and fees shown are placeholders until finalized.
          </p>
        </div>

        {/* Editorial Service Menu */}
        <div className="mt-14 divide-y divide-[#30271F]/12 border-y border-[#30271F]/12">
          {READING_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group grid grid-cols-1 items-start gap-6 py-10 transition-colors md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-1">
                <span className="font-serif text-2xl text-[#B99A6A]">
                  {service.number}
                </span>
              </div>

              <div className="md:col-span-4">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#7D8976]">
                  {service.subtitle}
                </span>
                <h3 className="mt-1 font-serif text-3xl font-normal text-[#30271F]">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm leading-relaxed text-[#30271F]/80">
                  {service.description}
                </p>
                <p className="mt-2 text-xs italic text-[#30271F]/60">
                  {service.suitableFor}
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
                <div className="text-xs uppercase tracking-[0.16em] text-[#30271F]/75">
                  <span>{service.duration}</span>
                  <span className="mx-2 text-[#B99A6A]">·</span>
                  <span className="font-medium text-[#30271F]">
                    {service.price}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#30271F]/25 bg-[#FFFFFF] px-5 py-2 text-[11px] uppercase tracking-[0.18em] text-[#30271F] transition-all group-hover:border-[#30271F] group-hover:bg-[#30271F] group-hover:text-[#F8F5EF]"
                >
                  Explore this reading
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
