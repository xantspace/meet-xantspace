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
