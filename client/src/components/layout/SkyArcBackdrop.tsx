import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, useGSAP } from '../../lib/gsap';
import { routeHasDarkHero } from '../../lib/utils';

/**
 * Single scroll-linked atmospheric sky controller for Nomlyi "Alpenglow".
 *
 * Updates CSS custom properties (--sky-top, --sky-mid, --sky-bottom) strictly on a
 * childless `position: fixed` backdrop element so GSAP ScrollTrigger never triggers
 * layout or child style-recalculation cascades.
 *
 * Respects `prefers-reduced-motion` by holding a calm daylight Snow palette.
 */
export function SkyArcBackdrop() {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const backdropRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = backdropRef.current;
      if (!el) return;

      const isHome = pathname === '/' || pathname === '';
      const hasDarkTop = routeHasDarkHero(pathname);

      // Reduced motion shows static daylight Snow (--snow: #F5F8FC) per design rules.
      if (reducedMotion) {
        gsap.set(el, {
          '--sky-top': '#f5f8fc',
          '--sky-mid': '#f5f8fc',
          '--sky-bottom': '#f5f8fc',
        } as gsap.TweenVars);
        return;
      }

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!isHome) {
          if (hasDarkTop) {
            gsap.set(el, {
              '--sky-top': '#0b1b3f',
              '--sky-mid': '#1d3770',
              '--sky-bottom': '#f5f8fc',
            } as gsap.TweenVars);

            gsap.to(el, {
              '--sky-top': '#f5f8fc',
              '--sky-mid': '#f5f8fc',
              '--sky-bottom': '#f5f8fc',
              ease: 'none',
              scrollTrigger: {
                trigger: document.documentElement,
                start: 'top top',
                end: '480px top',
                scrub: 0.4,
              },
            } as gsap.TweenVars);
          } else {
            gsap.set(el, {
              '--sky-top': '#f5f8fc',
              '--sky-mid': '#f5f8fc',
              '--sky-bottom': '#f5f8fc',
            } as gsap.TweenVars);
          }
          return;
        }

        // Home route moves chronologically through the Himalayan ridge day:
        // Pre-dawn indigo -> sunrise warmth -> bright daylight snow -> golden hour -> predawn night
        gsap.set(el, {
          '--sky-top': '#0b1b3f',
          '--sky-mid': '#1b3368',
          '--sky-bottom': '#2b4a8f',
        } as gsap.TweenVars);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.55,
          },
        });

        tl.to(el, {
          '--sky-top': '#e7eef8',
          '--sky-mid': '#f5f8fc',
          '--sky-bottom': '#f5f8fc',
          duration: 0.16,
          ease: 'none',
        } as gsap.TweenVars)
          .to(el, {
            '--sky-top': '#f5f8fc',
            '--sky-mid': '#f5f8fc',
            '--sky-bottom': '#f5f8fc',
            duration: 0.36,
            ease: 'none',
          } as gsap.TweenVars)
          .to(el, {
            '--sky-top': '#2b4a8f',
            '--sky-mid': '#7e6378',
            '--sky-bottom': '#ff9a6b',
            duration: 0.24,
            ease: 'none',
          } as gsap.TweenVars)
          .to(el, {
            '--sky-top': '#0b1b3f',
            '--sky-mid': '#102450',
            '--sky-bottom': '#0b1b3f',
            duration: 0.24,
            ease: 'none',
          } as gsap.TweenVars);

        return () => {
          tl.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    { dependencies: [pathname, reducedMotion] }
  );

  return <div ref={backdropRef} className="sky-arc-backdrop" aria-hidden="true" />;
}
