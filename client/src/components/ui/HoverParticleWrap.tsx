import { useEffect, useRef, type ReactNode } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const PALETTE = ['#FF7A3D', '#FFD7A0', '#FF9A6B'];

/**
 * Single delight micro-detail (hover-particle-dissolve) reserved strictly for the Final Footer CTA.
 * Desktop-only, bypasses under prefers-reduced-motion, and cleans up RAF cleanly.
 */
export function HoverParticleWrap({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const fineDesktop = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const enabled = fineDesktop && !reducedMotion;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 260;
    const height = 140;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const spawnBurst = () => {
      if (!hoveringRef.current || particlesRef.current.length > 26) return;
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: width * 0.25 + Math.random() * (width * 0.5),
          y: height * 0.52 + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -(0.55 + Math.random() * 0.85),
          life: 0,
          maxLife: 38 + Math.random() * 24,
          size: 1.5 + Math.random() * 2,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      spawnBurst();

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        if (p.life < p.maxLife) {
          const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.85;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = next;

      if (hoveringRef.current || particlesRef.current.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    const startLoop = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const parent = canvas.parentElement;
    const onEnter = () => {
      hoveringRef.current = true;
      startLoop();
    };
    const onLeave = () => {
      hoveringRef.current = false;
    };

    parent?.addEventListener('pointerenter', onEnter);
    parent?.addEventListener('pointerleave', onLeave);

    return () => {
      parent?.removeEventListener('pointerenter', onEnter);
      parent?.removeEventListener('pointerleave', onLeave);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      particlesRef.current = [];
    };
  }, [enabled]);

  return (
    <div className="relative inline-flex">
      {enabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -inset-y-8 z-0 h-[140px] w-[260px]"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
