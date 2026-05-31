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
