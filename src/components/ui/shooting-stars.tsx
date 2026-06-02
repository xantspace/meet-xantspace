'use client';

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
  active: boolean;
  progress: number;
  angle: number;
}

export function ShootingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const POOL_SIZE = 6;
    const stars: Star[] = Array.from({ length: POOL_SIZE }, () => ({
      x: 0, y: 0, len: 0, speed: 0, opacity: 0, active: false, progress: 0, angle: 0,
    }));

    const spawn = (star: Star) => {
      star.x = Math.random() * canvas.width * 0.8;
      star.y = Math.random() * canvas.height * 0.4;
      star.len = 80 + Math.random() * 120;
      star.speed = 0.008 + Math.random() * 0.006;
      star.opacity = 0;
      star.active = true;
      star.progress = 0;
      star.angle = 30 + Math.random() * 20; // degrees, mostly downward-right
    };

    // Stagger initial spawns
    stars.forEach((s, i) => {
      setTimeout(() => spawn(s), i * 1800 + Math.random() * 2000);
    });

    // Periodically respawn
    const spawnInterval = setInterval(() => {
      const idle = stars.find(s => !s.active);
      if (idle) spawn(idle);
    }, 1200 + Math.random() * 800);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const star of stars) {
        if (!star.active) continue;

        star.progress += star.speed;

        // fade in 0→0.2, hold 0.2→0.8, fade out 0.8→1
        if (star.progress < 0.2) star.opacity = star.progress / 0.2;
        else if (star.progress > 0.8) star.opacity = 1 - (star.progress - 0.8) / 0.2;
        else star.opacity = 1;

        if (star.progress >= 1) { star.active = false; continue; }

        const rad = (star.angle * Math.PI) / 180;
        const tailX = star.x + star.progress * star.len * Math.cos(rad);
        const tailY = star.y + star.progress * star.len * Math.sin(rad);
        const headX = tailX + 18 * Math.cos(rad);
        const headY = tailY + 18 * Math.sin(rad);

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        grad.addColorStop(0, `rgba(255,255,255,0)`);
        grad.addColorStop(0.6, `rgba(200,220,255,${star.opacity * 0.6})`);
        grad.addColorStop(1, `rgba(255,255,255,${star.opacity})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Bright head dot
        ctx.beginPath();
        ctx.arc(headX, headY, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.fill();
      }

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      clearInterval(spawnInterval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
}
