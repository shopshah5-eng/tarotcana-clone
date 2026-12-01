"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS =
  "Tarot is not a crystal ball. It is a seventy-eight-part architectural mirror—a disciplined language of symbol, tension, and timing that surfaces what your rational mind already senses but has not yet named.".split(
    " "
  );

export function ManifestoScrub() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const words = gsap.utils.toArray<HTMLElement>(".manifesto-word");
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative border-b border-[#EDE5D8]/10 bg-[#070606] px-5 py-24 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#EDE5D8]/45">
          <span>[ 02 / THE ETHOS ]</span>
          <span>PATTERN COUNSEL · NOT FORTUNE-TELLING</span>
        </div>

        <p className="font-serif text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.12] tracking-[-0.025em] text-[#EDE5D8]">
          {MANIFESTO_WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="manifesto-word mr-[0.26em] inline-block"
            >
              {word}
            </span>
          ))}
        </p>

        {/* 1px Swiss Hairline Telemetry Strip */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-[#EDE5D8]/10 border-y border-[#EDE5D8]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-6 sm:pr-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
              LINEAGE
            </span>
            <p className="mt-2 tabular-nums font-serif text-3xl text-[#EDE5D8]">
              78 Cards
            </p>
            <p className="mt-1 text-xs text-[#EDE5D8]/55">
              Marseille &amp; Smith-Waite symbolic synthesis
            </p>
          </div>

          <div className="py-6 sm:px-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
              FORMAT
            </span>
            <p className="mt-2 tabular-nums font-serif text-3xl text-[#EDE5D8]">
              1 : 1 Live
            </p>
            <p className="mt-1 text-xs text-[#EDE5D8]/55">
              Encrypted video or asynchronous voice dossier
            </p>
          </div>

          <div className="py-6 sm:pl-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C89B54]">
              ARCHIVE
            </span>
            <p className="mt-2 tabular-nums font-serif text-3xl text-[#EDE5D8]">
              48 Hours
            </p>
            <p className="mt-1 text-xs text-[#EDE5D8]/55">
              Written spread map &amp; recording delivered
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
