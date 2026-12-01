# LAYOUT_AND_COMPOSITION.md — Grids, Tension & Rhythm

## 1. Grid Systems
- **12-Column Asymmetric Grid:** Use `5/7`, `7/5`, `8/4`, or `26% / 1fr / 48%` splits to create intentional visual tension instead of symmetric 50/50 or 33/33/33 monotony.
- **Swiss 1px Hairline Grid:** `0px` border-radius, `1px solid rgba(237, 229, 216, 0.10)` dividers, strict edge-to-edge alignment (inspired by Regular Practice / Lineto / Linear).
- **BentoGrid (BentoGrids.com):** Mixed `col-span` and `row-span` cells (`lg:col-span-5` + `lg:col-span-7`) with aligned bottom CTAs and varied density.

## 2. Viewport & Whitespace Discipline
- **First Viewport (`100svh` / `min-h-[100dvh]`):** Never bleed the second section into the initial `1440×900` or `390×844` frame.
- **Negative Space:** Leave 40–60% breathing room in editorial heroes; let the focal object or headline command attention without clutter.
- **Container Restraint:** Not everything belongs inside a bordered card. Place manifestos, telemetry strips, and FAQs directly on the canvas using hairline dividers.
