# GENERIC_AI_MISTAKES.md — Anti-Slop Blacklist

Every pattern below is banned as a default. Each entry documents **why it fails**, **why AI defaults to it**, and **what premium studios do instead**.

| # | Generic AI Mistake | Why It Looks Generic | Why AI Produces It | What Premium Designers Do Instead |
|---|---|---|---|---|
| 1 | **Centered H1 + 2 Buttons + Purple Glow** | Zero brand identity; looks like a 2023 SaaS starter | Most frequent pattern in Tailwind training data | Choose deliberately from 25+ hero archetypes (`HERO_SECTION_LIBRARY.md`) |
| 2 | **Purple/Blue Radial Glow Blobs** | Screams "AI-generated landing page" | Over-indexed dark-mode template trope | Use edge-matched obsidian/bone + subtle film grain + 1 disciplined accent |
| 3 | **3 Equal-Height Cards with Icon-in-Box** | Predictable, flat, zero visual hierarchy | Easiest grid (`grid-cols-3`) to autocomplete | Asymmetric Bento (`5/7` + `7/5`) or hairline-divided `1px` Swiss rows |
| 4 | **Excessive Glassmorphism Everywhere** | Muddy contrast and visual fatigue | Treated as a shortcut for "modern" | Reserve Liquid Glass for floating navs/overlays; use matte surfaces for content |
| 5 | **Inter-Only Typography** | Lacks editorial voice and scale tension | Default Tailwind sans stack | Pair Expressive Serif (`Instrument Serif`) + UI Sans (`Geist`) + Mono (`JetBrains Mono`) |
| 6 | **Buzzword Copy ("Elevate / Seamless / Unleash")** | Hollow, untrustworthy marketing fluff | High-probability LLM marketing tokens | Concrete operational facts, poetic specificity, `tabular-nums` |
| 7 | **Uninspired Stock Photos** | Breaks immersion; mismatches dark/editorial mood | Placeholder fill habit | Custom SVG plates, Draco `.glb`, or edge-matched studio video |
| 8 | **Floating Badge Spam ("✨ AI-Powered")** | Clutters the fold and cheapens authority | Copied from generic SaaS hero templates | Single mono telemetry line (`[ 01 / PRIVATE ]`) |
| 9 | **Repetitive Section Layouts** | Scroll fatigue; feels like a database dump | Repeating one `<CardGrid>` component | Alternate layout & motion families across a 5-beat film arc |
| 10 | **Random Bouncy Animations (`ease-in` / `transition: all`)** | Feels jittery and amateurish | Unconstrained CSS utility defaults | `<300ms` `ease-out` curves, `transform`/`opacity`/`clip-path` only |
| 11 | **Card-Wrapping Everything** | Boxes around manifestos/FAQs waste space | Treating every block as a SaaS card | Place prose, FAQs, and metrics directly on the canvas with hairline dividers |
| 12 | **Poor Mobile Collapse** | Overflow, clipped 3D cards, tiny touch targets | Designing desktop-only and hoping `sm:` works | Frame `390×844` first with `overflow-x: clip` and `100dvh` |
| 13 | **Generic Tarot Clichés (Neon Violet + Crystal Balls)** | Looks like a spam horoscope app | Literal keyword-to-clipart association | Luxury editorial sanctuary (`#070606` + `#C89B54` + sacred geometry + tactile ritual) |
| 14 | **Dead Static Hero (Zero Proof)** | Forces user to scroll before seeing value | Separating "marketing" from "product" | Put interactive proof (live card, UI frame, 3D stage) in the first viewport |
