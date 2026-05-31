# Navigation Design Spec
**Date:** 2026-05-31  
**Status:** Approved

## Overview

Add a responsive navigation to the portfolio site. Desktop gets a fixed top header; mobile gets a fixed bottom tab bar. Both are rendered via a single shared `Nav` component mounted in `layout.tsx`.

## Visual Style

**Bold Light** — white solid backgrounds, high-contrast black typography, black CTA button for Contact.

## Components

### `src/components/ui/nav.tsx`

Single component that renders both navs. Tailwind responsive classes handle which one is visible.

**Desktop header** (`hidden md:flex`, fixed top):
- Full-width white bar, 1px bottom border (`border-b border-black/10`)
- Left: `<Image>` of `/logo.png` (the X logo), `width=36 height=36`
- Right: Work link · About link · Contact button
  - Work, About: plain text links, `font-medium text-sm`, underline on hover
  - Contact: solid black pill button (`bg-black text-white text-xs px-5 py-2 rounded`)
- Active link: `font-bold` + `underline underline-offset-4`

**Mobile bottom nav** (`flex md:hidden`, fixed bottom):
- Full-width white bar, 1px top border (`border-t border-black/10`)
- Safe area padding bottom for notched phones (`pb-safe` or `padding-bottom: env(safe-area-inset-bottom)`)
- 3 equally-spaced tabs: Work · About · Contact
- Each tab: lucide-react icon above a label (`text-[10px] font-semibold uppercase tracking-wide`)
  - Work → `LayoutGrid` icon
  - About → `User` icon  
  - Contact → `Mail` icon
- Active tab: icon and label in `text-black`, inactive in `text-black/40`

## Icons

Use `lucide-react` (already installed). Import only the three icons needed.

## Logo

Save the X logo image to `public/logo.png`. Reference via Next.js `<Image src="/logo.png" />`.

## Integration

- Mount `<Nav />` in `src/app/layout.tsx`, inside `<body>`, above `{children}`
- Add `pt-16 md:pt-16` to the page wrapper so content isn't hidden behind the fixed header
- Add `pb-20 md:pb-0` so content isn't hidden behind the mobile bottom nav

## Active State

For now, links are plain `<a href="#section">` anchor tags — no Next.js router pages yet. Active state is determined by `usePathname()` from `next/navigation`; default active is `/` (home = Work).

## Files Affected

| File | Change |
|------|--------|
| `src/components/ui/nav.tsx` | Create — the Nav component |
| `src/app/layout.tsx` | Mount `<Nav />`, add padding classes |
| `public/logo.png` | Add — X logo image |
