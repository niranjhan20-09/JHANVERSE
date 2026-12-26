# JHANVERSE

Personal studio-desk portfolio and interactive 3D digital universe for **Niranjhan** (B.Tech Artificial Intelligence & Data Science, Amrita Vishwa Vidyapeetham, Bangalore · Class of 2030).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber / Three.js**, and **Framer Motion**. No database or unnecessary backend is required.

---

## Features

- **Interactive 3D Studio Desk (`>= 768px`)**
  - **Studio Monitor** displaying the real **CivicEye** front-page screenshot (`civiceye-monitor.png`). Clicking opens an in-place live website browser modal with switchable project tabs, a **Brief** tab, copy URL, reload, and `Open Live Site`.
  - **Smartphone** displaying the real **Suraksha** landing screenshot (`suraksha-phone.png`). Clicking the phone raises/rotates it toward the viewer; the side power button (or HUD control) toggles OLED screen power.
  - **Role Model Portrait Frame** smoothly crossfading between three personal inspirations (Islam Makhachev, David Goggins, Alex Hormozi) with neutral non-affiliation labeling.
  - **Boxing Gloves** physical stance toggle (discipline & strength training accent).
  - **Desk Lamp** toggling the warm `#E8C391` studio key light.
  - **Field Notebook** jumping straight to the Lab / Journal section.
- **Touch-First 2D Interactive Desk (`< 768px` & WebGL Fallback)**
  - Lightweight mobile layout mirroring monitor preview, raisable Suraksha phone + screen toggle, crossfading portraits, gloves, and lamp controls — also used automatically if WebGL is unavailable or context is lost.
- **Hybrid App Router Portfolio**
  - Single scrollable landing page (`Home`, `About`, `Projects`, `Achievements`, `Lab / Journal`, `Contact`) with persistent fallback navigation and scroll-spy highlighting.
  - Pre-rendered static case studies at **`/projects/[slug]`** (`civiceye`, `bell-state-academy`, `suraksha`, `geneb-explorer`) and journal notes at **`/journal/[slug]`**.
- **Accessibility & Motion Hygiene**
  - WCAG AA contrast across all typography tokens (`>= 4.5:1`), dedicated `.skip-link` (`Tab` from top), `<main id="main-content">` landmark, modal focus trap + `Escape` + focus restore, `prefers-reduced-motion` honored in both Framer Motion and R3F `useFrame`.
- **Resilient External Links**
  - `ExternalSiteLink` opens external sites in a new tab on normal browsers (`window.open` + `popup.opener = null` + native `target="_blank" rel="noreferrer noopener"`). Inside sandboxed preview frames that block popups, it detects the block immediately and shows a recovery bar with **Copy URL** and **Open here**.

---

## Tech Stack

| Layer | Package | Role |
| --- | --- | --- |
| Framework | `next@16.5.3` + `react@19.3.1` | App Router, static generation (`generateStaticParams`), metadata |
| Language | `typescript@5.9.3` | Strict typing (pinned `< 6.1.0` for `eslint-config-next`) |
| Styling | `tailwindcss@4.3.5` + `styles/tokens.css` | Centralized design tokens bridged via `@theme inline` |
| Fonts | `@fontsource-variable/{space-grotesk,inter,jetbrains-mono}` | Self-hosted variable fonts (zero build-time font fetch risk) |
| 3D Desk | `three@0.188.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9` | Procedural studio desk, real screenshot textures, `Lightformer` lighting |
| Motion | `framer-motion@15.0.3` | Scroll reveals, mobile 2D desk springs, modal transitions |
| Icons | `lucide-react@1.96.0` | Crisp UI icons |

---

## Local Development

### Prerequisites
- Node.js `>= 20` (developed on `v22.x`)
- npm `>= 10`

### Commands

```bash
# Install dependencies
npm install

# Start development server (binds 0.0.0.0:3000)
npm run dev

# Type-check TypeScript
npm run typecheck

# Run ESLint
npm run lint

# Build production bundle
npm run build

# Serve production build locally
npm run start
```

> **Tip:** Stop `npm run dev` before running `npm run build`. If you switch between dev and production builds, clear `.next` first (`rm -rf .next && npm run build`) to avoid stale chunk manifests.

---

## Project Structure

```text
app/
  layout.tsx                  # Root layout, self-hosted fonts, .skip-link, MotionProvider
  globals.css                 # Tailwind v4 @theme inline bridge, .skip-link, base styles
  page.tsx                    # Main scrollable universe
  projects/[slug]/page.tsx    # Static case-study pages (SSG)
  journal/[slug]/page.tsx     # Static Lab / Journal reading views (SSG)

components/
  animations/                 # MotionProvider (reduced motion) + Reveal
  desk/                       # 3D DeskScene, Monitor, DeskProps, BoxingGloves, PortraitFrame,
                              # DeskHud, DeskExperience, WebGLErrorBoundary, MobileDeskFallback
  navigation/                 # Navbar (fallback nav + scroll-spy) + Footer
  projects/                   # MonitorPreviewModal, ProjectCard, ProjectDetail, ExternalSiteLink
  sections/                   # About, Projects, Achievements, Journal, Contact

data/                         # Single source of truth for all editable content (no DB needed)
  profile.ts                  # Name, headline, bio, interests, learning journey, avatar slot
  projects.ts                 # Projects, live URLs, role separation, placeholders
  achievements.ts             # Education, certifications, competitions, resume config
  resume.ts                   # Full resume text rendered by /resume
  journal.ts                  # 6 categories + clearly marked example entries
  roleModels.ts               # Portrait paths, framing, neutral notes
  deskConfig.ts               # Desk prop metadata + Navbar section list
  contact.ts                  # Email, GitHub, LinkedIn, contact endpoint env var name

hooks/                        # useActiveSection, useIsMobile, usePrefersReducedMotion
lib/                          # deskTextures (procedural PBR), contactAdapter, externalLink
public/assets/
  portraits/                  # islam.png, goggins.png, hormozi.png
  screens/                    # civiceye-monitor.png, suraksha-phone.png
  resume/                     # Niranjhan_Resume.pdf (original download)
  models/                     # Optional slot for future custom .glb / .gltf models
styles/tokens.css             # Graphite, warm lamp (#E8C391), electric blue (#3B82F6) tokens
docs/ARCHITECTURE.md          # Detailed learning guide (Stages 2–8)
```

---

## Content-Editing Guide

All personal copy, links, and placeholder records live inside **`data/`** and **`public/assets/`** — you rarely need to touch React components to update your portfolio.

| What to update | Where to edit |
| --- | --- |
| Bio, education summary, philosophy, interests, learning journey | `data/profile.ts` |
| Profile avatar photo | Drop image into `public/assets/` (e.g. `avatar.jpg`) and set `avatar.src` in `data/profile.ts` |
| Projects, live URLs, tech stacks, GitHub links, contributions | `data/projects.ts` |
| Certifications (keep incomplete courses as `"Status TBC"`), competitions, hackathons | `data/achievements.ts` |
| Resume view & PDF | Edit `data/resume.ts` for the full text at `/resume`; replace `public/assets/resume/Niranjhan_Resume.pdf` or update `RESUME_CONFIG` in `data/achievements.ts` for the download |
| Lab / Journal entries & code snippets | `data/journal.ts` |
| Role-model portraits & crop alignment | `public/assets/portraits/` + `data/roleModels.ts` |
| Monitor & phone screen screenshots | Replace `public/assets/screens/civiceye-monitor.png` (`~2.33:1`) or `suraksha-phone.png` (`~0.45:1`) |
| Email, GitHub, LinkedIn, extra social slots | `data/contact.ts` |
| Desk prop labels/hints & Navbar sections | `data/deskConfig.ts` |
| Palette colors & typography hierarchy | `styles/tokens.css` |

> **Content integrity note:** Placeholder entries (unknown tech stacks, project metrics, `Status TBC` certifications, and `Example Template` journal posts) are intentionally labeled. Replace them only with verified facts.

---

## Optional Contact Form Backend (`NEXT_PUBLIC_CONTACT_ENDPOINT`)

By default, **no backend is required**. When `NEXT_PUBLIC_CONTACT_ENDPOINT` is unset, the contact form runs client-side validation and opens a clear fallback panel with:
- A pre-filled **`mailto:jhanverse123@gmail.com`** button, and
- A one-click **Copy message** action.

To enable direct POST submissions later (for example via Formspree, Web3Forms, or your own serverless endpoint):
1. Copy `.env.example` to `.env.local` for local testing.
2. Set:
   ```env
   NEXT_PUBLIC_CONTACT_ENDPOINT=https://your-form-endpoint.example/submit
   ```
3. Add the same variable in **Vercel → Project Settings → Environment Variables**, then redeploy.

`lib/contactAdapter.ts` sends a JSON `POST` payload `{ name, email, message }` and surfaces clear error/success states.

---

## Vercel Deployment Checklist

### 1. Push your branch to GitHub
```bash
git status
git add .
git commit -m "Complete JHANVERSE portfolio (Stages 1-8)"
git push origin arena/8015e90c-jhanverse
```
Merge your pull request into `main` on GitHub (or deploy the working branch directly as a preview deployment).

### 2. Import into Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and select **`niranjhan20-09/JHANVERSE`**.
2. Confirm detected settings:
   - **Framework Preset:** Next.js
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default)
3. *(Optional)* Under **Environment Variables**, add `NEXT_PUBLIC_CONTACT_ENDPOINT` only if you connect a form service.
4. Click **Deploy**.

### 3. Post-Deploy Verification Checklist
Run these checks on your live `https://*.vercel.app` URL (outside any embedded preview iframe):

- [ ] **3D desk renders smoothly** on desktop (`>= 768px`) with crisp CivicEye monitor and Suraksha phone screenshots.
- [ ] **Monitor click → `Open Live Site`** opens **all 4 websites** directly in new browser tabs (`civiceye.co.in`, `bell-state-academy.lovable.app`, `suraksha2-teal.vercel.app`, `geneb-explorer...streamlit.app`) with **no** blocked-popup banner.
- [ ] **Smartphone** lifts & rotates smoothly on click; power button toggles screen ON/OFF.
- [ ] **Portrait frame** crossfades between Islam, Goggins, and Hormozi with neutral labeling.
- [ ] **Boxing gloves** toggle resting stance and **Desk lamp** toggles warm light.
- [ ] **Navbar** scroll-spy highlights `Home`, `About`, `Projects`, `Achievements`, `Lab / Journal`, and `Contact` (including at the bottom of the page).
- [ ] **Skip to main content** slides cleanly into view at top-left when pressing **`Tab`** (on macOS Safari, use `Option+Tab` unless full keyboard Tab navigation is enabled).
- [ ] **Mobile (`< 768px`)** loads the touch-first 2D interactive desk without horizontal overflow.
- [ ] **Detail routes** load directly on refresh: `/projects/civiceye`, `/projects/suraksha`, `/journal/example-architecture-notes-jhanverse`.
- [ ] **Resume view** renders the full text at `/resume`, and the original PDF downloads cleanly.
- [ ] **Contact form** validates empty/invalid inputs and shows the `mailto:` / copy fallback (or submits cleanly if an endpoint is configured).
- [ ] **Swap placeholders** when ready: avatar photo, verified certification statuses, and project tech stacks/repos.

---

## Troubleshooting

| Symptom | Cause & Solution |
| --- | --- |
| *"This preview frame blocked opening a new tab"* inside an embedded preview viewer | The host preview pane renders inside a sandboxed `<iframe>` without `allow-popups`. Use **Copy URL** or **Open here** inside the preview pane; on your deployed Vercel URL or local browser tab, **Open Live Site** opens a new tab normally. |
| Blank Streamlit Cloud preview inside the monitor modal | Some external hosts (especially Streamlit Cloud) send `X-Frame-Options` / `CSP frame-ancestors` blocking iframe embeds. Switch to the **Brief** tab or click **Open Live Site**. |
| `THREE.Clock` deprecation log in DevTools | Upstream warning from `@react-three/fiber@9.8.2` paired with `three@0.188.0`. Harmless; shadow maps already use `THREE.PCFShadowMap` via `shadows="percentage"`. |
| Stale HMR errors after running `npm run build` | Always stop `npm run dev` before building, or run `rm -rf .next && npm run build`. |
| Skip link doesn't focus on macOS Safari `Tab` | Safari requires `Option+Tab` for links unless *Safari → Settings → Advanced → Press Tab to highlight each item on a webpage* is enabled. |

---

## Architecture & Learning Guide

See **`docs/ARCHITECTURE.md`** for stage-by-stage explanations of how Next.js, React state/props/hooks, Three.js / React Three Fiber, textures, animations, accessibility, and responsive fallbacks fit together.
