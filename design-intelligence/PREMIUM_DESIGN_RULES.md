# PREMIUM_DESIGN_RULES.md — 15 Non-Negotiable Standards

1. **Research before designing:** Never generate code before locking brand identity, audience, and reference patterns.
2. **Understand the brand before selecting a visual style:** Match substrate (`#070606` obsidian, `#F5F1EA` warm bone, `#0B0F17` slate) to the domain's emotional key.
3. **Select layout from content and purpose:** Use Bento grids for modular capabilities, Swiss 1px grids for editorial specs, and asymmetric splits for narrative + visual proof.
4. **Choose the hero section intentionally:** Select from the 25+ archetypes in `HERO_SECTION_LIBRARY.md`; never default to centered H1 + 2 buttons + purple glow.
5. **Establish typography before building sections:** Lock Display, Body, and Mono Telemetry scales (`5–6×` H1:body ratio) first.
6. **Use intentional visual hierarchy:** Step text contrast via opacity (`100% → 72% → 50% → 35%`) rather than random muddy greys.
7. **Use imagery that supports the narrative:** Every image, video, or SVG must earn its pixels and edge-match `--bg`.
8. **Create distinctive section compositions:** Never place two identical layout structures back-to-back.
9. **Use motion with a clear purpose:** Motion clarifies state, hierarchy, or spatial continuity—never decoration.
10. **Maintain alignment and spacing consistency:** Enforce an 8-point spacing rhythm and aligned grid baselines.
11. **Design mobile experiences deliberately:** Frame `390×844` first; collapse multi-column splits cleanly with `overflow-x: clip`.
12. **Prioritize usability and accessibility:** Semantic landmarks, keyboard focus, `aria-expanded` / `aria-modal`, `prefers-reduced-motion`.
13. **Optimize performance:** Animate only `transform`, `opacity`, and `clip-path`; pause off-screen `<canvas>`/`WebGL` via `IntersectionObserver`.
14. **Avoid generic AI website patterns:** Run `GENERIC_AI_MISTAKES.md` before shipping.
15. **Perform a complete visual quality audit:** Inspect desktop, tablet, and mobile and score against `QUALITY_CHECKLIST.md` (target 90+/100).
