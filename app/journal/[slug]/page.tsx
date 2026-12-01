import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_ARTICLES, READER_PROFILE } from "@/lib/site-content";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#30271F]">
      <header className="border-b border-[#30271F]/10 py-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6">
          <Link
            href="/#journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#30271F]/70 hover:text-[#30271F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Journal
          </Link>
          <span className="font-serif text-lg">{READER_PROFILE.name}</span>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#B99A6A]">
          <span>{article.category}</span>
          <span>·</span>
          <span className="text-[#30271F]/55">{article.date}</span>
          <span>·</span>
          <span className="text-[#30271F]/55">{article.readTime}</span>
        </div>

        <h1 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.8rem)] font-light leading-[1.08] text-[#30271F]">
          {article.title}
        </h1>

        <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#30271F]/80">
          {article.excerpt}
        </p>

        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-[#30271F]/10 bg-[#EAE2D5]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 92vw, 768px"
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-[#30271F]/85 md:text-lg">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 border-t border-[#30271F]/12 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-serif text-lg italic text-[#30271F]/75">
            Ready to explore your own questions?
          </p>
          <Link
            href="/#booking"
            className="inline-flex items-center justify-center rounded-full bg-[#30271F] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F8F5EF] hover:bg-[#B99A6A]"
          >
            Book a Personal Reading
          </Link>
        </div>
      </article>
    </div>
  );
}
