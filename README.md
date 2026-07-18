# KASANÉ — Next.js + GSAP + Three.js

A faithful clone of **kasane-keyboard.com**'s home experience: a scroll-driven 3D urushi-lacquered keyboard, rebuilt on Next.js 14 (App Router), GSAP ScrollTrigger, and Three.js — loading the site's **real GLB models**.

## Run
```bash
cd kasane-next
npm install     # Node 18.18+ required
npm run dev     # → http://localhost:3000
```

## How it works
- `app/page.jsx` — server-rendered content (hero, `#threeDScrollSection` + 6 callouts, FEEL & PLAY videos, TECH & SPEC accordion, footer).
- `components/KasaneExperience.jsx` — `'use client'`. Dynamically imports GSAP + the scene module (WebGL needs `window`), boots the scene, wires the accordion / menu / scroll reveals.
- `lib/kasane-scene.js` — framework-agnostic Three.js + GSAP scene (identical to the standalone `../scene/kasane-scene.js`). Loads all 5 GLBs, DRACO-decodes the keyboard, and scrubs each model's baked Blender animation by scroll progress; the camera follows animated empties from `camera-position/target.glb`.
- `public/assets/` — real cloned models, textures, videos, images, self-hosted fonts, and the DRACO decoder. Scene uses `assetBase="/assets"`.

## Fonts
Body **Inter** + heading **Playfair Display** via `next/font/google` (matches the original's `h1–h4{font-family:playfair,serif}`).

## ⚠️ Before deploying
This clones a **demo/portfolio site**. The brand name, copy, ©, GLB models, textures and videos belong to the original author (no public license → all rights reserved). Replace them with your own before any public deployment — keep the technique, swap the content.
