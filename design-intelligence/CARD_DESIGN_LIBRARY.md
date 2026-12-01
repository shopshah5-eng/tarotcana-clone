# CARD_DESIGN_LIBRARY.md — Tactile Surfaces & Restraint

## 1. Three Approved Surface Grammars (Pick ONE per Project)
1. **Double-Bezel Hardware:** Outer `22px` tray (`border-[#EDE5D8]/12` + `p-3`) wrapping an inner concentric `14px` frame (`rounded-[14px]`). Ideal for tactile artifacts, tarot cards, and flagship hardware.
2. **Liquid Glass:** `backdrop-blur-xl` + `1px` top highlight (`border-white/12`) for floating pills and overlays only.
3. **1px Swiss Grid:** `0px` border-radius with hairline dividers—zero card elevation shadows.

## 2. Interactive Card Physics (Spell UI + Details.so)
- **3D Tilt & Spotlight:** `perspective(1200px)` with pointer-tracked `rotateX`/`rotateY` (`±7deg`) and radial gold/white cursor spotlight.
- **3D Flip:** `transform-style: preserve-3d`, `backface-visibility: hidden`, `rotateY(180deg)` over `700ms cubic-bezier(0.22, 1, 0.36, 1)`.
- **When NOT to use cards:** Manifestos, FAQs, and telemetry metrics belong directly on the canvas with hairline dividers.
