# JHANVERSE — Architecture & Learning Guide

This document grows with each stage so you can understand every file, dependency, and design choice from the ground up.

---

## Stage 2 — Visual Foundation & Data Layer

### What was implemented
1. **Next.js App Router + TypeScript + Tailwind v4 scaffold** with Three.js, React Three Fiber, Drei, Framer Motion, and Lucide Icons installed and verified compatible.
2. **Centralized design token system** (`styles/tokens.css`) bridged into Tailwind v4 via `@theme inline` inside `app/globals.css`.
3. **Self-hosted variable typography** (`app/layout.tsx`) importing `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono`.
4. **Reduced-motion foundation** (`components/animations/MotionProvider.tsx` and `components/animations/Reveal.tsx`).
5. **Typed content layer (`data/*.ts`)** separating personal copy, projects, certifications, role models, desk metadata, journal examples, and contact details from React UI components.
6. **Verified static assets** inside `public/assets/` (`portraits/`, `resume/`, `models/`).
7. **Core utility hooks (`hooks/`)**: `useActiveSection.ts`, `useIsMobile.ts`, `usePrefersReducedMotion.ts`.

### Why this architecture matters (key decisions)
| Decision | Why | Alternative Considered |
| --- | --- | --- |
| **Next.js 16 App Router** | Matches Vercel deployment, SEO metadata, self-hosted fonts, and static `/projects/[slug]` & `/journal/[slug]` routes | Vite SPA |
| **TypeScript `5.9.3` (not `7.x`)** | `eslint-config-next@16.5.3` enforces `typescript < 6.1.0` | Waiting for ecosystem upgrade |
| **Tailwind v4 `@theme inline`** | Connects CSS variables in `styles/tokens.css` straight to utility classes | Hardcoded hex values in JSX |
| **Self-hosted `@fontsource-variable/*`** | Deterministic offline/CI/Vercel builds with zero external font fetch flakiness | `next/font/google` |
| **Tiny `MotionProvider` client wrapper** | Keeps `app/layout.tsx` as a Server Component while honoring `prefers-reduced-motion` | Marking root layout `"use client"` |
| **Typed `data/*.ts` files** | Zero database needed, full autocomplete, clean separation of content and UI | Hardcoded strings in JSX |

---

## Stage 3 & Stage 4 — Real-Time 3D Desk & Interactions

- **Coordinate system:** `+Y` up, `+Z` toward viewer, `y = 0.00` = desk surface top.
- **Zero-CDN reflections:** `<Environment>` uses procedural `<Lightformer>` panels instead of remote HDR presets.
- **`InstancedMesh` keyboard:** 65 keycaps rendered in **1 GPU draw call**.
- **React 19 GPU texture hygiene:** Mutable `CanvasTexture` instances are created, attached (`mat.color.set("#ffffff")`), and disposed strictly inside `useEffect`.
- **Exponential frame-rate-independent damping:** `alpha = reducedMotion ? 1 : 1 - Math.exp(-speed * delta)` keeps motion identical on 60 Hz and 120 Hz screens with zero `setState` inside `useFrame`.
- **Dual-layer portrait crossfade:** Outgoing snapshot on back plane, incoming cropped portrait fading `0 -> 1` on front plane.

---

## Stage 5 — Live Websites on Desk + Portfolio Sections & Detail Routes

### What was upgraded on the 3D desk
1. **Monitor (`Monitor.tsx` + `lib/deskTextures.ts`)** now displays the **CivicEye (`civiceye.co.in`) flagship front page** using verified copy fetched from the live site (headline, CTAs, map preview card, 5-step workflow strip).
2. **Smartphone (`DeskProps.tsx` + `lib/deskTextures.ts`)** now displays the **Suraksha (`suraksha2-teal.vercel.app`) landing page**, **raises & rotates squarely toward the camera** on click (identical damping feel to the boxing gloves), and supports an independent **Screen ON / OFF** toggle via both the physical right-edge power button and the HUD toolbar.
3. **Live Websites Browser Modal (`components/projects/MonitorPreviewModal.tsx`)** embeds the actual live websites inside an `<iframe>` across switchable tabs (**CivicEye ★**, **Bell State Academy**, **Suraksha**, **GENEB Explorer**) alongside a **Brief** tab, reload control, `Open Live Site ↗` fallback, and `/projects/[slug]` link.

### Why the 3D screens use static PNG screenshots while the modal uses `<iframe>`
Embedding live cross-origin iframes directly inside WebGL (`<Html transform>`) breaks scroll performance, causes z-index glitches with camera parallax, and leaves blank rectangles when external servers send `X-Frame-Options` / `CSP frame-ancestors` headers (such as Streamlit Cloud). Mapping crisp real PNG screenshots onto the 3D desk screens (upgraded in Stage 6 from earlier canvas placeholders) keeps WebGL razor-sharp at 60 fps, while clicking the monitor opens the **real interactive `<iframe>`** with copy URL, **Brief** tab, and `Open Live Site` fallback.

### New Portfolio Sections & Static Routes
- `components/sections/AboutSection.tsx` — editorial bio, verified Amrita Vishwa Vidyapeetham Bangalore · 2030, avatar placeholder, philosophy, three-pillar interests, and learning journey
- `components/sections/ProjectsSection.tsx` + `components/projects/ProjectCard.tsx` + `components/projects/ProjectDetail.tsx`
- `components/sections/AchievementsSection.tsx` — Education, verified certifications, competitions, and a link to the full-text resume view
- `app/resume/page.tsx` + `data/resume.ts` — complete resume text with `components/resume/ResumeActions.tsx` providing the original PDF download and print controls
- `components/sections/JournalSection.tsx` — category-filtered feed with `Example Template` badges
- `components/sections/ContactSection.tsx` + `lib/contactAdapter.ts` — validated form with honest `mailto:` / copy-message fallback and documented `NEXT_PUBLIC_CONTACT_ENDPOINT` adapter slot
- `components/navigation/Footer.tsx` — minimal footer with role-model non-affiliation notice
- `app/projects/[slug]/page.tsx` & `app/journal/[slug]/page.tsx` — pre-rendered at build time via `generateStaticParams()` for fast shareable URLs

### Key Next.js bug/detail worth remembering (`generateStaticParams` + async `params`)
In Next.js 16 App Router, route `params` is a `Promise<{ slug: string }>` that must be `await`ed inside Server Component pages and `generateMetadata`. `generateStaticParams()` runs at build time so every project and journal route is statically pre-rendered with zero runtime server cost.

---

## Stage 6 — Real Screen Screenshots, Responsive Layouts & Mobile 2D Desk

### What was implemented
1. **Real screenshot textures on the 3D desk**:
   - `public/assets/screens/civiceye-monitor.png` (`1918 × 819`, ratio `2.342`) mapped via `THREE.TextureLoader` onto the `2.8 × 1.2` (`2.333`) Monitor LCD panel — virtually pixel-for-pixel exact framing with zero cropping.
   - `public/assets/screens/suraksha-phone.png` (`720 × 1600`, ratio `0.450`) mapped onto the resized `0.240 × 0.533` (`0.450`) Smartphone display — removed the synthetic camera pill cutout so the real Android status bar reads cleanly.
   - **Bright-UI emissive calibration:** Because both screenshots have warm cream / white backgrounds, `emissiveIntensity` is calibrated around `0.42–0.56` (instead of `0.9`) so ACES Filmic tone mapping keeps text, red/blue buttons, and artwork vibrant instead of blowing out to pure white.
2. **Touch-first `components/desk/MobileDeskFallback.tsx`** rendered on phones (`< 768px`) and reused as the `WebGLErrorBoundary` fallback on desktops without WebGL:
   - Interactive CivicEye flagship monitor card (taps open the live websites browser modal)
   - Interactive Suraksha smartphone card with Framer Motion spring raise/dock + Screen On/Off toggle
   - Crossfading 4:5 role-model portrait switcher (Islam, Goggins, Hormozi) with verified crop positions
   - Boxing gloves stance toggle and warm desk lamp glow toggle
3. **Hydration-safe responsive switch (`DeskExperience.tsx` + `useIsMobile(768)`)**: avoids SSR/client HTML mismatch while loading lightweight 2D UI on phones and full real-time 3D on tablets/desktops.
4. **Tablet & mobile refinements**: adjusted hero spacing/typography on `768px` tablets, taller mobile `MonitorPreviewModal` viewport (`90svh`), and consistent `32px–52px` touch targets.

---

## Stage 7 — QA, Accessibility, Performance & Three.js Polish

### Real issues caught and fixed during audit
| Area | Finding | Fix Applied |
| --- | --- | --- |
| **WCAG AA Color Contrast** | `--text-muted: #6e7684` scored `4.03:1` on surface (`#121418`) and `4.30:1` on void (`#0a0b0d`) — slightly below `4.5:1` for small labels | Raised `--text-muted` to `#8b93a3` (**`5.97:1` on surface** — all color tokens now pass WCAG AA) |
| **Three.js `0.188.0` Shadow Map Warning** | R3F `<Canvas shadows>` defaults to `PCFSoftShadowMap` (removed/aliased in Three.js r188) | Passed `shadows="percentage"` which selects `THREE.PCFShadowMap` cleanly |
| **WebGL Context-Loss Recovery** | Mid-session GPU driver crash could freeze the 3D canvas | Added `webglcontextlost` listener in `DeskScene.tsx` transitioning smoothly to `MobileDeskFallback` |
| **Modal Keyboard Accessibility** | Opening `MonitorPreviewModal` did not shift focus inside, trap `Tab`, or lock background page scroll | Added focus transfer to Close button, `Tab`/`Shift+Tab` focus trap, scroll lock while open, `Escape` handler, and focus restoration on close |
| **Skip Navigation Landmark** | Tailwind `sr-only focus:not-sr-only` was fragile and `#main-content` lacked `tabIndex={-1}` | Added dedicated `.skip-link` CSS (`position: fixed; z-index: 9999; transform` slide-in with crisp `#f8fafc` border + `#93c5fd` focus ring) and `tabIndex={-1}` + `scroll-mt-[var(--nav-height)]` on `<main id="main-content">` across all routes |
| **External Link Popup Blocking** | Bare `<a target="_blank">` fails silently inside sandboxed preview iframes | Added `lib/externalLink.ts` + `components/projects/ExternalSiteLink.tsx`: opens normally via `window.open` + `popup.opener = null` on regular browsers, and surfaces a **Copy URL** (`clipboard` + `execCommand` fallback) + **Open here** recovery bar if blocked; added `allow-popups-to-escape-sandbox` to embedded iframes |

### Verified checks passing
- All `target="_blank"` links include `rel="noreferrer noopener"`
- Zero hardcoded `localhost` / `127.0.0.1` URLs in app source
- Exactly one `<h1>` per page with clean `h2 → h3 → h4` heading order
- Full `prefers-reduced-motion` support across both Framer Motion and R3F `useFrame`
- Note on upstream warning: `THREE.Clock` deprecation log comes internally from `@react-three/fiber@9.8.2` when paired with `three@0.188.0` — harmless until R3F updates internally to `THREE.Timer`

---

## Stage 8 — Deployment Documentation & Vercel Readiness

- Rewrote **`README.md`** with stack overview, local commands, full folder map, file-by-file content-editing guide, `NEXT_PUBLIC_CONTACT_ENDPOINT` contact adapter instructions, Vercel deployment checklist, post-deploy verification checklist, and troubleshooting table.
- Added **`.env.example`** documenting `NEXT_PUBLIC_CONTACT_ENDPOINT=` with zero secrets.
- Corrected **`public/assets/models/README.md`** and Stage 5 screen notes above so every document accurately reflects the shipped code.