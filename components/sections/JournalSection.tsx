"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/site-content";

export function JournalSection() {
  const [featured, ...rest] = JOURNAL_ARTICLES;

  return (
    <section
      id="journal"
      className="hairline-t bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
            12 — The Journal
          </span>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] text-[#30271F]">
            Notes for the curious soul.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Featured Article */}
          <Link
            href={`/journal/${featured.slug}`}
            className="group lg:col-span-7 block"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#30271F]/10 bg-[#EAE2D5]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 92vw, 680px"
              />
            </div>
            <div className="mt-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#B99A6A]">
              <span>{featured.category}</span>
              <span>·</span>
              <span className="text-[#30271F]/55">{featured.date}</span>
              <span>·</span>
              <span className="text-[#30271F]/55">{featured.readTime}</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl font-normal leading-snug text-[#30271F] group-hover:text-[#B99A6A] transition-colors">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#30271F]/75">
              {featured.excerpt}
            </p>
          </Link>

          {/* Secondary Article Previews */}
          <div className="divide-y divide-[#30271F]/12 border-y border-[#30271F]/12 lg:col-span-5">
            {rest.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group flex items-start justify-between gap-4 py-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#7D8976]">
                    <span>{article.category}</span>
                    <span>·</span>
                    <span className="text-[#30271F]/50">{article.readTime}</span>
                  </div>
                  <h4 className="mt-1.5 font-serif text-2xl text-[#30271F] group-hover:text-[#B99A6A] transition-colors">
                    {article.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#30271F]/70">
                    {article.excerpt}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#B99A6A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
