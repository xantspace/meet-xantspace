# Scroll Transition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create an immersive scroll transition where the hero GLSL canvas zooms in and fades out as the user scrolls down, making it feel like flying through the hills into the About section which rises up with staggered element animations.

**Architecture:** A `useScrollProgress` hook tracks normalized scroll progress (0→1) over the hero section height. The hero wrapper applies CSS transforms (scale + opacity) driven by scroll progress via inline styles. The About section uses an `IntersectionObserver`-based `useReveal` hook to trigger staggered CSS animations on its child elements as they enter the viewport — heading, bio paragraphs, stats, skills, and portrait each animate in sequence with increasing delays.

**Tech Stack:** Next.js 16 App Router, React hooks, CSS transforms, IntersectionObserver, Tailwind CSS v4, TypeScript

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `src/hooks/use-scroll-progress.ts` | Create | Returns 0→1 scroll progress over hero section |
| `src/hooks/use-reveal.ts` | Create | IntersectionObserver hook for staggered reveal |
| `src/app/page.tsx` | Modify | Apply zoom+fade to hero canvas wrapper |
| `src/components/ui/about-section.tsx` | Modify | Add staggered reveal classes to each child element |
| `src/app/globals.css` | Modify | Add `@keyframes` for reveal animations |

---

### Task 1: Create `useScrollProgress` hook

**Files:**
- Create: `src/hooks/use-scroll-progress.ts`

- [ ] **Step 1: Create the hook**

Create `src/hooks/use-scroll-progress.ts`:

```ts
'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Returns a normalized scroll progress value (0 to 1) based on how far
 * the user has scrolled through the height of the referenced element.
 * 0 = top of element at top of viewport, 1 = element fully scrolled past.
 */
export function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const { top, height } = el.getBoundingClientRect();
      // progress goes from 0 (element top at viewport top) to 1 (element fully scrolled past)
      const p = Math.min(1, Math.max(0, -top / height));
      setProgress(p);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { ref, progress };
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd c:/dev/Portfolio && npx tsc --noEmit 2>&1
```
Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/use-scroll-progress.ts
git commit -m "feat: add useScrollProgress hook"
```

---

### Task 2: Create `useReveal` hook

**Files:**
- Create: `src/hooks/use-reveal.ts`

- [ ] **Step 1: Create the hook**

Create `src/hooks/use-reveal.ts`:

```ts
'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Returns a ref and a boolean `revealed`.
 * `revealed` becomes true once the element enters the viewport.
 * Used to trigger CSS animation classes on scroll-into-view.
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, revealed };
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd c:/dev/Portfolio && npx tsc --noEmit 2>&1
```
Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/use-reveal.ts
git commit -m "feat: add useReveal hook for scroll-triggered animations"
```

---

### Task 3: Add reveal keyframes to globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add keyframes**

Open `src/app/globals.css` and append the following at the end of the file:

```css
@keyframes reveal-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes reveal-right {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.reveal-up {
  opacity: 0;
}

.reveal-up.is-revealed {
  animation: reveal-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.reveal-right {
  opacity: 0;
}

.reveal-right.is-revealed {
  animation: reveal-right 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
```

- [ ] **Step 2: Verify dev server shows no CSS errors**

With `npm run dev` running, open http://localhost:3000 and check the browser console for CSS errors. Expected: none.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: add reveal-up and reveal-right keyframe animations"
```

---

### Task 4: Apply zoom+fade to hero in page.tsx

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Wire useScrollProgress to hero and apply transforms**

Open `src/app/page.tsx`. Add the `useScrollProgress` import and apply scroll-driven transforms to the hero canvas and text.

Replace the current page content with:

```tsx
'use client';

import { GLSLHills } from "@/components/ui/glsl-hills";
import { AboutSection } from "@/components/ui/about-section";
import { TerminalBox } from "@/components/ui/terminal-box";
import { useTypewriter } from "@/hooks/use-typewriter";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const PHRASES = [
  "Full Stack Developer",
  "Frontend Engineer",
  "UI/UX Enthusiast",
  "Problem Solver",
];

export default function Home() {
  const typed = useTypewriter(PHRASES);
  const { ref: heroRef, progress } = useScrollProgress();

  // Zoom: canvas scales from 1 → 1.18 as you scroll
  const canvasScale = 1 + progress * 0.18;
  // Fade: hero content fades out in first 50% of scroll
  const heroOpacity = Math.max(0, 1 - progress * 2);
  // About section slides up: starts 60px below, reaches 0 at progress=0.4
  const aboutOffset = Math.max(0, (1 - progress / 0.4) * 60);

  return (
    <div className="relative w-full">
      {/* Hero — scroll progress tracked over this element */}
      <div
        id="work"
        ref={heroRef}
        className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden"
      >
        {/* Terminal — top left */}
        <div
          className="absolute top-20 left-6 z-20 hidden md:block transition-opacity"
          style={{ opacity: heroOpacity }}
        >
          <TerminalBox />
        </div>

        {/* Canvas zoom wrapper */}
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${canvasScale})`,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          <GLSLHills />
        </div>

        {/* Hero text */}
        <div
          className="space-y-4 pointer-events-none z-10 text-center absolute"
          style={{ opacity: heroOpacity, willChange: 'opacity' }}
        >
          <p className="text-lg font-light tracking-widest text-white/70">
            Welcome to
          </p>
          <h1 className="font-black text-5xl sm:text-7xl md:text-8xl text-white leading-none tracking-tight">
            XantSpace
          </h1>
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="text-xl font-light text-white/80">I am a</span>
            <span className="text-xl font-semibold text-white">
              {typed}
              <span className="animate-pulse ml-0.5">|</span>
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 pt-4 pointer-events-auto">
            <a
              href="https://www.linkedin.com/in/pleasant-johnson-49a167396/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              <span>LinkedIn</span>
            </a>
            <span className="text-white/20">·</span>
            <a
              href="https://github.com/xantspace"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>

      {/* About — slides up as hero scrolls away */}
      <div style={{ transform: `translateY(${aboutOffset}px)`, willChange: 'transform' }}>
        <AboutSection />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify in browser**

Open http://localhost:3000. Scroll slowly from the hero:
- Hero text and terminal should fade out
- GLSL hills should zoom in (scale up)
- About section should rise up from below

- [ ] **Step 3: Verify TypeScript**

```bash
cd c:/dev/Portfolio && npx tsc --noEmit 2>&1
```
Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: hero zoom+fade scroll transition into about section"
```

---

### Task 5: Staggered reveal animations on About section

**Files:**
- Modify: `src/components/ui/about-section.tsx`

- [ ] **Step 1: Add reveal classes with staggered delays**

Open `src/components/ui/about-section.tsx`. Add `'use client'` at the top and wire `useReveal` to the section. Apply `reveal-up` / `reveal-right` classes with increasing `animation-delay` inline styles on each child group.

Replace the full file with:

```tsx
'use client';

import { useReveal } from '@/hooks/use-reveal';
import { ParallaxPortrait } from './parallax-portrait';

const stats = [
  { value: '5+', label: 'Live Products' },
  { value: '100s', label: 'Students Trained' },
  { value: '1', label: 'Marketplace Built' },
];

const skills = ['Django', 'React', 'PostgreSQL', 'Next.js', 'Python', 'TypeScript'];

export function AboutSection() {
  const { ref, revealed } = useReveal(0.1);
  const cls = revealed ? 'is-revealed' : '';

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative w-full"
      style={{
        background: 'linear-gradient(to bottom, #05071a 0%, #0d1130 30%, #1a1f4a 60%, #f8f8f0 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-32 md:py-40">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Text — left */}
          <div className="order-2 md:order-1 space-y-8">

            {/* Label + heading */}
            <div className={`reveal-up ${cls} space-y-2`} style={{ animationDelay: '0ms' }}>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">About me</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Pleasant Johnson
              </h2>
              <p className="text-sm text-white/50 font-medium">Aba, Nigeria</p>
            </div>

            {/* Bio paragraphs */}
            <div className={`reveal-up ${cls} space-y-4 text-white/75 text-base leading-relaxed`} style={{ animationDelay: '120ms' }} suppressHydrationWarning>
              <p suppressHydrationWarning>
                {"I'm a full-stack developer and tech educator who has shipped "}
                <span className="text-white font-semibold">{"5+ live products"}</span>
                {", trained hundreds of students through "}
                <span className="text-white font-semibold">{"XantAcademy"}</span>
                {", and built "}
                <span className="text-white font-semibold">{"Ariaria Marketplace"}</span>
                {" to digitize one of West Africa's largest trading hubs."}
              </p>
              <p suppressHydrationWarning>
                {"I work with "}
                <span className="text-white font-semibold">{"Django, React, and PostgreSQL"}</span>
                {", specializing in turning complex real-world problems into clean, scalable web platforms — from AI-powered ed-tech to multi-tenant e-commerce."}
              </p>
              <p>
                {"I also run a computer training center and lead bootcamps that have reached students across Nigerian universities — because I believe the best developers are the ones who teach what they know."}
              </p>
            </div>

            {/* Stats */}
            <div className={`reveal-up ${cls} flex gap-8 pt-2`} style={{ animationDelay: '240ms' }}>
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-black text-white">{value}</p>
                  <p className="text-xs text-white/50 font-medium mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className={`reveal-up ${cls} flex flex-wrap gap-2 pt-2`} style={{ animationDelay: '360ms' }}>
              {skills.map(skill => (
                <span
                  key={skill}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 text-white/70 bg-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Portrait — right */}
          <div className={`reveal-right ${cls} order-1 md:order-2 flex justify-center md:justify-end`} style={{ animationDelay: '180ms' }}>
            <ParallaxPortrait />
          </div>

        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify in browser**

Open http://localhost:3000, scroll to the About section. Each element should animate in sequence:
1. Heading (0ms delay)
2. Bio (120ms)
3. Portrait (180ms)
4. Stats (240ms)
5. Skills (360ms)

- [ ] **Step 3: Verify TypeScript**

```bash
cd c:/dev/Portfolio && npx tsc --noEmit 2>&1
```
Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/about-section.tsx
git commit -m "feat: staggered reveal animations on about section elements"
```
