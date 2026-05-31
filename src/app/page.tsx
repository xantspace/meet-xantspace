'use client';

import { GLSLHills } from "@/components/ui/glsl-hills";
import { AboutSection } from "@/components/ui/about-section";
import { TerminalBox } from "@/components/ui/terminal-box";
import { useTypewriter } from "@/hooks/use-typewriter";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const PHRASES = [
  "Full Stack Developer",
  "Frontend Engineer",
  "UI/UX Enthusiast",
  "Problem Solver",
];

export default function Home() {
  const typed = useTypewriter(PHRASES);
  const { ref: heroRef, progress } = useScrollProgress();

  // Zoom: canvas scales from 1 → 1.18 as you scroll
  const canvasScale = 1 + progress * 0.18;
  // Fade: hero content fades out in first 50% of scroll
  const heroOpacity = Math.max(0, 1 - progress * 2);
  // About section slides up: starts 60px below, reaches 0 at progress=0.4
  const aboutOffset = Math.max(0, (1 - progress / 0.4) * 60);

  return (
    <div className="relative w-full">
      {/* Hero — scroll progress tracked over this element */}
      <div
        id="work"
        ref={heroRef}
        className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden"
      >
        {/* Terminal — top left */}
        <div
          className="absolute top-20 left-6 z-20 hidden md:block transition-opacity"
          style={{ opacity: heroOpacity }}
        >
          <TerminalBox />
        </div>

        {/* Canvas zoom wrapper */}
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${canvasScale})`,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          <GLSLHills />
        </div>

        {/* Hero text */}
        <div
          className="space-y-4 pointer-events-none z-10 text-center absolute"
          style={{ opacity: heroOpacity, willChange: 'opacity' }}
        >
          <p className="text-lg font-light tracking-widest text-white/70">
            Welcome to
          </p>
          <h1 className="font-black text-5xl sm:text-7xl md:text-8xl text-white leading-none tracking-tight">
            XantSpace
          </h1>
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="text-xl font-light text-white/80">I am a</span>
            <span className="text-xl font-semibold text-white">
              {typed}
              <span className="animate-pulse ml-0.5">|</span>
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 pt-4 pointer-events-auto">
            <a
              href="https://www.linkedin.com/in/pleasant-johnson-49a167396/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              <span>LinkedIn</span>
            </a>
            <span className="text-white/20">·</span>
            <a
              href="https://github.com/xantspace"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>

      {/* About — slides up as hero scrolls away */}
      <div style={{ transform: `translateY(${aboutOffset}px)`, willChange: 'transform' }}>
        <AboutSection />
      </div>
    </div>
  );
}
