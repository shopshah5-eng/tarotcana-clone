# TYPOGRAPHY_SYSTEM.md — Editorial & Technical Type Architecture

## 1. Three-Voice Hierarchy
- **Display Voice:** Expressive Serif (`Instrument Serif`, `Cormorant Garamond`, `PP Editorial New`) OR Tight Neo-Grotesk (`Geist`, `Clash Display`). Use italic accent words sparingly inside headlines for emotional inflection.
- **Body Voice:** Clean Sans (`Geist`, `Inter`, `Plus Jakarta Sans`, `Manrope`) at `15–17px`, line-height `1.55–1.65`, measure `60–68ch`.
- **Telemetry / Meta Voice:** Monospace (`JetBrains Mono`, `IBM Plex Mono`) at `10–12px`, uppercase, `+0.16em` to `+0.22em` tracking for indices (`[ 01 ]`), coordinates, durations, and prices.

## 2. Scale & Proportion
- **Hero H1:** `clamp(2.85rem, 6.6vw, 5.85rem)` (`5–6×` body), line-height `0.88–0.95`, tracking `-0.035em`.
- **Mega Wordmark / Footer:** `clamp(3.2rem, 13.5vw, 12rem)`, line-height `0.82`, tracking `-0.04em`.
- **Section H2:** `clamp(2.2rem, 5vw, 4.25rem)`, line-height `0.95`, tracking `-0.03em`.
- **Rules:** Always apply `text-wrap: balance` on headings and `font-variant-numeric: tabular-nums` on all prices, timers, and counters.

## 3. Kinetic & Editorial Type Treatments (Details.so / Spell UI)
- **Blur Reveal:** `opacity: 0; filter: blur(6px)` → `opacity: 1; filter: blur(0)` over `700–850ms` `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Scroll-Scrubbed Opacity:** Split manifesto prose into word spans and scrub `opacity: 0.16 → 1` with GSAP `ScrollTrigger`.
- **Masked Line Slide:** `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` for editorial photo captions and section headers.
