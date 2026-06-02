# XantSpace — Portfolio of Pleasant Johnson

> Full Stack Developer & Tech Educator from Aba, Nigeria.

Live at **[meet-xantspace.vercel.app](https://meet-xantspace.vercel.app)**

---

## What This Is

An immersive, scroll-driven portfolio built with Next.js 16, Three.js GLSL shaders, and custom scroll animation primitives — no animation library, no scroll hijacking framework. Everything is handcrafted.

The experience unfolds in scenes:

- **`0`** — Hero: night sky, animated GLSL hills, shooting stars, compass, terminal
- **`↓ 1vh`** — Hero text zooms toward camera and dissolves
- **`↓ 1–3vh`** — About: bio paragraphs reveal one at a time via scroll
- **`↓ 3vh`** — Projects: 6 live products snap into view
- **`↓ 5vh`** — Contact: secure message gateway

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| 3D / Shaders | Three.js + GLSL (custom Perlin noise hills) |
| Animation | Scroll-driven via `window.scrollY` + CSS transforms |
| UI Components | shadcn/ui (card, badge, button) |
| Icons | lucide-react |
| Fonts | Geist Sans + Geist Mono |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main scroll-driven experience
│   ├── layout.tsx            # Root layout + SEO metadata
│   ├── globals.css           # Tailwind + custom keyframes
│   ├── opengraph-image.tsx   # Auto-generated OG image
│   ├── sitemap.ts            # sitemap.xml
│   └── robots.ts             # robots.txt
├── components/ui/
│   ├── glsl-hills.tsx        # Three.js WebGL animated hills
│   ├── shooting-stars.tsx    # Canvas-based shooting stars
│   ├── compass.tsx           # SVG navigator compass with live coordinates
│   ├── terminal-box.tsx      # Animated terminal with typewriter effect
│   ├── dev-story.tsx         # Cycling story paragraphs
│   ├── about-section.tsx     # Bio with scroll-driven paragraph reveal
│   ├── parallax-portrait.tsx # Portrait with parallax scroll offset
│   ├── projects-section.tsx  # 6 project cards (responsive)
│   ├── secure-message-gateway.tsx # Contact form
│   ├── nav.tsx               # Desktop header + mobile bottom nav
│   └── ...shadcn components
└── hooks/
    ├── use-typewriter.ts     # Typewriter cycling animation
    ├── use-scroll-progress.ts # Normalized scroll progress
    ├── use-reveal.ts         # IntersectionObserver reveal
    └── use-parallax.ts       # Scroll parallax offset
```

---

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Building for Production

```bash
npm run build
npm start
```

---

## Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) and it deploys automatically on every push.

---

## Featured Projects

- **Ariaria Marketplace** — digitizing one of West Africa's largest trading hubs
- **XantAcademy LMS** — AI-powered bootcamp platform for Nigerian universities
- **Computer Training Center** — student & session management system
- **Inventory & POS System** — offline-capable point-of-sale for small businesses
- **Student Bootcamp Platform** — live coding challenges + mentor sessions

---

## Contact

- **GitHub** — [github.com/xantspace](https://github.com/xantspace)
- **LinkedIn** — [linkedin.com/in/pleasant-johnson-49a167396](https://www.linkedin.com/in/pleasant-johnson-49a167396/)
- **Email** — via the contact form at [meet-xantspace.vercel.app](https://meet-xantspace.vercel.app)
