'use client';

import { LayoutGrid, User, Mail, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

// Scroll targets match the phase boundaries in page.tsx (based on vh units)
// Home: 0, Work/About: 1vh, Projects: 3vh
const getScrollTarget = (href: string): number => {
  const vh = typeof window !== 'undefined' ? document.documentElement.clientHeight : 800;
  switch (href) {
    case '#home':    return 0;
    case '#work':    return Math.round(vh * 0.8);
    case '#about':   return Math.round(vh * 1.2);
    case '#projects':return Math.round(vh * 3.2);
    case '#contact': return Math.round(vh * 5.1);
    default:         return 0;
  }
};

const scrollTo = (href: string) => {
  const target = getScrollTarget(href);
  // Use instant for large jumps to avoid smooth scroll getting cancelled
  const currentY = window.scrollY;
  const distance = Math.abs(target - currentY);
  window.scrollTo({ top: target, behavior: distance > window.innerHeight * 2 ? 'instant' : 'smooth' });
};

const links = [
  { label: 'Home',     href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About',    href: '#about' },
];

const mobileTabs = [
  { label: 'Home',     href: '#home',     icon: Home },
  { label: 'Projects', href: '#projects', icon: LayoutGrid },
  { label: 'About',    href: '#about',    icon: User },
  { label: 'Contact',  href: '#contact',  icon: Mail },
];

export function Nav() {
  return (
    <>
      {/* Desktop header */}
      <header className="hidden md:flex fixed top-0 inset-x-0 z-50 bg-white border-b border-black/10 h-16 px-8 items-center justify-between">
        {/* Logo — left */}
        <button
          onClick={() => scrollTo('#home')}
          className="font-black text-lg tracking-tight text-black shrink-0 cursor-pointer"
        >
          XantSpace
        </button>

        {/* Links — center */}
        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
          {links.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className={cn(
                'text-sm font-medium text-black hover:underline underline-offset-4 transition-colors cursor-pointer'
              )}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Contact CTA — right */}
        <button
          onClick={() => scrollTo('#contact')}
          className="bg-black text-white text-xs font-semibold px-5 py-2 rounded hover:bg-black/80 transition-colors shrink-0 cursor-pointer"
        >
          Contact
        </button>
      </header>

      {/* Mobile bottom nav */}
      <nav
        className="flex md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-black/10"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {mobileTabs.map(({ label, href, icon: Icon }) => (
          <button
            key={href}
            onClick={() => scrollTo(href)}
            className="flex flex-1 flex-col items-center justify-center py-3 gap-1 transition-colors text-black/40 hover:text-black cursor-pointer"
          >
            <Icon size={20} strokeWidth={1.5} />
            <span className="text-[10px] font-semibold uppercase tracking-wide">{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
