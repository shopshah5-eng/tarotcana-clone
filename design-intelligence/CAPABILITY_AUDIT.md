# CAPABILITY_AUDIT.md — Honest Engineering & Design Capability Matrix

This audit separates what can be reliably engineered in-house from what requires documentation study, external assets, or cannot be claimed.

## Category A: Strong Existing Capabilities (Reliable Production Execution)
- **Core Web Stack:** Semantic HTML5, modern CSS (Grid, Flexbox, `clamp()`, `clip-path`, `preserve-3d`), TypeScript, React 19, Next.js 15 App Router, Tailwind CSS v4.
- **Typography & Design Systems:** Custom Google/variable font pairing, `tabular-nums`, `text-wrap: balance`, 60/30/10 token architectures, Double-Bezel & Swiss 1px surfaces.
- **Motion & Scroll:** Framer Motion (`AnimatePresence`, spring drawers, accordions), GSAP + `ScrollTrigger` (`useGSAP` cleanup), Lenis smooth scroll sync, hardware-accelerated 3D CSS card flips and pointer-tilt spotlights.
- **Procedural & Vector Graphics:** Custom SVG sacred geometry/editorial plates, SVG `feTurbulence` film grain, lightweight 2D `<canvas>` particle systems paused off-screen via `IntersectionObserver`.
- **Responsive, A11y & Performance:** Mobile-first `390px → 1440px` breakpoints, `prefers-reduced-motion` branches, ARIA dialogs/accordions, `next build` static optimization.

## Category B: Learnable Capabilities (Via Installed Reference Packs & Docs)
- **Three.js / React Three Fiber (`r186` / `R3F 9.8`):** Interactive `.glb` product stages, `RoomEnvironment` PMREM lighting, `camera.setViewOffset`, custom GLSL/TSL shaders (via `C:\Users\Asus\references\threejs-skills` and `Threejs-Awesome-Graphics-Agent-Skills`).
- **Advanced GSAP Plugins:** `SplitText`, `Flip`, `MorphSVG` choreography (via `C:\Users\Asus\references\gsap-skills`).

## Category C: External Dependency Capabilities (Require External Assets / APIs)
- **Photorealistic Brand Photography & 4K Video Loops:** Requires client-supplied shoots, ComfyUI/Flux/Wan video generation, or curated `.mp4`/`.m3u8` hosting.
- **Custom `.glb` 3D Models & Rive/Lottie Files:** Requires Blender/Spline/Rive source exports.
- **Live Calendar / Payment Processing:** Requires Cal.com, Stripe, or backend webhook integration for real transactions.

## Category D: Unsupported or Unreliable Capabilities
- **Live Visual Screenshot Critique Without Browser Control:** Cannot visually inspect rendered pixels if browser automation is stopped or unavailable; requires explicit browser verification or user review.
- **Real-Time Multi-User WebRTC Video Rooms:** Out of scope for static/marketing frontend builds without dedicated media infrastructure.
