import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TIME_HORIZONS } from '../../data/nomlyiData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

const RHYTHM_SUGGESTIONS: Record<string, { morning: string; midday: string; evening: string }> = {
  hours: {
    morning: 'Single-estate pour-over at Lower Dharamkot Road',
    midday: 'Three quiet focus hours with backup fibre power',
    evening: 'Forest lane walk before heading back into town',
  },
  days: {
    morning: 'Bhagsunag waterfall loop before breakfast',
    midday: 'Light remote work or slow reading on the balcony',
    evening: 'Sunset chai pause and shared dinner table',
  },
  weeks: {
    morning: 'Open-air yoga on the Patedor stone terrace',
    midday: 'Deep product or writing sprint with fellow residents',
    evening: 'Naddi ridge trail walk and unhurried conversation',
  },
  months: {
    morning: 'Unhurried seasonal routine across Naddi and Dharamkot',
    midday: 'Dedicated desk plus weekly Kangra valley day trips',
    evening: 'Familiar faces, sound baths, and a real sense of home',
  },
};

export function TimeScrubber() {
  const [activeIndex, setActiveIndex] = useState(2);
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const current = TIME_HORIZONS[activeIndex];
  const rhythm = RHYTHM_SUGGESTIONS[current.id];

  useGSAP(
    () => {
      if (reducedMotion || !panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.25, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: EASE_OUT_EXPO,
          clearProps: 'opacity,transform',
        }
      );
    },
    { dependencies: [current.id, reducedMotion] }
  );

  return (
    <section aria-label="Time horizon selector" className="surface-predawn py-16 sm:py-24">
      <div className="nomlyi-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="type-eyebrow text-gold">Choose how long you stay</p>
            <h2 className="type-display mt-3 text-paper">
              From quiet morning hours to{' '}
              <span className="editorial-accent text-gold">entire seasons.</span>
            </h2>
          </div>

          {/* Interactive range track + labelled horizon steps */}
          <div className="w-full max-w-xl">
            <div
              className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
              role="tablist"
              aria-label="Stay duration options"
            >
              {TIME_HORIZONS.map((horizon, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={horizon.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'min-h-[44px] flex-1 rounded-[var(--radius-sm)] border px-3 py-2 text-center text-[13px] font-semibold whitespace-normal transition-[border-color,background-color,color] duration-150 cursor-pointer sm:text-[14px] sm:whitespace-nowrap',
                      active
                        ? 'border-coral bg-coral text-coral-on shadow-[var(--shadow-sm)]'
                        : 'border-[var(--glass-border)] bg-white/8 text-paper/85 hover:border-gold/70 hover:text-paper'
                    )}
                  >
                    {horizon.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label htmlFor="time-scrubber-range" className="sr-only">
                Drag to scrub stay duration from a few hours to a few months
              </label>
              <input
                id="time-scrubber-range"
                type="range"
                min={0}
                max={TIME_HORIZONS.length - 1}
                step={1}
                value={activeIndex}
                onChange={(e) => setActiveIndex(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-coral"
              />
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div
            ref={panelRef}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-6">
              <div className="nomlyi-photo-frame aspect-[4/3] w-full rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]">
                <img
                  src={current.image.src}
                  srcSet={current.image.srcSet}
                  sizes="(min-width: 1024px) 580px, 94vw"
                  alt={current.image.alt}
                  width={current.image.width}
                  height={current.image.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="type-eyebrow text-ember">
                Suggested base · {current.recommendedSpace}
              </p>
              <h3 className="type-display mt-3 text-paper">
                {current.headline}{' '}
                <span className="editorial-accent text-gold">{current.accentWord}</span>
              </h3>
              <p className="type-lead prose-measure mt-4 text-paper/84">{current.description}</p>

              {/* Suggested-rhythm card */}
              <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--glass-border)] bg-white/6 p-5">
                <p className="type-eyebrow text-gold">Suggested rhythm</p>
                <dl className="mt-3 space-y-2.5 text-[15px]">
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-semibold text-paper/70">Morning</dt>
                    <dd className="min-w-0 text-paper/92">{rhythm.morning}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-semibold text-paper/70">Midday</dt>
                    <dd className="min-w-0 text-paper/92">{rhythm.midday}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-20 shrink-0 font-semibold text-paper/70">Evening</dt>
                    <dd className="min-w-0 text-paper/92">{rhythm.evening}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  to={
                    current.id === 'months'
                      ? '/sabbaticals'
                      : `/contact?duration=${encodeURIComponent(current.label)}`
                  }
                  variant="hero"
                  size="md"
                >
                  {current.ctaLabel}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Button>
                <span className="text-[13px] font-medium text-paper/76">{current.audience}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
