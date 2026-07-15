# Yadavalli Pavan Kalyan — 3D Developer Portfolio

A premium, dark-themed, 3D-interactive portfolio built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber / Drei**, **Framer Motion**, and **GSAP**. Every piece of content (name, education, skills, projects, certifications, contact details) is pulled from a single typed data file, sourced directly from the résumé.

Live demo: _add your deployed URL here after deploying_

---

## ✨ Features

- **Immersive 3D hero** — a distorted, glowing icosahedron core with orbiting node rings, built with React Three Fiber + Drei, reacting to pointer movement
- **Animated loading screen**, **scroll progress bar**, **custom cursor**, **mouse spotlight**, **2D particle field background**
- **Glassmorphism UI** with neon cyan/indigo accents, in both dark and light themes (persisted toggle)
- **Interactive skill visualization** with animated proficiency bars grouped by category
- **Live GitHub integration** — latest repositories and a contribution graph, pulled at request time via the GitHub REST API and `ghchart`
- **Contact form** wired to **EmailJS** with client-side validation (`react-hook-form` + `zod`)
- **Downloadable résumé** button linking straight to the PDF in `/public/resume`
- **Full SEO layer** — Open Graph + Twitter metadata, `sitemap.xml`, `robots.txt`, and `schema.org` `Person` structured data
- **Custom 404 page**, custom favicon/app icons, PWA manifest
- Fully responsive (mobile → tablet → desktop), keyboard-accessible, and respects `prefers-reduced-motion`

---

## 🧱 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, React Server Components) |
| UI Library | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-based theme tokens) |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Motion | Framer Motion, GSAP |
| Icons | lucide-react |
| Forms | react-hook-form + zod |
| Email | @emailjs/browser |
| Analytics | @vercel/analytics, @vercel/speed-insights |

---

## 📁 Project Architecture

```
portfolio/
├── src/
│   ├── app/                      # App Router: layout, page, metadata routes
│   │   ├── layout.tsx            # Root layout — fonts, metadata, global chrome (header/footer/effects)
│   │   ├── page.tsx              # Home page — composes all sections + JSON-LD
│   │   ├── not-found.tsx         # Custom animated 404
│   │   ├── sitemap.ts            # Generates /sitemap.xml
│   │   ├── robots.ts             # Generates /robots.txt
│   │   └── globals.css           # Design tokens, glass utilities, theme variables
│   │
│   ├── components/
│   │   ├── layout/                # Site-wide chrome: Header, Footer, ThemeToggle,
│   │   │                          # CustomCursor, MouseSpotlight, ScrollProgress,
│   │   │                          # LoadingScreen, ParticleBackground, MusicToggle
│   │   ├── sections/               # One component per homepage section:
│   │   │                          # Hero, About, Skills, Experience, Projects,
│   │   │                          # Certifications, Education, Contact,
│   │   │                          # LatestRepos, GitHubContributionGraph
│   │   ├── three/                  # R3F scene graph: HeroScene, CoreObject, OrbitRing
│   │   └── ui/                     # Reusable primitives: GlassCard, MagneticButton,
│   │                              # SectionHeading, Badge
│   │
│   ├── data/resume.ts             # ⭐ Single source of truth for all résumé content
│   ├── lib/                       # utils.ts (cn/clamp/lerp), github.ts (API client)
│   ├── hooks/                     # useMousePosition, useScrollProgress
│   └── types/                     # Shared TypeScript types
│
├── public/
│   ├── resume/                    # Downloadable résumé PDF
│   ├── images/                    # Profile photo, Open Graph image
│   ├── icon.svg, favicon.ico, apple-touch-icon.png, site.webmanifest
│
├── .env.example                   # All required environment variables, documented
├── next.config.ts
├── vercel.json                    # Security headers + long-term asset caching
└── tsconfig.json
```

**Why this structure?**
- **`data/resume.ts` is the single source of truth.** Every section component imports typed data from here — nothing is hardcoded inline, so updating your résumé means editing one file.
- **`components/three/` is isolated** from the rest of the UI and lazy-loaded client-side only (`next/dynamic`, `ssr: false`), so the 3D scene never blocks server rendering or adds to the initial HTML payload.
- **Section components are self-contained** — each owns its own data mapping, animations, and layout, making them easy to reorder, remove, or reuse.
- **`lib/github.ts` fails soft** — if no GitHub username is configured or the API is rate-limited, the UI degrades gracefully instead of crashing.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy the environment template and fill in your values
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Before you deploy

The résumé's PDF text referenced "LinkedIn" and "GitHub" as link labels without exposing the underlying URLs, so these are wired to environment variables rather than guessed at. Fill in `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-username
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/your-username
NEXT_PUBLIC_GITHUB_USERNAME=your-username
```

The GitHub username also powers the live "Latest Repositories" list and contribution graph in the Projects section — without it, those widgets simply don't render (no broken UI, no placeholder data).

### Contact form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Add an **Email Service** and an **Email Template**
3. Copy the Service ID, Template ID, and Public Key into `.env.local`:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
```

Until these are set, the form still validates client-side but will show a friendly error instead of silently failing.

---

## 🏗️ Building & Deploying

```bash
npm run build   # production build (static-optimized where possible)
npm run start   # serve the production build locally
npm run lint     # ESLint
```

### Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add the environment variables from `.env.example` in the Vercel project settings.
4. Deploy — `vercel.json` already ships security headers and long-term caching for static assets.

> **Note:** `next/font/google` downloads font files at build time, so the build environment needs outbound internet access (true by default on Vercel and any standard local machine).

---

## 🧑‍💻 Recruiter-Experience Optimizations

- **Résumé is one click away** in the header, hero, and footer — no hunting for it.
- **Contact options are always visible** — email, phone, and a working contact form, never buried.
- **GitHub/LinkedIn open in new tabs** so recruiters don't lose their place.
- **Fast first paint**: the 3D scene is client-only and code-split; text content is server-rendered and readable immediately, before the WebGL canvas mounts.
- **Reduced-motion support** throughout — animations gracefully disable for users who request it, and the particle field renders a single static frame instead of animating.
- **Semantic HTML + skip-to-content link + visible focus states** for keyboard and screen-reader accessibility.

---

## 📄 License

This project's code is free to use as a personal portfolio template. The résumé content, photo, and PDF belong to Yadavalli Pavan Kalyan.
