import { useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { RidgeMarkIcon } from '../ui/Icons';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Interruptible ~600ms route transition curtain in --predawn with the Nomlyi ridge mark.
 * Never blocks user clicks or waits on exit animations (interrupt-ui compliant).
 * Skips curtain sweep and performs a gentle opacity fade under prefers-reduced-motion.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const isFirstRender = useRef(true);

  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }

      // Kill any in-flight curtain immediately so rapid navigation stays responsive.
      activeTlRef.current?.kill();

      if (reducedMotion) {
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { opacity: 0.72 },
            { opacity: 1, duration: 0.2, ease: 'power2.out', clearProps: 'opacity' }
          );
        }
        return;
      }

      const curtain = curtainRef.current;
      const content = contentRef.current;
      if (!curtain || !content) return;

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(curtain, { autoAlpha: 0, yPercent: 100 });
          gsap.set(content, { clearProps: 'opacity,transform' });
        },
      });

      activeTlRef.current = tl;

      tl.set(curtain, { autoAlpha: 1, yPercent: 100 })
        .to(curtain, {
          yPercent: 0,
          duration: 0.24,
          ease: 'power3.out',
        })
        .fromTo(
          content,
          { opacity: 0.88, y: 8 },
          { opacity: 1, y: 0, duration: 0.34, ease: EASE_OUT_EXPO },
          '<0.08'
        )
        .to(
          curtain,
          {
            yPercent: -100,
            duration: 0.36,
            ease: 'power4.inOut',
          },
          '>-0.02'
        );

      return () => {
        tl.kill();
      };
    },
    { dependencies: [location.pathname, reducedMotion] }
  );

  return (
    <>
      <div ref={contentRef}>{children}</div>

      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ opacity: 0, visibility: 'hidden' }}
        className="surface-predawn pointer-events-none fixed inset-0 z-[95] flex flex-col items-center justify-center gap-3 text-paper"
      >
        <RidgeMarkIcon size={34} className="text-gold" />
        <span className="font-display text-[2rem] leading-none tracking-[-0.02em] text-paper">
          Nomlyi
        </span>
      </div>
    </>
  );
}
