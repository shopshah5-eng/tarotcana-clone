# HERO_SECTION_LIBRARY.md — 25+ Archetypes & Selection Rules

> **Rule:** Never default to a centered headline + two buttons + decorative purple gradient. Choose a hero archetype intentionally from the brand's emotional key, media assets, and product proof. Every hero must fit cleanly within `100svh` / `min-h-[100dvh]`.

| # | Hero Archetype | Visual Structure & Alignment | Best Use Cases | Typography & Media | Motion / Interaction / Mobile |
|---|---|---|---|---|---|
| 1 | **Centered Typography Hero** | Centered H1 + tight sub + CTA over clean or subtle shader field | Iconic brand statements, minimal SaaS | `clamp(3rem,7vw,6rem)` serif/sans; no clutter | Blur-reveal H1; stacks cleanly at `390px` |
| 2 | **Split-Screen Hero** | `cols 1–5` copy + `cols 6–12` visual/3D/UI | SaaS, Fintech, Hardware | Bold H1 left + interactive canvas/app right | Independent scroll/hover; stacks image-below on mobile |
| 3 | **Full-Screen Cinematic Video** | `100dvh` muted `object-cover` MP4/HLS + bottom-left H1 | Agencies, Hospitality, Luxury | Directional dark scrim; `opacity-0 scale-106 → 100` | Smooth video fade-in; static poster on `Save-Data` |
| 4 | **Full-Bleed Image Hero** | Edge-to-edge editorial photo matched to `--bg` | Fashion, Architecture, Editorial | High-contrast serif over negative-space zone | Subtle parallax or `clip-path` wipe; crop-safe mobile |
| 5 | **3D Interactive Hero** | R3F/Three.js `<Canvas>` with `camera.setViewOffset` | Hardware, 3D Portfolios, Luxury | Clean mono telemetry + drag-inertia `.glb` | `dpr={[1,2]}`, pause off-screen; poster fallback on low-power |
| 6 | **WebGL Experimental Hero** | Custom GLSL fragment shader / particle field | Creative Studios, AI Labs | 4-corner micro-labels framing central H1 | Cursor-reactive uniforms; reduced-motion static fallback |
| 7 | **Product Mockup Hero** | Headline + tilted or framed high-res app/device render | Consumer Apps, SaaS | Crisp UI sans + hardware frame | Subtle spring float on scroll; scale down cleanly |
| 8 | **Dashboard Preview Hero** | Eyebrow + H1 + full-width `app-frame` below fold | B2B SaaS, Analytics, DevTools | `Geist` + `JetBrains Mono` live metrics | Interactive tab switcher inside hero frame |
| 9 | **Floating Elements Hero** | Central statement surrounded by depth-layered chips/cards | Design Tools, Creative Platforms | Mixed serif/sans + floating micro-cards | Differential parallax on pointer move; hide clutter on mobile |
| 10 | **Asymmetric Editorial Hero** | Upper 60% negative space + focal artifact; bottom-left H1; bottom-right CTA | Luxury Editorial, Tarot, Studios | `Instrument Serif` + `JetBrains Mono` `[ 01 ]` | Pointer-tilt focal artifact + blur-reveal H1 |
| 11 | **Typography-Only Hero** | Monumental `10–18vw` display type filling the viewport | Type Foundries, Agencies | Extreme scale contrast + `1px` Swiss rules | Hover weight/slant shifts; responsive `clamp()` |
| 12 | **Image Collage Hero** | Staggered overlapping editorial frames with captions | Lookbooks, Cultural Institutions | Small mono captions `[ FIG. 01 ]` | Staggered `clip-path` reveal; 2-col grid on mobile |
| 13 | **Bento-Grid Hero** | Hero itself is a 3–5 cell modular bento above the fold | Multi-product SaaS, Creators | Tight cell headers + `tabular-nums` | Individual cell micro-loops; 1-col stack on mobile |
| 14 | **Browser-Window Hero** | Interactive framed browser/OS window with live tabs | Developer Tools, Web Platforms | Monospace URL/tab bar + live preview | Clickable tabs in hero; simplified frame on mobile |
| 15 | **Scrolling Typography Hero** | Oversized horizontal marquee text bands in background | Streetwear, Music, Agencies | Condensed display (`Anton` / `Syne`) | Dual-row opposing scroll velocity |
| 16 | **Horizontal Scrolling Hero** | `100vh` pinned track advancing horizontally | Portfolios, Exhibitions | Editorial captions + numbered plates | GSAP `ScrollTrigger` horizontal pin; vertical on mobile |
| 17 | **Interactive Storytelling Hero** | Choice/step prompt inside the first viewport | Tarot, AI Agents, Onboarding | Conversational serif + tactile pills | Immediate state transition into experience |
| 18 | **Cursor-Following Hero** | Pointer spawns trail images or shifts spotlight mask | Creative Portfolios, Galleries | Minimalist corner nav + central prompt | `@media (hover: hover)` only; tap fallback on touch |
| 19 | **Immersive 3D Environment** | Full-viewport navigable WebGL scene (Active Theory style) | Gaming, Experiential Launches | HUD-style mono nav + minimal overlay | Audio/quality toggle; mobile touch-drag |
| 20 | **Minimal Luxury Hero** | Vast bone/obsidian space + single quiet product/symbol | Perfumery, Jewelry, Sanctuaries | Wide-tracked small caps + delicate serif | Ultra-slow `1.2s` fade; zero visual noise |
| 21 | **Full-Screen Navigation-Led** | Giant vertical index list (`01 — 05`) that reveals previews on hover | Design Studios, Archives | `5vw` serif links + floating thumbnail | Cursor-tracked image preview; tap list on mobile |
| 22 | **Product Demonstration Hero** | Live interactive code diff, terminal, or sandpack (Vercel/Resend) | DevTools, APIs, AI SDKs | Syntax-highlighted mono + copy button | Real clickable tabs; horizontal scroll code on mobile |
| 23 | **Data Visualization Hero** | Live WebGL globe (`cobe`) or real-time telemetry canvas | Fintech, Infra, Climate | `tabular-nums` live counters | Pause off-screen; crisp SVG fallback |
| 24 | **Parallax Image Hero** | Multi-plane foreground/midground/background depth layers | Architecture, Travel, Outdoor | Editorial serif anchored to foreground | GPU `translate3d` scrub; disabled on reduced-motion |
| 25 | **Split Typography & Visual** | Giant headline split across top/bottom with central media band | Editorial Features, Launches | Tight tracking `-0.04em` wrapping media | Media expands on scroll into full-bleed |
