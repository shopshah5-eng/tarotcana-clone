import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/tarotcana-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="bg-[#F9F3EA] py-14 md:py-20 px-5 md:px-10">
      <div className="max-w-[820px] mx-auto">
        <div className="flex flex-wrap items-center gap-3 font-ui text-[13px] text-[#4A5B55] mb-8">
          <Link href="/blog" className="hover:text-[#0B2A23] underline">
            All Posts
          </Link>
          <span>·</span>
          <span>{post.category}</span>
        </div>

        <article className="rounded-2xl bg-[#FFFDF8] border border-[#D9CFBF] p-7 md:p-12 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 font-ui text-[13px] text-[#8C8272] mb-4">
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{post.updated}</span>
          </div>

          <h1 className="font-display text-[30px] md:text-[42px] leading-[1.18] text-[#0B2A23]">
            {post.title}
          </h1>

          <div className="mt-8 rounded-xl overflow-hidden aspect-[16/10] bg-[#EFE8DC]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 font-editorial text-[19px] leading-[1.75] text-[#4A5B55]">
            {post.paragraphs.map((p, idx) => {
              const isHeading =
                p === "Tarot Is More Than Predicting the Future" ||
                p === "What You Can Expect from Tarotcana";
              return isHeading ? (
                <h2
                  key={idx}
                  className="pt-4 font-display text-[24px] md:text-[28px] text-[#0B2A23]"
                >
                  {p}
                </h2>
              ) : (
                <p key={idx}>{p}</p>
              );
            })}

            {post.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-[#0B2A23]">
                {post.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            {post.closingParagraphs.map((p, idx) =>
              p === "A New Chapter" ? (
                <h2
                  key={idx}
                  className="pt-4 font-display text-[24px] md:text-[28px] text-[#0B2A23]"
                >
                  {p}
                </h2>
              ) : (
                <p key={idx}>{p}</p>
              )
            )}

            <div className="pt-6 border-t border-[#D9CFBF] text-[#0B2A23]">
              <p className="italic">{post.signature.greeting}</p>
              <p className="mt-2 font-display text-[20px]">
                {post.signature.name}
              </p>
              <p className="font-ui text-[13.5px] text-[#4A5B55]">
                {post.signature.role}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
