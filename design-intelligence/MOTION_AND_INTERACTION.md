# MOTION_AND_INTERACTION.md — Purposeful Physics & GPU Safety

## 1. Motion Evaluation Filter
Before adding any animation, verify:
1. Does it clarify state, hierarchy, or narrative?
2. Is it GPU-composited (`transform`, `opacity`, `clip-path` only)?
3. Does it stay `<300ms` for UI feedback (`ease-out` curves like `cubic-bezier(0.22, 1, 0.36, 1)`)?
4. Does it degrade gracefully under `prefers-reduced-motion` and on mobile touchscreens?

## 2. Approved Stack & Patterns
- **Smooth Scroll + Scroll Choreography:** `Lenis` synced to `gsap.ticker` + `ScrollTrigger` inside `useGSAP()` (with automatic cleanup).
- **UI & Layout Transitions:** `Framer Motion` for origin-aware drawers (`scale(0.95) → 1`), accordion heights, and staggered reveals.
- **Micro-Interactions (Emil Kowalski):** `active:scale-[0.97]` (`120–160ms`) on buttons; never use `ease-in` or `transition: all`.
- **Canvas / WebGL Safety:** Cap `dpr={[1, 2]}`, mutate refs in `useFrame` (never `setState`), and pause off-screen loops via `IntersectionObserver`.
