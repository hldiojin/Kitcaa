# NOTES — KASANÉ clone

Faithful clone of **https://kasane-keyboard.com/** (home experience only).

## Source & technique
- Original: react-three-fiber + @react-three/drei, GSAP ScrollTrigger, Next.js. Dark, studio-lit portfolio/product page for an urushi-lacquered 65% keyboard.
- Core effect (verified against the site bundle, chunk 936): every GLB carries a **baked Blender animation**; a single ScrollTrigger over `#threeDScrollSection` scrubs each clip's `time = duration * progress`. The camera is not keyframed in code — it follows animated empties from `camera-position-v1.glb` / `camera-target-v1.glb`, lerped for smoothing. Single `Environment preset="studio"` at intensity `0.1` (stood in with three's `RoomEnvironment`).

## This build (stack)
- **Next.js 14.2.15** (App Router) · **React 18.3.1** · **three 0.169** · **gsap 3.12.5**.
- `app/page.jsx` — SSR content (hero, 6 scroll callouts, FEEL & PLAY videos, 7-item TECH & SPEC accordion, footer).
- `components/KasaneExperience.jsx` — `'use client'`; dynamically imports GSAP + scene (WebGL needs `window`), wires accordion/menu/callout reveals/canvas fade.
- `lib/kasane-scene.js` — framework-agnostic three.js scene: loads 5 GLBs (DRACO-decoded keyboard), real PBR/webp textures, scrubs baked clips + camera rig by scroll, damped mouse parallax.
- Fonts: body **Inter**, headings **Playfair Display** via `next/font/google` (matches original `h1–h4{font-family:playfair,serif}`).

## Fidelity (this pass)
| Axis | Score | Note |
|---|---|---|
| Structure | 5/5 | hero → 3D scroll (6 callouts) → feel&play → tech&spec → footer, 1:1 with home route |
| 3D technique | 5/5 | real GLBs, DRACO, baked-clip scrub + empties-driven camera reproduced faithfully |
| Visual | 4/5 | intentionally dark studio look matches original; materials approximated by mesh-name → PBR mapping |
| Interaction | 5/5 | scroll scrub, callout pin/reveal, accordion, menu overlay, video IntersectionObserver play/pause |
| Content replacement | 0/5 | **not done** — still the original's brand/copy/media (faithful mode; see checklist) |

## Routes (the real site is multi-route — kasane-keyboard.com)
| Route | Status | Notes |
|---|---|---|
| `/` | ✅ full | 3D scroll-scrubbed keyboard hero + 6 callouts + FEEL&PLAY videos + TECH&SPEC accordion. **Lenis inertia smooth-scroll** (driven by GSAP ticker so the 3D scrub stays synced). Scene brightness raised: env intensity 0.32, exposure 1.35, envMap 0.3 (was 0.1/1/0.1). |
| `/craftanddesign` | ✅ full faithful | editorial page, verbatim copy, real harvested imagery (ukiyo-e / temple / urushi), 3 lacquer expressions (艶錆澄), kasaneru meaning grid |
| `/contact` | ✅ full faithful | "Get in Touch" over concept-reel video, verbatim demo-project copy, View Works CTA. `View Works` currently → `/` (swap in the author's real portfolio URL if wanted) |
| `/feelandplay` | ✅ full 3D | interactive **type-to-feel + configurator**: real `keyboard-v4.glb` on the wood floor. **Type on your keyboard or click a keycap → that cap depresses and springs back** (matches the live site's keydown/keyup + pointerdown model). Live material swap across the 3 urushi finishes (tsuya·sabi / tsuya·sumi / sabi·sumi, real PBR maps), sound toggle, fixed 3/4 typing view + parallax. Videos + switch-family grid below. |
| `/techandspec` | ✅ full 3D | **wireframe blueprint** exploded view matching the live site: real `keyboard-v3.glb` (12 parts) drawn as white see-through edge lines on black, **assemble→explode intro on load**, 3-zone layout (parts list left · model center · description right). Hovering a part (list or 3D) lights its lines gold, dims the rest, and shows its spec on the right. 7-item spec accordion below. |

Shared chrome: `components/SiteHeader.jsx` (header + menu overlay, real routing), `SiteFooter.jsx`, `ScrollReveal.jsx`, `SpecAccordion.jsx`.
3D: `lib/feelplay-scene.js` + `components/FeelPlayExperience.jsx`; `lib/techspec-scene.js` + `components/TechSpecExperience.jsx`. Both dynamic-import three.js client-side.

## Verified (2026-07-18)
- `npm run build` → clean (0 errors); all 5 routes prerender as static.
- Headless Chromium render of every route at 1440×900: home loader completes + WebGL live + camera scrubs on scroll; craft/contact/feel/tech all render with **0 console errors**.
- All critical assets serve 200 with real byte sizes (5 GLBs, DRACO wasm, textures, videos, favicon, craft imagery).
- Two `net::ERR_ABORTED` on `.mp4`s are **benign** — media range requests aborted on teardown; curl confirms 200.
- **No tracking** present (no gtag/GTM/GA/fbq/hotjar/clarity in source or assets).

## 3D asset / fidelity notes (feelandplay + techandspec)
- Real assets harvested to `public/assets/{models,textures,images}/{feel-and-play,tech-and-spec}/`.
- Per-finish map sets differ on the real site and are reproduced as-is: **tsuya-sabi** ships normal+roughness only (no diffuse → dark lacquer base color), **tsuya-sumi** diffuse only, **sabi-sumi** the full diffuse+normal+roughness set.
- Materials assigned by GLB node name (both GLBs ship 0 embedded materials) — visually faithful, tune per-mesh if a part reads off. techspec PCB is tinted green for legibility.
- **Sound toggle is UI-only — and this is faithful.** Verified by grepping the live `/feelandplay` JS bundle (all chunks): it contains **no audio asset and no audio code** — no `AudioContext`, `new Audio`, `.mp3/.wav/.ogg`, oscillator, or sound library, and no `static/media` audio. The original ships no fetchable typing audio, so our toggle (real sound-on/off icons + held state, no playback) matches the source. Deliberately did NOT synthesize a click (would violate clone-real-technique-never-guess).
- **Typing mechanic** (`lib/feelplay-scene.js`): `KeyboardEvent.code` → keycap node (e.g. `Enter`→`keycap-Enter`); `keydown`/`keyup` + `pointerdown` raycast press the cap. The 12 baked GLB clips are the load-in assembly (not per-key presses), so the press is code-driven — the cap translates along **world-down** (converted to parent-local; the caps' own local Y is not vertical) by ~size×0.02 and springs back. Two gotchas handled: GLTFLoader sanitizes node names (`keycap-A.003`→`keycap-A003`, strip trailing 3 digits), and switch stems import as multi-primitive groups so only the visible keycap is pressed.
- **techandspec wireframe** (`lib/techspec-scene.js`): each part = an invisible transparent solid mesh (kept for raycast picking) + a white `EdgesGeometry` `LineSegments` child (what you see). Parts explode along Y from assembled→exploded on load; hover recolors line materials (idle #dedede / hot gold / dim #4a4a4a). The live page is a fixed single screen (no scroll) — matched with a compact centered hero + static model + parallax (no continuous spin).

## Known gaps / cleanup
- **~8.5 MB dead weight in `public/`**: raw recon harvest is unreferenced by the app —
  `public/assets/images/kasane-keyboard.com/` (6.5M, raw WebP saved as `*.bin`), `public/assets/css/kasane-keyboard.com/` (768K), `public/assets/fonts/kasane-keyboard.com/` (1.3M). Safe to delete — the app uses `next/font/google` + its own organized `assets/{models,textures,videos,images/home}` dirs. Left in place (not author-created by this pass); delete to slim the deploy.
- Materials are assigned by mesh-name heuristic (`assignKeyboardMaterial`), not the original's exact material graph — visually close, tune per-mesh if a specific part reads wrong.

## ⚠️ Before deploying — IP replacement checklist
This clones a **demo/portfolio site with no public license → all rights reserved**. Everything below belongs to the original author; replace before any public deployment. Keep the technique, swap the content.
- [ ] Brand name / wordmark "KASANÉ" (header, loader, footer, metadata title)
- [ ] All copy (hero, 6 callouts, TECH & SPEC accordion, footer ©)
- [ ] GLB models (`public/assets/models/{home,feel-and-play,tech-and-spec}/*.glb`)
- [ ] Textures (`public/assets/textures/{home,feel-and-play}/**`)
- [ ] Videos (`public/assets/videos/*.mp4`)
- [ ] Images (`public/assets/images/**`) incl. craft imagery (ukiyo-e / temple / urushi photos) + favicon
- [ ] Confirm font licensing for your own build (Inter + Playfair are OFL, fine)

## Run
```bash
npm install     # Node 18.18+
npm run dev     # → http://localhost:3000
npm run build   # production build
```
