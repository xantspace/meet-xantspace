'use client';

import { useEffect, useState } from 'react';

interface ScrollStoryProps {
  items: React.ReactNode[];
  scrollRef: React.RefObject<HTMLDivElement | null>;
  totalScrollPx: number; // total scroll distance allocated for this story
}

export function ScrollStory({ items, scrollRef, totalScrollPx }: ScrollStoryProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Offset from when the story starts (top of scrollRef element)
  const startY = scrollRef.current?.offsetTop ?? 0;
  const localScroll = Math.max(0, scrollY - startY);

  const stepSize = totalScrollPx / items.length;
  const rawIndex = localScroll / stepSize;
  const activeIndex = Math.min(items.length - 1, Math.floor(rawIndex));
  const progress = rawIndex - activeIndex; // 0→1 within current step

  // Each item: slides in from right (progress 0→0.3), holds (0.3→0.7), slides out left (0.7→1)
  const getTransform = (index: number) => {
    if (index !== activeIndex) return 'translateX(100%)';
    if (progress < 0.25) {
      // sliding in from right
      const t = progress / 0.25;
      const x = (1 - t) * 80;
      return `translateX(${x}px)`;
    }
    if (progress > 0.75) {
      // sliding out to left
      const t = (progress - 0.75) / 0.25;
      const x = -t * 80;
      return `translateX(${x}px)`;
    }
    return 'translateX(0)';
  };

  const getOpacity = (index: number) => {
    if (index !== activeIndex) return 0;
    if (progress < 0.25) return progress / 0.25;
    if (progress > 0.75) return 1 - (progress - 0.75) / 0.25;
    return 1;
  };

  return (
    <div className="relative h-32 overflow-hidden">
      {items.map((item, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            transform: getTransform(i),
            opacity: getOpacity(i),
            willChange: 'transform, opacity',
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
