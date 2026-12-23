import { useEffect, useRef } from 'react';
import type { PerfTier } from '../data/projects';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
}

interface AmbientCanvasProps {
  perfTier: PerfTier;
  accentRgb: string; // e.g. "253 255 255"
}

export function AmbientCanvas({ perfTier, accentRgb }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const accentRef = useRef(accentRgb);
  accentRef.current = accentRgb;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || perfTier === 'saver') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, perfTier === 'high' ? 2 : 1.5);
    let particles: Particle[] = [];
    let rafId = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let smoothX = 0.5;
    let smoothY = 0.5;

    const createParticles = () => {
      const base = Math.min(150, Math.round((width * height) / 16000));
      const count = perfTier === 'high' ? base : Math.round(base * 0.55);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: 0.38 + Math.random() * 1.25,
        a: 0.14 + Math.random() * 0.42,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, perfTier === 'high' ? 2 : 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX / Math.max(1, width);
      mouseY = e.clientY / Math.max(1, height);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const connectDist = 118;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      smoothX += (mouseX - smoothX) * 0.05;
      smoothY += (mouseY - smoothY) * 0.05;
      const rgb = accentRef.current.trim().replace(/\s+/g, ', ');

      const px: number[] = [];
      const py: number[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        const ox = p.x + (smoothX - 0.5) * 28 * p.r;
        const oy = p.y + (smoothY - 0.5) * 28 * p.r;
        px.push(ox);
        py.push(oy);

        ctx.beginPath();
        ctx.arc(ox, oy, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.a})`;
        ctx.fill();
      }

      if (perfTier === 'high') {
        ctx.lineWidth = 0.55;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = px[i] - px[j];
            const dy = py[i] - py[j];
            const d2 = dx * dx + dy * dy;
            if (d2 < connectDist * connectDist) {
              const dist = Math.sqrt(d2);
              const alpha = (1 - dist / connectDist) * 0.11;
              ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(px[i], py[i]);
              ctx.lineTo(px[j], py[j]);
              ctx.stroke();
            }
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [perfTier]);

  if (perfTier === 'saver') return null;

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-[4] pointer-events-none"
    />
  );
}
