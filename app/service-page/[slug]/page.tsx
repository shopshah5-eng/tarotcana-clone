import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, SITE_INFO } from "@/lib/tarotcana-data";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="bg-[#F9F3EA] py-14 md:py-20 px-5 md:px-10">
      <div className="max-w-[940px] mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-ui text-[13.5px] text-[#4A5B55] mb-8"
        >
          <Link href="/" className="hover:text-[#0B2A23]">
            Home
          </Link>
          <span>&gt;</span>
          <Link href="/readings" className="hover:text-[#0B2A23]">
            Service list
          </Link>
          <span>&gt;</span>
          <span className="text-[#0B2A23]">{service.title}</span>
        </nav>

        <div className="rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] overflow-hidden shadow-xs">
          <div className="aspect-[16/8] w-full bg-[#EFE8DC] overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-7 md:p-12">
            <h1 className="font-display text-[30px] md:text-[40px] leading-[1.18] text-[#0B2A23]">
              {service.title}
            </h1>

            {/* Split Duration / Price Box */}
            <div className="mt-6 inline-flex items-center divide-x divide-[#D9CFBF] rounded-xl border border-[#D9CFBF] bg-[#F9F3EA] font-ui text-[16px]">
              <span className="px-5 py-2.5 text-[#4A5B55]">
                {service.duration}
              </span>
              <span className="px-5 py-2.5 font-bold text-[#0B2A23] tabular-nums">
                {service.price}
              </span>
            </div>

            <div className="mt-7">
              <Link
                href={`/booking-calendar/${service.slug}`}
                className="inline-flex items-center justify-center rounded-full bg-[#173D33] hover:bg-[#0F3D32] text-[#F9F3EA] font-display text-[13px] tracking-[0.14em] px-9 py-3.5 transition-all active:scale-[0.97]"
              >
                Book Now
              </Link>
            </div>

            <div className="mt-10 pt-8 border-t border-[#D9CFBF] space-y-8">
              <div>
                <h2 className="font-display text-[22px] text-[#0B2A23] mb-2">
                  Service Description
                </h2>
                <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
                  {service.description}
                </p>
              </div>

              <div>
                <h2 className="font-display text-[22px] text-[#0B2A23] mb-2">
                  Cancellation Policy
                </h2>
                <p className="font-editorial text-[18.5px] leading-[1.7] text-[#4A5B55]">
                  {service.cancellationPolicy}
                </p>
              </div>

              <div>
                <h2 className="font-display text-[22px] text-[#0B2A23] mb-2">
                  Contact Details
                </h2>
                <p className="font-ui text-[15px] text-[#4A5B55]">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="hover:text-[#0B2A23] underline"
                  >
                    {SITE_INFO.phone}
                  </a>
                </p>
                <p className="font-ui text-[15px] text-[#4A5B55] mt-1">
                  <a
                    href={SITE_INFO.emailHref}
                    className="hover:text-[#0B2A23] underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
