"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { INSTAGRAM_POSTS, READER_PROFILE } from "@/lib/site-content";

export function InstagramShowcase() {
  return (
    <section
      id="instagram"
      className="hairline-t bg-[#F8F5EF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#7D8976]">
              11 — {READER_PROFILE.instagramHandle}
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.08] text-[#30271F]">
              A little more of my everyday magic.
            </h2>
          </div>

          <a
            href={READER_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#30271F]/25 bg-[#FFFFFF] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-[#30271F] transition-colors hover:border-[#B99A6A] hover:bg-[#30271F] hover:text-[#F8F5EF]"
          >
            Follow on Instagram
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={READER_PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-xl border border-[#30271F]/10 bg-[#FFFFFF]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  sizes="(max-width: 768px) 92vw, 280px"
                />
                {post.type === "video" && (
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#30271F]/75 text-[#F8F5EF] backdrop-blur-sm">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                )}
              </div>
              <div className="p-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B99A6A]">
                  {post.label}
                </span>
                <p className="mt-1 font-serif text-lg leading-snug text-[#30271F]">
                  {post.title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
