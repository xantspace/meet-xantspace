import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Calendar } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  date: string;
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Ariaria Marketplace',
    description: 'A multi-tenant e-commerce platform digitizing one of West Africa\'s largest trading hubs in Aba, Nigeria. Supports vendor onboarding, product listings, and order management at scale.',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&h=600&fit=crop',
    tags: ['Django', 'React', 'PostgreSQL', 'REST API'],
    demoUrl: 'https://ariaria.ng',
    date: '2024',
  },
  {
    id: '2',
    title: 'XantAcademy LMS',
    description: 'An AI-powered learning management system built for bootcamps and university students across Nigeria. Features course management, progress tracking, and live session support.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
    tags: ['Next.js', 'Django', 'PostgreSQL', 'AI'],
    date: '2024',
  },
  {
    id: '3',
    title: 'XantSpace Portfolio',
    description: 'This very portfolio — an immersive GLSL-powered interactive experience with scroll-driven animations, a night sky background, and a cinematic hero-to-bio transition.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop',
    tags: ['Next.js', 'Three.js', 'GLSL', 'TypeScript'],
    githubUrl: 'https://github.com/xantspace',
    date: '2025',
  },
  {
    id: '4',
    title: 'Computer Training Center',
    description: 'A management system for his physical computer training center in Aba — handles student registration, session scheduling, fee tracking, and certificate generation.',
    image: 'https://images.unsplash.com/photo-1580894742597-87bc8789db3d?w=800&h=600&fit=crop',
    tags: ['Django', 'Python', 'SQLite', 'Bootstrap'],
    date: '2023',
  },
  {
    id: '5',
    title: 'Inventory & POS System',
    description: 'A point-of-sale and inventory management platform built for small businesses in Aba, with offline support, receipt printing, and daily sales analytics.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    tags: ['React', 'Django', 'PostgreSQL', 'PWA'],
    date: '2023',
  },
  {
    id: '6',
    title: 'Student Bootcamp Platform',
    description: 'A collaborative bootcamp platform used across Nigerian universities — with live coding challenges, mentor sessions, leaderboards, and student portfolios.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
    tags: ['Next.js', 'Django', 'WebSocket', 'Redis'],
    date: '2024',
  },
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full py-20 px-4 md:px-6"
      style={{
        background: '#05071a',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }}
    >
      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #05071a, transparent)' }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">Selected Work</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Projects</h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Real products, shipped to real users — from West Africa's largest market to university bootcamps.
          </p>
        </div>

        {/* Mobile: full-width horizontal cards */}
        <div className="flex flex-col gap-4 md:hidden">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="flex gap-3 rounded-xl border border-white/10 bg-white/5 overflow-hidden"
            >
              {/* Image — left, fixed width */}
              <div className="relative w-28 shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
              </div>

              {/* Content — right */}
              <div className="flex flex-col justify-between py-3 pr-3 flex-1 min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <h3 className="text-sm font-semibold text-white leading-tight">{project.title}</h3>
                    <div className="flex items-center gap-0.5 text-[9px] text-white/30 shrink-0">
                      <Calendar className="w-2.5 h-2.5" />
                      <span>{project.date}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/50 leading-relaxed line-clamp-2 mb-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] px-1.5 py-0.5 rounded border border-white/15 text-white/40 bg-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] font-semibold bg-white text-black px-2.5 py-1 rounded"
                    >
                      <ExternalLink className="w-2.5 h-2.5" />
                      Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[10px] font-semibold border border-white/20 text-white/60 px-2.5 py-1 rounded"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: 3-col grid cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col rounded-xl border border-white/10 bg-white/5 overflow-hidden hover:border-white/20 transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="flex flex-col flex-1 p-5 gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-white leading-tight">{project.title}</h3>
                  <div className="flex items-center gap-1 text-[10px] text-white/30 shrink-0">
                    <Calendar className="w-3 h-3" />
                    <span>{project.date}</span>
                  </div>
                </div>

                <p className="text-xs text-white/50 leading-relaxed line-clamp-3 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-[10px] border-white/15 text-white/50 bg-white/5">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2 border-t border-white/10">
                  {project.demoUrl && (
                    <Button variant="default" size="sm" className="flex-1 bg-white text-black hover:bg-white/90 text-xs h-7" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3" /> Demo
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button variant="outline" size="sm" className="flex-1 border-white/20 text-white/70 hover:bg-white/10 hover:text-white text-xs h-7" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
