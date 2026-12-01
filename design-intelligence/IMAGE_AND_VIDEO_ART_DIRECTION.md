# IMAGE_AND_VIDEO_ART_DIRECTION.md — Living Media & Custom Visuals

## 1. Priority Hierarchy
1. **Bespoke Client / Studio Assets:** Real photography, custom 3D `.glb` renders, or purpose-built SVG geometric plates.
2. **Looping Video (`MP4` / `HLS`):** Used by 76.5% of MotionSites winners. Always `autoPlay muted loop playsInline`, fading in from `opacity-0 scale-[1.06]` → `opacity-100 scale-100` on `onLoadedData`.
3. **Curated Editorial Stills:** Revealed via `clip-path: inset(0 0 100% 0) → inset(0)` with `scale(1.05)` hover zoom over `700ms`.

## 2. Edge-Matching & Anti-Cliché Rules
- Match `--bg` (`#070606` or `#F5F1EA`) to media edges so visuals sit seamlessly without boxy borders.
- **Never** use generic stock smiling-team photos, cheesy neon crystal-ball clipart, or unmotivated decorative blobs.
