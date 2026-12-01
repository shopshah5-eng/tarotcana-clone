import React from "react";
import Link from "next/link";
import { ReadingService } from "@/lib/tarotcana-data";

export function ServiceCard({ service }: { service: ReadingService }) {
  return (
    <article className="flex flex-col rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] overflow-hidden shadow-xs hover:shadow-md transition-shadow">
      <Link
        href={`/service-page/${service.slug}`}
        className="block aspect-[16/10] w-full overflow-hidden bg-[#EFE8DC]"
      >
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <h3 className="font-display text-[21px] leading-[1.3] text-[#0B2A23]">
            <Link
              href={`/service-page/${service.slug}`}
              className="hover:text-[#A8854F] transition-colors"
            >
              {service.title}
            </Link>
          </h3>
          <div className="mt-3">
            <Link
              href={`/service-page/${service.slug}`}
              className="font-ui text-[13.5px] text-[#4A5B55] hover:text-[#0B2A23] underline underline-offset-4 transition-colors"
            >
              More Info
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#D9CFBF]/70">
          <div className="flex items-center justify-between text-[#4A5B55] font-ui text-[14px] mb-5">
            <span>{service.duration}</span>
            <span className="tabular-nums font-medium text-[#0B2A23]">
              {service.price}
            </span>
          </div>
          <Link
            href={`/booking-calendar/${service.slug}`}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] py-3 transition-all active:scale-[0.98]"
          >
            BOOK NOW
          </Link>
        </div>
      </div>
    </article>
  );
}
