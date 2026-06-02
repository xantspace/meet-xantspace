'use client';

import { useEffect, useRef, useState } from 'react';
import { ParallaxPortrait } from './parallax-portrait';

const stats = [
  { value: '5+', label: 'Live Products' },
  { value: '100s', label: 'Students Trained' },
  { value: '1', label: 'Marketplace Built' },
];

const skills = ['Django', 'React', 'PostgreSQL', 'Next.js', 'Python', 'TypeScript'];

const BIO_ITEMS = [
  <>
    {"I'm a full-stack developer and tech educator who has shipped "}
    <span className="text-white font-semibold">{"5+ live products"}</span>
    {", trained hundreds of students through "}
    <span className="text-white font-semibold">{"XantAcademy"}</span>
    {", and built "}
    <span className="text-white font-semibold">{"Ariaria Marketplace"}</span>
    {" to digitize one of West Africa's largest trading hubs."}
  </>,
  <>
    {"I work with "}
    <span className="text-white font-semibold">{"Django, React, and PostgreSQL"}</span>
    {", specializing in turning complex real-world problems into clean, scalable web platforms — from AI-powered ed-tech to multi-tenant e-commerce."}
  </>,
  <>
    {"I also run a computer training center and lead bootcamps that have reached students across Nigerian universities — because I believe the best developers are the ones who teach what they know."}
  </>,
];

// scrollStart: scrollY value when bio becomes visible
// eachStep: px of scroll per paragraph
interface AboutSectionProps {
  scrollStart: number;
  eachStep: number;
}

export function AboutSection({ scrollStart, eachStep }: AboutSectionProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const localScroll = Math.max(0, scrollY - scrollStart);
  const rawIndex = localScroll / eachStep;
  const activeIndex = Math.min(BIO_ITEMS.length - 1, Math.floor(rawIndex));
  const progress = rawIndex - Math.floor(rawIndex);

  const getStyle = (i: number) => {
    if (i !== activeIndex) {
      return { opacity: 0, transform: 'translateY(40px)', pointerEvents: 'none' as const };
    }
    let y = 0;
    let opacity = 1;

    if (progress < 0.2) {
      // slide in from below
      const t = progress / 0.2;
      y = (1 - t) * 40;
      opacity = t;
    } else if (progress > 0.8 && activeIndex < BIO_ITEMS.length - 1) {
      // slide out upward
      const t = (progress - 0.8) / 0.2;
      y = -t * 40;
      opacity = 1 - t;
    }

    return {
      opacity,
      transform: `translateY(${y}px)`,
      pointerEvents: 'auto' as const,
    };
  };

  return (
    <section id="about" className="relative w-full h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Text — left */}
          <div className="order-2 md:order-1 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">About me</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Pleasant Johnson
              </h2>
              <p className="text-sm text-white/50 font-medium">Aba, Nigeria</p>
            </div>

            {/* Scroll-driven paragraph reveal */}
            <div className="relative h-28 overflow-hidden">
              {BIO_ITEMS.map((item, i) => (
                <p
                  key={i}
                  className="absolute inset-0 text-white/75 text-sm leading-relaxed"
                  style={{
                    ...getStyle(i),
                    willChange: 'transform, opacity',
                    transition: 'none',
                  }}
                >
                  {item}
                </p>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="flex gap-2">
              {BIO_ITEMS.map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                  style={{ background: i === activeIndex ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)' }}
                />
              ))}
            </div>

            <div className="flex gap-6">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-black text-white">{value}</p>
                  <p className="text-xs text-white/50 font-medium mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {skills.map(skill => (
                <span
                  key={skill}
                  className="text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20 text-white/70 bg-white/5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Portrait — right */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <ParallaxPortrait />
          </div>

        </div>
      </div>
    </section>
  );
}
