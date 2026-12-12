import { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PILLARS_DATA } from '../../data/nomlyiData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { cn } from '../../lib/utils';

/**
 * Four Pillars (Stay, Work, Unwind, Belong):
 * - Tablet & Desktop (md+): Asymmetric 2-row 12-col checkerboard Bento Grid (5+7 top, 7+5 bottom)
 *   so all 4 cards remain completely visible at once without vertical voids or narrow cramped columns.
 * - Mobile (< 768px): Native horizontal snap swipe carousel with prev/next buttons.
 */
export function Pillars() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const [stay, work, unwind, belong] = PILLARS_DATA;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const cards = sectionRef.current.querySelectorAll<HTMLElement>('[data-bento-card]');
      if (cards.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          cards,
          { opacity: 0.2, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: EASE_OUT_EXPO,
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const scrollMobileBy = (dir: -1 | 1) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.86);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="four-pillars"
      ref={sectionRef}
      aria-label="Four pillars of Nomlyi"
      className="scroll-mt-24 bg-snow pt-12 pb-12 text-ink sm:pt-14 sm:pb-16"
    >
      <div className="nomlyi-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="type-display text-predawn">
              Four core pillars, built for{' '}
              <span className="editorial-accent">modern work & life.</span>
            </h2>
            <p className="type-lead prose-measure mt-4 text-ink/76">
              Hillside coliving rooms, daylight workspaces, terrace wellness, and grounded community
              connected in one Dharamshala neighbourhood.
            </p>
          </div>

          {/* Mobile swipe arrows */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => scrollMobileBy(-1)}
              aria-label="Previous pillar"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-haze bg-paper text-ink shadow-[var(--shadow-sm)] transition-colors hover:border-twilight cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileBy(1)}
              aria-label="Next pillar"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-haze bg-paper text-ink shadow-[var(--shadow-sm)] transition-colors hover:border-twilight cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop: Balanced Asymmetric 2-Row Checkerboard Bento (5+7 over 7+5) */}
        <div className="mt-12 hidden grid-cols-12 gap-6 md:grid">
          {/* Card 1 (Stay — 5 cols) */}
          <Link
            to={stay.to}
            data-bento-card
            data-cursor="view"
            data-cursor-label="View"
            className="card-snow card-snow-hover group col-span-12 flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold tracking-[0.01em] text-coral-ink">
                  01 · {stay.word}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-haze bg-snow text-predawn transition-colors group-hover:border-coral group-hover:bg-coral group-hover:text-coral-on">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
              <h3 className="type-h3-serif mt-4 text-predawn">{stay.headline}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink/78">{stay.copy}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-predawn underline decoration-coral/55 underline-offset-4 group-hover:decoration-coral">
                <span>{stay.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>

            <div className="nomlyi-photo-frame crop-arch mt-6 aspect-[16/10] w-full">
              <img
                src={stay.image.src}
                srcSet={stay.image.srcSet}
                sizes="(min-width: 1024px) 480px, 90vw"
                alt={stay.image.alt}
                width={stay.image.width}
                height={stay.image.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </Link>

          {/* Card 2 (Work — 7 cols wide horizontal) */}
          <Link
            to={work.to}
            data-bento-card
            data-cursor="view"
            data-cursor-label="View"
            className="group col-span-12 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-lg)] border border-haze bg-[#EAF1FA] p-6 text-ink shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-twilight/35 hover:shadow-[var(--shadow-md)] sm:grid-cols-12 sm:p-7 lg:col-span-7"
          >
            <div className="flex h-full flex-col justify-between sm:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold tracking-[0.01em] text-twilight">
                    02 · {work.word}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-haze bg-paper text-predawn transition-colors group-hover:border-coral group-hover:bg-coral group-hover:text-coral-on">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
                <h3 className="type-h3-serif mt-4 text-predawn">{work.headline}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/78">{work.copy}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-predawn underline decoration-coral/55 underline-offset-4 group-hover:decoration-coral">
                <span>{work.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>

            <div className="sm:col-span-6">
              <div className="nomlyi-photo-frame aspect-[4/3] w-full rounded-[var(--radius-md)]">
                <img
                  src={work.image.src}
                  srcSet={work.image.srcSet}
                  sizes="(min-width: 1024px) 380px, 85vw"
                  alt={work.image.alt}
                  width={work.image.width}
                  height={work.image.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
            </div>
          </Link>

          {/* Card 3 (Unwind — 7 cols wide Twilight horizontal) */}
          <Link
            to={unwind.to}
            data-bento-card
            data-cursor="view"
            data-cursor-label="View"
            className="group col-span-12 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border)] bg-twilight p-6 text-paper shadow-[var(--shadow-md)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] sm:grid-cols-12 sm:p-7 lg:col-span-7"
          >
            <div className="flex h-full flex-col justify-between sm:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold tracking-[0.01em] text-gold">
                    03 · {unwind.word}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-paper transition-colors group-hover:border-gold group-hover:bg-coral group-hover:text-coral-on">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
                <h3 className="type-h3-serif mt-4 text-paper">{unwind.headline}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/86">{unwind.copy}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-gold underline decoration-gold/60 underline-offset-4 group-hover:decoration-gold">
                <span>{unwind.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>

            <div className="sm:col-span-6">
              <div className="nomlyi-photo-frame aspect-[4/3] w-full rounded-[var(--radius-md)]">
                <img
                  src={unwind.image.src}
                  srcSet={unwind.image.srcSet}
                  sizes="(min-width: 1024px) 380px, 85vw"
                  alt={unwind.image.alt}
                  width={unwind.image.width}
                  height={unwind.image.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
            </div>
          </Link>

          {/* Card 4 (Belong — 5 cols Predawn night) */}
          <Link
            to={belong.to}
            data-bento-card
            data-cursor="view"
            data-cursor-label="View"
            className="surface-predawn group col-span-12 flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border)] p-6 shadow-[var(--shadow-md)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold tracking-[0.01em] text-gold">
                  04 · {belong.word}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-paper transition-colors group-hover:border-gold group-hover:bg-coral group-hover:text-coral-on">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
              <h3 className="type-h3-serif mt-4 text-paper">{belong.headline}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-paper/84">{belong.copy}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-gold underline decoration-gold/60 underline-offset-4 group-hover:decoration-gold">
                <span>{belong.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>

            <div className="nomlyi-photo-frame crop-pill mt-6 aspect-[16/10] w-full">
              <img
                src={belong.image.src}
                srcSet={belong.image.srcSet}
                sizes="(min-width: 1024px) 480px, 90vw"
                alt={belong.image.alt}
                width={belong.image.width}
                height={belong.image.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile View: Native Touch Snap Carousel */}
      <div
        ref={mobileTrackRef}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:px-6 md:hidden"
      >
        {PILLARS_DATA.map((pillar, idx) => {
          const isDark = idx >= 2;
          return (
            <Link
              key={pillar.id}
              to={pillar.to}
              className={cn(
                'flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border p-6',
                pillar.surfaceClass,
                pillar.textClass,
                isDark
                  ? 'border-[var(--glass-border)] shadow-[var(--shadow-md)]'
                  : 'border-haze shadow-[var(--shadow-sm)]'
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={cn('text-[13px] font-semibold', pillar.accentClass)}>
                    0{idx + 1} · {pillar.word}
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-75" strokeWidth={1.75} />
                </div>
                <h3 className="type-h3-serif mt-3">{pillar.headline}</h3>
                <p
                  className={cn(
                    'mt-2.5 text-[15px] leading-relaxed',
                    isDark ? 'text-paper/84' : 'text-ink/76'
                  )}
                >
                  {pillar.copy}
                </p>
              </div>
              <div className="mt-5">
                <div
                  className={cn(
                    'nomlyi-photo-frame w-full aspect-[4/3]',
                    idx === 0 ? 'crop-arch' : idx === 3 ? 'crop-pill' : 'rounded-[var(--radius-md)]'
                  )}
                >
                  <img
                    src={pillar.image.src}
                    srcSet={pillar.image.srcSet}
                    sizes="84vw"
                    alt={pillar.image.alt}
                    width={pillar.image.width}
                    height={pillar.image.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold">
                  <span>{pillar.linkLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
