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
