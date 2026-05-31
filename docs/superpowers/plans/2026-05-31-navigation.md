# Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a fixed desktop header nav and fixed mobile bottom tab bar to the portfolio site via a single shared `Nav` component.

**Architecture:** A single `'use client'` Nav component renders two visually separate navs — one for desktop (top, `hidden md:flex`) and one for mobile (bottom, `flex md:hidden`). It is mounted once in `layout.tsx` so every page gets it automatically. Active state is derived from `usePathname()`.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, lucide-react, next/image

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `src/components/ui/nav.tsx` | Create | Desktop header + mobile bottom nav |
| `src/app/layout.tsx` | Modify | Mount `<Nav />`, add padding to body |
| `public/logo.png` | Add | X logo image asset |

---

### Task 1: Add the logo asset

**Files:**
- Add: `public/logo.png`

- [ ] **Step 1: Save the logo**

Save the X logo image the user provided to `public/logo.png`. This is the dark navy X mark used as the brand identity.

- [ ] **Step 2: Verify the file is accessible**

Start the dev server if not running:
```bash
npm run dev
```
Open `http://localhost:3000/logo.png` in the browser. You should see the X logo image render directly.

- [ ] **Step 3: Commit**

```bash
git add public/logo.png
git commit -m "feat: add X logo asset"
```

---

### Task 2: Create the Nav component

**Files:**
- Create: `src/components/ui/nav.tsx`

- [ ] **Step 1: Create the file with desktop header**

Create `src/components/ui/nav.tsx`:

```tsx
'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutGrid, User, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
];

const mobileTabs = [
  { label: 'Work', href: '#work', icon: LayoutGrid },
  { label: 'About', href: '#about', icon: User },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === '/' && href === '#work' || pathname === href;

  return (
    <>
      {/* Desktop header — hidden on mobile */}
      <header className="hidden md:flex fixed top-0 inset-x-0 z-50 bg-white border-b border-black/10 h-16 px-8 items-center justify-between">
        <a href="/" aria-label="Home">
          <Image src="/logo.png" alt="Logo" width={36} height={36} className="object-contain" />
        </a>
        <nav className="flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={cn(
                'text-sm font-medium hover:underline underline-offset-4 transition-colors',
                isActive(href) && 'font-bold underline underline-offset-4'
              )}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-black text-white text-xs font-semibold px-5 py-2 rounded hover:bg-black/80 transition-colors"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Mobile bottom nav — hidden on desktop */}
      <nav
        className="flex md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-black/10"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {mobileTabs.map(({ label, href, icon: Icon }) => {
          const active = pathname === '/' && href === '#work' || pathname === href;
          return (
            <a
              key={href}
              href={href}
              className={cn(
                'flex flex-1 flex-col items-center justify-center py-3 gap-1 transition-colors',
                active ? 'text-black' : 'text-black/40'
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-wide">{label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/nav.tsx
git commit -m "feat: add Nav component (desktop header + mobile bottom nav)"
```

---

### Task 3: Wire Nav into layout and fix padding

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Mount Nav and add padding**

Open `src/app/layout.tsx`. Replace the body content so it looks like this:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/ui/nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Interactive portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-16 pb-20 md:pb-0">
        <Nav />
        {children}
      </body>
    </html>
  );
}
```

Key changes:
- `pt-16` — clears the 64px fixed desktop header on all screen sizes
- `pb-20 md:pb-0` — clears the mobile bottom nav (80px) on mobile, resets on desktop
- `<Nav />` mounted above `{children}`

- [ ] **Step 2: Check in browser**

With dev server running (`npm run dev`), open `http://localhost:3000`.

Desktop (≥768px wide):
- White header fixed at top with X logo and Work · About · Contact button
- Page content not hidden behind header

Mobile (<768px):
- No header visible
- White bottom tab bar fixed at bottom with Work / About / Contact tabs
- Page content not hidden behind bottom nav

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: mount Nav in layout, add header/bottom-nav padding offsets"
```
