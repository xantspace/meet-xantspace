'use client';

import { useEffect, useState } from 'react';
import { GLSLHills } from "@/components/ui/glsl-hills";
import { AboutSection } from "@/components/ui/about-section";
import { TerminalBox } from "@/components/ui/terminal-box";
import { useTypewriter } from "@/hooks/use-typewriter";
import { Compass } from "@/components/ui/compass";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { DevStory } from "@/components/ui/dev-story";
import { ProjectsSection } from "@/components/ui/projects-section";
import { SecureMessageGateway } from "@/components/ui/secure-message-gateway";

const PHRASES = [
  "Full Stack Developer",
  "Frontend Engineer",
  "UI/UX Enthusiast",
  "Problem Solver",
];

export default function Home() {
  const typed = useTypewriter(PHRASES);
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    setMounted(true);
    setVh(document.documentElement.clientHeight);
    const onScroll = () => setScrollY(window.scrollY);
    const onResize = () => setVh(document.documentElement.clientHeight);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // ── Phase 0→1vh: hero zooms out, about zooms in ──
  const p = Math.min(1, scrollY / vh);
  const textScale = 1 + p * 1.2;
  const textOpacity = Math.max(0, 1 - p * 1.8);
  const aboutProgress = Math.min(1, Math.max(0, (p - 0.4) / 0.4));
  const aboutOpacity = aboutProgress;
  const aboutScale = 0.7 + aboutProgress * 0.3;

  // Bio paragraph story
  const storyStart = Math.round(vh * 0.8);
  const eachStep = Math.round(vh * 0.6);

  // ── Phase 3vh: about out, projects in. Phase 5vh: projects out, contact in ──
  const showProjects = scrollY >= vh * 3 && scrollY < vh * 5;
  const showContact = scrollY >= vh * 5;
  const aboutFinalOpacity = showProjects || showContact ? 0 : aboutOpacity;
  const projectsOpacity = showProjects ? 1 : 0;
  const contactOpacity = showContact ? 1 : 0;

  return (
    // 700vh: hero(1) + about(2) + projects(2) + contact(2)
    <div style={{ height: '700vh' }}>

      {mounted && (
        <div className="fixed top-0 left-0 w-full h-screen overflow-hidden" style={{ zIndex: 0 }}>

        {/* GLSL hills — always visible */}
        <div className="absolute inset-0">
          <GLSLHills />
        </div>

        <ShootingStars />

        {/* Hero content */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center z-10"
          style={{
            transform: `scale(${textScale})`,
            transformOrigin: 'center center',
            opacity: textOpacity,
            willChange: 'transform, opacity',
            pointerEvents: textOpacity > 0.05 ? 'auto' : 'none',
          }}
        >
          <div className="absolute top-16 left-4 md:top-36 md:left-6">
            <TerminalBox />
          </div>
          <div className="absolute bottom-6 right-8 hidden md:block">
            <Compass />
          </div>

          <div className="space-y-4 text-center">
            <p className="text-lg font-light tracking-widest text-white/70">Welcome to</p>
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
            <div className="flex items-center justify-center gap-4 pt-4">
              <a href="https://www.linkedin.com/in/pleasant-johnson-49a167396/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                <span>LinkedIn</span>
              </a>
              <span className="text-white/20">·</span>
              <a href="https://github.com/xantspace" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dev story — center bottom, higher on mobile to clear bottom nav */}
        <div
          className="absolute bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-15 pointer-events-none"
          style={{ opacity: textOpacity }}
        >
          <DevStory />
        </div>

        {/* About — fades + zooms in, then fades out as projects arrive */}
        <div
          className="absolute inset-0 overflow-y-auto z-20"
          style={{
            opacity: aboutFinalOpacity,
            transform: `scale(${aboutScale})`,
            transformOrigin: 'center center',
            willChange: 'transform, opacity',
            pointerEvents: aboutFinalOpacity > 0.5 ? 'auto' : 'none',
          }}
        >
          <AboutSection scrollStart={storyStart} eachStep={eachStep} />
        </div>

        {/* Projects — clean fade in, no movement */}
        <div
          className="absolute inset-0 overflow-y-auto z-30"
          style={{
            opacity: projectsOpacity,
            pointerEvents: projectsOpacity > 0.5 ? 'auto' : 'none',
          }}
        >
          <ProjectsSection />
        </div>

        {/* Contact — snaps in at 5vh */}
        <div
          className="absolute inset-0 overflow-y-auto z-40 flex items-center justify-center"
          style={{
            opacity: contactOpacity,
            pointerEvents: contactOpacity > 0.5 ? 'auto' : 'none',
          }}
        >
          <SecureMessageGateway />
        </div>

        </div>
      )}
    </div>
  );
}
