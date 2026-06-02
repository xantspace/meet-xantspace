'use client';

import { cn } from '@/lib/utils';
import { useParallax } from '@/hooks/use-parallax';

export function ParallaxPortrait() {
  const { ref, offset } = useParallax(0.12);

  return (
    <div ref={ref} className="relative" style={{ transform: `translateY(${offset}px)`, willChange: 'transform' }}>
      {/* Glow behind image */}
      <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-3xl scale-110" />
      {/* Placeholder portrait */}
      <div
        className={cn(
          'relative w-64 h-80 md:w-80 md:h-96 rounded-2xl',
          'bg-gradient-to-br from-indigo-900 to-blue-950',
          'border border-white/10',
          'flex items-center justify-center',
          'overflow-hidden'
        )}
      >
        {/* Decorative grid lines */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative text-center space-y-2">
          <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto">
            <span className="text-2xl font-black text-white">PJ</span>
          </div>
          <p className="text-white/30 text-xs font-medium">Photo coming soon</p>
        </div>
      </div>
    </div>
  );
}
