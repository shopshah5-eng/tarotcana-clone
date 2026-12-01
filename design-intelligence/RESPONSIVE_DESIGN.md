# RESPONSIVE_DESIGN.md — Mobile-First Craft (390px → 1440px)

## 1. Breakpoint Verification Targets
- **Mobile:** `390×844` (iPhone standard) — single-column stack, `overflow-x: clip`, touch targets `≥44px`, readable `≥15px` body copy.
- **Tablet:** `768×1024` — clean 2-column collapse for grids, no cramped side-by-side text over visuals.
- **Desktop:** `1440×900` — full asymmetric `12-col` splits and `100svh` hero framing.

## 2. Mobile Adaptation Rules
- Disable pointer-only hover spotlights/custom cursors on touch devices (`@media (hover: hover)`).
- Ensure 3D-tilted or flipped cards remain comfortably tappable and maintain `aspect-[2/3]` or `16/9` proportions without clipping.
- Test `100dvh` instead of `100vh` so mobile browser address bars never cut off bottom-anchored CTAs.
