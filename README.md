# Sujeetha S. — 3D Portfolio

Premium 3D personal portfolio for **Sujeetha S.** — Integrated M.Tech Data Science @ VIT Vellore.
Positioning: **Data Science × AI × Software Engineering**.

> “I build intelligent systems that turn real-world problems into practical, data-driven solutions.”

## Stack

- **React 18 + Vite 5**
- **Three.js + React Three Fiber + Drei** (3D particle field, neural-network structure, floating geometry, scroll-driven camera)
- **Tailwind CSS 3** (near-black theme, electric-blue accents, glassmorphism)
- **Framer Motion** (page-load intro, text reveals, scroll-triggered transitions)

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Configuration — one central file

Everything personal lives in **`src/config/site.config.js`**:

| Key | Purpose |
| --- | --- |
| `SITE.email` | contact email (TODO placeholder) |
| `SOCIALS.github` / `githubUsername` | GitHub profile + username used by the live repo section |
| `SOCIALS.linkedin` | LinkedIn URL (TODO placeholder) |
| `SITE.resumePath` | resume PDF path (`public/resume.pdf`) |

Project links: each project in **`src/data/projects.js`** has `github` and `demo`
fields — leave them `''` until real URLs exist; the buttons render only when a
link is present (no fake links).

## Resume

The one-page resume (`public/resume.pdf`) is **generated from code** — premium
typography, deep-navy accents, ATS-readable vector text, no images:

1. Edit the `CONFIG` block at the top of **`scripts/generate-resume.mjs`**
   (email, phone, LinkedIn, certifications — the Certifications section stays
   hidden while its list is empty).
2. Run `node scripts/generate-resume.mjs` → regenerates `public/resume.pdf`
   and reports whether content still fits on one page.

Alternatively, drop in any externally designed PDF under the same path.

## Replacing placeholders

1. **OG image** — replace `public/og-image.png` (1200×630 recommended).
2. **Email / LinkedIn** — edit `src/config/site.config.js`.
3. Regenerate placeholder assets anytime with `node scripts/generate-placeholders.mjs`.

## Architecture

```
src/
├── config/site.config.js        ← ALL urls & identity (single source of truth)
├── data/                        ← projects, journey, achievements, stack…
├── hooks/                       ← device tier, reduced motion, active section, lazy mount
├── scripts/                     ← resume + placeholder asset generators
├── components/
│   ├── ui/                      ← Button, Tag, Reveal, TiltCard, Icons, CursorGlow…
│   ├── three/                   ← SceneRoot (global canvas), ParticleField,
│   │                              NeuralNetwork, FloatingGeometry, CameraRig,
│   │                              TechConstellationCanvas (lazy chunk)
│   ├── layout/                  ← Navbar, MobileMenu, Footer, Preloader
│   └── sections/                ← Hero … Contact (12 sections)
```

## Performance & accessibility

- Device-tier scaling: particle counts, DPR and antialiasing adapt to hardware;
  mobile gets a simplified scene automatically.
- The tech-constellation WebGL context mounts **only while its section is near
  the viewport**, and drei is code-split into a separate chunk.
- `prefers-reduced-motion`: global hard-stops (CSS), static 3D frames
  (`frameloop="demand"`), disabled tilt/cursor effects, MotionConfig-aware animations.
- Semantic HTML, skip link, keyboard-focus styles, aria labels, alt-equivalent
  text for the 3D constellation, readable contrast throughout.

## Deployment

The Vite base is relative (`base: './'`), so `dist/` deploys to **GitHub Pages**,
Netlify, Vercel or any static host without path fixes:

```bash
npm run build
# publish dist/