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
      const p = Math.min(1, Math.max(0, -top / height));
      setProgress(p);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { ref, progress };
}
