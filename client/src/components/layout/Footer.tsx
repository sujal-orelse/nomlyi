import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { FOOTER_COLUMNS, NOMLYI_FACTS } from '../../lib/utils';
import { Button } from '../ui/Button';
import { HoverParticleWrap } from '../ui/HoverParticleWrap';
import { FollowText } from '../ui/signature-effects';

const FOOTER_STARS = [
  { top: '8%', left: '16%', size: 2, dur: '4.8s', delay: '0.2s' },
  { top: '14%', left: '84%', size: 2.5, dur: '5.6s', delay: '1.1s' },
  { top: '24%', left: '48%', size: 1.5, dur: '3.9s', delay: '0.6s' },
  { top: '42%', left: '92%', size: 2, dur: '5.1s', delay: '1.5s' },
  { top: '52%', left: '6%', size: 2, dur: '4.4s', delay: '0.9s' },
];

export function Footer() {
  const reducedMotion = useReducedMotion();
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !wordmarkRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 24, opacity: 0.25 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            ease: EASE_OUT_EXPO,
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: 'top 95%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wordmarkRef, dependencies: [reducedMotion] }
  );

  return (
    <footer className="surface-predawn relative overflow-hidden border-t border-white/12 pt-16 pb-28 sm:pt-24 md:pb-10">
      {/* Night Finale CSS twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {FOOTER_STARS.map((star, idx) => (
          <span
            key={idx}
            className="nomlyi-star absolute rounded-full bg-gold"
            style={
              {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--star-dur': star.dur,
                '--star-delay': star.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="nomlyi-container">
        <div className="grid grid-cols-1 gap-12 border-b border-white/14 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-display max-w-md text-paper">
              <FollowText text="Ready to plan your" as="span" />{' '}
              <span className="editorial-accent text-gold">mountain stay?</span>
            </h2>
            <p className="prose-measure mt-4 text-[16px] leading-relaxed text-paper/80">
              {NOMLYI_FACTS.bookingNote}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <HoverParticleWrap>
                <Button to="/contact" variant="hero" size="md">
                  Send enquiry
                </Button>
              </HoverParticleWrap>
              <Button to="/nomi" variant="outlineLight" size="md">
                Plan my visit
              </Button>
            </div>
          </div>

          {/* 3 Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="type-eyebrow text-gold/90">{col.heading}</h3>
                <ul className="mt-3 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="inline-flex min-h-[44px] items-center text-[15px] text-paper/86 transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & hill locations strip */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/14 py-10 text-[15px] text-paper/80 md:grid-cols-3">
          <div>
            <p className="type-eyebrow text-gold/80">Write or call our host</p>
            <a
              href={NOMLYI_FACTS.emailHref}
              className="wrap-anywhere mt-2 inline-flex min-h-[44px] items-center gap-1 text-[16px] font-semibold text-paper transition-colors hover:text-gold"
            >
              {NOMLYI_FACTS.email}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={NOMLYI_FACTS.phoneHref}
              className="flex min-h-[44px] items-center tabular-nums text-paper/82 transition-colors hover:text-gold"
            >
              {NOMLYI_FACTS.phone}
            </a>
          </div>

          <div>
            <p className="type-eyebrow text-gold/80">Current hill spaces</p>
            <p className="mt-3 text-paper/92">
              Patedor (Satovari Road, Naddi) · Bhagsu · Lower Dharamkot Road
            </p>
            <p className="mt-1.5 text-[13px] text-paper/72">{NOMLYI_FACTS.footerLine}</p>
          </div>

          <div>
            <p className="type-eyebrow text-gold/80">Social journals</p>
            <p className="mt-3 text-paper/92">
              Instagram · LinkedIn · YouTube -{' '}
              <span className="font-sans text-[15px] font-semibold italic text-gold">
                {NOMLYI_FACTS.socialsNote}
              </span>
            </p>
            <p className="mt-1.5 text-[13px] text-paper/72">{NOMLYI_FACTS.tagline}</p>
          </div>
        </div>

        {/* Giant Instrument Serif Wordmark Reveal (regular weight only, font-synthesis: none) */}
        <div className="overflow-hidden pt-10 pb-6 sm:pt-12">
          <div ref={wordmarkRef}>
            <FollowText
              text="Nomlyi"
              ariaHidden
              className="select-none font-display text-[clamp(4.25rem,17vw,14.5rem)] leading-[0.86] font-normal tracking-[-0.03em] text-paper"
            />
          </div>
        </div>

        {/* Legal & photo credits bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/14 pt-6 text-[13px] text-paper/70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Nomlyi, Intentional Living. {NOMLYI_FACTS.footerLine}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to="/privacy"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-paper"
            >
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/terms"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-paper"
            >
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <span>Photo credits: Nomlyi Editorial Archive (CREDITS.md)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
