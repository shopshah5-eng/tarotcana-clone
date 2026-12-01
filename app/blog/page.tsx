"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/tarotcana-data";

const CATEGORIES = [
  "All Posts",
  "Tarot Insights",
  "Card Meanings",
  "Announcements",
] as const;

export default function BlogPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All Posts");

  const filteredPosts =
    activeCategory === "All Posts"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  return (
    <div className="bg-[#F9F3EA] py-16 md:py-24 px-5 md:px-10 min-h-[70vh]">
      <div className="max-w-[1040px] mx-auto">
        <div className="text-center max-w-[660px] mx-auto mb-12">
          <h1 className="font-display text-[38px] md:text-[50px] leading-[1.12] text-[#0B2A23]">
            Tarot Insights &amp; Announcements
          </h1>
          <p className="mt-3 font-editorial text-[19px] text-[#4A5B55]">
            Notes on tarot, card meanings and news from Tarotcana.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 border-b border-[#D9CFBF] pb-5">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 font-ui text-[14px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#173D33] text-[#F9F3EA]"
                    : "text-[#4A5B55] hover:text-[#0B2A23] hover:bg-[#EFE8DC]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Posts List */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] p-12 text-center">
            <p className="font-editorial text-[20px] text-[#4A5B55]">
              No posts in {activeCategory} yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="grid grid-cols-1 md:grid-cols-2 rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] overflow-hidden shadow-xs hover:shadow-md transition-shadow"
              >
                <Link
                  href={`/post/${post.slug}`}
                  className="block aspect-[16/11] md:aspect-auto bg-[#EFE8DC]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="p-7 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-ui text-[13px] text-[#8C8272] mb-3">
                      <span>{post.author}</span>
                      <span>·</span>
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="font-display text-[24px] md:text-[27px] leading-[1.25] text-[#0B2A23]">
                      <Link
                        href={`/post/${post.slug}`}
                        className="hover:text-[#A8854F] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-4 font-editorial text-[17.5px] leading-[1.65] text-[#4A5B55]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D9CFBF]/70 flex items-center justify-between">
                    <span className="font-ui text-[12.5px] text-[#8C8272]">
                      {post.category}
                    </span>
                    <Link
                      href={`/post/${post.slug}`}
                      className="font-ui text-[13.5px] font-bold text-[#173D33] hover:text-[#C6A36B] transition-colors"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
