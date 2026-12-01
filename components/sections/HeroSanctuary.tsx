"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { MAJOR_ARCANA } from "@/lib/tarot-data";
import { TarotCardFace } from "@/components/ui/TarotCardFace";

interface HeroSanctuaryProps {
  onOpenBooking: (tierId?: string) => void;
}

export function HeroSanctuary({ onOpenBooking }: HeroSanctuaryProps) {
  const heroCard = MAJOR_ARCANA[2]; // The High Priestess
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  // Lightweight ambient dust canvas paused when off-screen
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = section.clientWidth * dpr;
      canvas.height = section.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * section.clientWidth,
      y: Math.random() * section.clientHeight,
      r: Math.random() * 1.3 + 0.4,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -Math.random() * 0.22 - 0.06,
      alpha: Math.random() * 0.35 + 0.1,
    }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const tick = () => {
      if (isVisible) {
        const w = section.clientWidth;
        const h = section.clientHeight;
        ctx.clearRect(0, 0, w, h);

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 155, 84, ${p.alpha})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden border-b border-[#EDE5D8]/10 bg-[#070606] px-5 pb-8 pt-24 sm:px-10 sm:pb-12 sm:pt-28"
    >
      {/* Ambient Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Subtle warm radial vignette (no purple AI glow) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_38%,rgba(200,155,84,0.09),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Top Micro-Telemetry Row */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#EDE5D8]/45">
        <span>[ 01 / VESPERA ARCANA ]</span>
        <span className="hidden sm:inline">78-CARD SYMBOLIC SYNTHESIS</span>
        <span>EST. 2026 · PRIVATE</span>
      </div>

      {/* Middle Stage: Interactive Focal Arcana Card */}
      <div className="relative z-10 my-auto flex items-center justify-center py-6 lg:justify-end lg:pr-16">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="perspective-1200 relative h-[320px] w-[220px] cursor-pointer sm:h-[380px] sm:w-[260px]"
        >
          <div
            className="relative h-full w-full transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Cursor Spotlight Layer */}
            <div
              className="pointer-events-none absolute inset-0 z-20 rounded-[22px] opacity-80 transition-opacity duration-300"
              style={{
                background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(200,155,84,0.16), transparent 65%)`,
              }}
            />
            <TarotCardFace card={heroCard} />
          </div>
        </motion.div>
      </div>

      {/* Bottom-Anchored Asymmetric Copy + CTA */}
      <div className="relative z-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance font-serif text-[clamp(2.85rem,6.6vw,5.85rem)] leading-[0.9] tracking-[-0.035em] text-[#EDE5D8]"
          >
            Read the <em className="italic text-[#C89B54]">pattern</em>
            <br />
            beneath the noise.
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right"
        >
          <p className="max-w-[34ch] text-sm leading-relaxed text-[#EDE5D8]/68 sm:text-[15px]">
            Intimate tarot consultations for founders, artists, and quiet
            crossroads. No theatrical superstition—only lucid symbolic counsel.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#ritual"
              className="inline-flex items-center gap-2 rounded-full border border-[#EDE5D8]/18 bg-[#12100E] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EDE5D8] transition-[transform,border-color,background-color] duration-200 ease-out hover:border-[#C89B54]/60 hover:bg-[#191613] active:scale-[0.97]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
              <span>Draw 3 Cards</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking("sovereign")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#EDE5D8] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#070606] transition-[transform,background-color] duration-200 ease-out hover:bg-[#C89B54] active:scale-[0.97]"
            >
              <span>Reserve Session</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
