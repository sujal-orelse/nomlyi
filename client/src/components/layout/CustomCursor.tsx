import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, useGSAP } from '../../lib/gsap';

/**
 * Editorial desktop cursor powered by gsap.quickTo() (zero React re-renders on move).
 * Automatically disabled on touch/coarse pointers and under prefers-reduced-motion.
 */
export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const fineDesktop = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const enabled = fineDesktop && !reducedMotion;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!enabled || !dotRef.current || !ringRef.current) return;

      const dot = dotRef.current;
      const ring = ringRef.current;

      gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

      const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
      const ringX = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'expo.out' });
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'expo.out' });

      let visible = false;

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        if (!visible) {
          visible = true;
          gsap.to([dot, ring], { opacity: 1, duration: 0.2, ease: 'power2.out' });
        }
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
      };

      const onPointerOver = (e: PointerEvent) => {
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
          '[data-cursor], a, button, [role="button"], input, select, textarea'
        );
        if (!target) {
          if (labelRef.current) labelRef.current.textContent = '';
          gsap.to(ring, {
            scale: 1,
            borderColor: 'rgba(43, 74, 143, 0.45)',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            duration: 0.22,
            ease: 'expo.out',
          });
          gsap.to(dot, { scale: 1, opacity: 1, duration: 0.18, ease: 'expo.out' });
          return;
        }

        const customLabel = target.dataset.cursorLabel ?? '';
        const variant = target.dataset.cursor ?? 'interactive';

        if (labelRef.current) {
          labelRef.current.textContent = customLabel;
        }

        if (variant === 'view' && customLabel) {
          gsap.to(ring, {
            scale: 2.35,
            borderColor: 'rgba(255, 122, 61, 0.85)',
            backgroundColor: 'rgba(255, 215, 160, 0.16)',
            duration: 0.24,
            ease: 'expo.out',
          });
          gsap.to(dot, { scale: 0.45, opacity: 0, duration: 0.16 });
        } else {
          gsap.to(ring, {
            scale: 1.5,
            borderColor: 'rgba(255, 122, 61, 0.65)',
            backgroundColor: 'rgba(255, 122, 61, 0.08)',
            duration: 0.22,
            ease: 'expo.out',
          });
          gsap.to(dot, { scale: 0.72, opacity: 1, duration: 0.18 });
        }
      };

      const onPointerLeave = () => {
        visible = false;
        gsap.to([dot, ring], { opacity: 0, duration: 0.18 });
      };

      const onPointerDown = () => {
        gsap.to(ring, { scale: 0.85, duration: 0.1, ease: 'power2.out' });
      };

      const onPointerUp = () => {
        gsap.to(ring, { scale: 1, duration: 0.2, ease: 'expo.out' });
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerover', onPointerOver, { passive: true });
      document.documentElement.addEventListener('mouseleave', onPointerLeave);
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerover', onPointerOver);
        document.documentElement.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
      };
    },
    { dependencies: [enabled] }
  );

  useEffect(() => {
    if (!enabled && dotRef.current && ringRef.current) {
      gsap.set([dotRef.current, ringRef.current], { clearProps: 'all' });
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[105] hidden lg:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-twilight/45 bg-paper/5 backdrop-blur-[1px]"
      >
        <span
          ref={labelRef}
          className="text-[9px] font-semibold tracking-[0.04em] text-predawn uppercase"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-coral shadow-[0_0_0_1px_rgba(11,27,63,0.22)]"
      />
    </div>
  );
}
