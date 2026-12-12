import { useRef, useState } from 'react';
import { ArrowRight, Minus, Plus, RotateCcw } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ScrollTrigger, gsap, useGSAP } from '../../lib/gsap';
import { cn, NOMLYI_FACTS } from '../../lib/utils';
import { Button } from '../ui/Button';

type PillarKey = 'Move' | 'Focus' | 'Explore' | 'Connect';

interface DialPillar {
  key: PillarKey;
  defaultScore: number;
  color: string;
  example: string;
  quickAction: string;
}

const DIAL_CONFIG: DialPillar[] = [
  {
    key: 'Move',
    defaultScore: 20,
    color: '#FF7A3D',
    example: 'Morning Satovari walk or open-air terrace yoga',
    quickAction: 'Add morning ridge walk (+3)',
  },
  {
    key: 'Focus',
    defaultScore: 22,
    color: '#FFD7A0',
    example: 'Uninterrupted deep-work block at Lower Dharamkot',
    quickAction: 'Add 2h deep work (+3)',
  },
  {
    key: 'Explore',
    defaultScore: 17,
    color: '#FF9A6B',
    example: 'Bhagsunag trail or local Kangra bakery lane',
    quickAction: 'Add valley trail loop (+3)',
  },
  {
    key: 'Connect',
    defaultScore: 19,
    color: '#7E9BE0',
    example: 'Sunset chai pause or shared dinner table',
    quickAction: 'Add sunset chai pause (+3)',
  },
];

const STARS = [
  { top: '10%', left: '12%', size: 2, dur: '4.2s', delay: '0s' },
  { top: '18%', left: '78%', size: 2.5, dur: '5.5s', delay: '0.8s' },
  { top: '28%', left: '42%', size: 1.5, dur: '3.8s', delay: '1.3s' },
  { top: '65%', left: '8%', size: 2, dur: '5.2s', delay: '0.4s' },
  { top: '76%', left: '88%', size: 2.5, dur: '4.6s', delay: '1.1s' },
  { top: '86%', left: '54%', size: 1.5, dur: '6.1s', delay: '0.2s' },
];

const INITIAL_SCORES: Record<PillarKey, number> = {
  Move: 20,
  Focus: 22,
  Explore: 17,
  Connect: 19,
};

function getReflectionLine(total: number): string {
  if (total >= 80) return 'Rich, unhurried balance across the week.';
  if (total >= 55) return 'Make room for a little more life.';
  if (total >= 30) return 'Steady rhythm beginning on the hill.';
  return 'A quiet slate—even one cedar walk counts.';
}

/**
 * Interactive Night Finale Nomlyi One Dial:
 * Click cards or SVG arc segments to focus a pillar, adjust scores live via slider / +/- / quick moment,
 * and watch the radial segments and wave level animate dynamically in real time.
 */
export function OneDial() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [selectedKey, setSelectedKey] = useState<PillarKey>('Connect');
  const [scores, setScores] = useState<Record<PillarKey, number>>(INITIAL_SCORES);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [scrollFactor, setScrollFactor] = useState(reducedMotion ? 1 : 0.25);

  const rawTotal = (Object.values(scores) as number[]).reduce((sum, v) => sum + v, 0);
  const displayedTotal = hasInteracted || reducedMotion ? rawTotal : Math.round(rawTotal * scrollFactor);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || hasInteracted) {
        setScrollFactor(1);
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'center 48%',
          scrub: true,
          onUpdate: (self) => {
            setScrollFactor(0.25 + self.progress * 0.75);
          },
        });
        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion, hasInteracted] }
  );

  const updateScore = (key: PillarKey, nextVal: number) => {
    const clamped = Math.max(0, Math.min(25, Math.round(nextVal)));
    setHasInteracted(true);
    setScores((prev) => ({ ...prev, [key]: clamped }));
  };

  const resetSample = () => {
    setScores(INITIAL_SCORES);
    setHasInteracted(true);
  };

  const selectedPillar = DIAL_CONFIG.find((p) => p.key === selectedKey) ?? DIAL_CONFIG[0];
  const selectedScore = scores[selectedKey];
  const isModified = DIAL_CONFIG.some((p) => scores[p.key] !== p.defaultScore);

  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  // Map 0..100 fill level to SVG y-coordinate inside inner circle (cy=110, r=76 -> 186 down to 34)
  const liquidTopY = 186 - (displayedTotal / 100) * 152;

  return (
    <section
      ref={sectionRef}
      aria-label="Nomlyi One wellness reflection"
      className="surface-predawn relative overflow-hidden py-16 sm:py-24"
    >
      {/* Subtle CSS-only mountain night stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {STARS.map((star, idx) => (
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

      <div className="nomlyi-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="type-eyebrow text-gold">Nomlyi One · Daily Balance Metric</p>
          <h2 className="type-display mt-3 max-w-xl text-paper">
            Better days, measured by{' '}
            <span className="editorial-accent text-gold">real participation.</span>
          </h2>
          <p className="type-lead prose-measure mt-5 text-paper/84">
            A calm personal journal tracking daily engagement across movement, deep focus, hillside
            exploration, and community connection. Free daily habits count equally; spending does not.
          </p>

          {/* 4 Interactive Pillar Selector Cards */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:max-w-lg">
            {DIAL_CONFIG.map((segment) => {
              const active = selectedKey === segment.key;
              const val = scores[segment.key];
              return (
                <button
                  key={segment.key}
                  type="button"
                  onClick={() => setSelectedKey(segment.key)}
                  aria-pressed={active}
                  className={cn(
                    'flex min-h-[48px] items-center justify-between gap-2 rounded-[var(--radius-sm)] border px-3 py-2.5 text-left text-[14px] transition-[border-color,background-color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer sm:px-4',
                    active
                      ? 'border-coral bg-white/14 text-paper shadow-[var(--shadow-sm)]'
                      : 'border-[var(--glass-border)] bg-transparent text-paper/78 hover:border-gold/65 hover:text-paper'
                  )}
                >
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: segment.color }}
                    />
                    {segment.key}
                  </span>
                  <span className="tabular-nums text-[13px] font-semibold text-gold">{val}/25</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Live Rhythm Adjuster for Selected Pillar */}
          <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--glass-border)] bg-white/[0.06] p-4 sm:max-w-lg sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[14px] font-semibold text-gold">
                {selectedPillar.key}:{' '}
                <span className="font-normal text-paper/86">{selectedPillar.example}</span>
              </p>
              {isModified && (
                <button
                  type="button"
                  onClick={resetSample}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-white/20 px-3.5 py-1 text-[12px] font-semibold text-paper/80 transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                  Reset (78)
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => updateScore(selectedKey, selectedScore - 1)}
                disabled={selectedScore <= 0}
                aria-label={`Decrease ${selectedKey} score`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] bg-predawn/60 text-paper transition-colors hover:border-coral disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-4 w-4" strokeWidth={1.8} />
              </button>

              <div className="min-w-[120px] flex-1">
                <label htmlFor="one-dial-slider" className="sr-only">
                  Adjust {selectedKey} score from 0 to 25
                </label>
                <input
                  id="one-dial-slider"
                  type="range"
                  min={0}
                  max={25}
                  step={1}
                  value={selectedScore}
                  onChange={(e) => updateScore(selectedKey, Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-coral"
                />
              </div>

              <button
                type="button"
                onClick={() => updateScore(selectedKey, selectedScore + 1)}
                disabled={selectedScore >= 25}
                aria-label={`Increase ${selectedKey} score`}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] bg-predawn/60 text-paper transition-colors hover:border-coral disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-4 w-4" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={() => updateScore(selectedKey, selectedScore + 3)}
                disabled={selectedScore >= 25}
                className="inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] border border-coral/60 bg-coral/15 px-3 py-1.5 text-[13px] font-semibold text-gold transition-colors hover:bg-coral hover:text-coral-on disabled:opacity-40 cursor-pointer"
              >
                {selectedPillar.quickAction}
              </button>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button to="/one" variant="hero" size="md">
              Open full Nomlyi One journal
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
          </div>

          <p className="mt-6 max-w-lg border-t border-white/16 pt-4 text-[13px] leading-relaxed text-paper/72">
            {NOMLYI_FACTS.wellnessDisclaimer}
          </p>
        </div>

        {/* Dynamic Liquid-Filled Radial Alpenglow Dial (arc segments also clickable) */}
        <div className="flex justify-center lg:col-span-6">
          <div className="glass-alpenglow w-full max-w-md rounded-[var(--radius-lg)] p-7 text-center sm:p-10">
            <p className="type-eyebrow text-gold/90">
              {isModified ? 'Live custom reflection' : 'Sample participation reflection'}
            </p>

            <div className="relative mx-auto mt-6 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <svg
                viewBox="0 0 220 220"
                className="h-full w-full"
                role="img"
                aria-label={`Wellness Score ${displayedTotal} out of 100 across Move, Focus, Explore, and Connect`}
              >
                <defs>
                  <clipPath id="nomlyi-pour-clip">
                    <circle cx="110" cy="110" r="76" />
                  </clipPath>
                  <linearGradient id="nomlyi-pour-liquid" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF9A6B" stopOpacity="0.62" />
                    <stop offset="52%" stopColor="#2B4A8F" stopOpacity="0.64" />
                    <stop offset="100%" stopColor="#0B1B3F" stopOpacity="0.82" />
                  </linearGradient>
                </defs>

                <circle cx="110" cy="110" r="76" fill="rgba(255, 255, 255, 0.05)" />

                <g clipPath="url(#nomlyi-pour-clip)">
                  <g
                    style={{
                      transform: `translateY(${liquidTopY}px)`,
                      transition: reducedMotion ? undefined : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <g className={reducedMotion ? undefined : 'animate-pour-wave'}>
                      <path
                        d="M 0 8 Q 45 -4, 90 8 T 180 8 T 270 8 T 360 8 T 450 8 L 450 220 L 0 220 Z"
                        fill="url(#nomlyi-pour-liquid)"
                      />
                    </g>
                  </g>
                </g>

                <g transform="rotate(-90 110 110)">
                  <circle
                    cx="110"
                    cy="110"
                    r={radius}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.14)"
                    strokeWidth="11"
                  />
                  {DIAL_CONFIG.map((seg) => {
                    const segScore = hasInteracted || reducedMotion
                      ? scores[seg.key]
                      : Math.round(scores[seg.key] * scrollFactor);
                    const segLength = (segScore / 100) * circumference;
                    const gap = segLength > 9 ? 7 : 2;
                    const dashLength = Math.max(0, segLength - gap);
                    const strokeDasharray = `${dashLength} ${circumference - dashLength}`;
                    const strokeDashoffset = -accumulatedOffset;
                    accumulatedOffset += segLength;
                    const isFocused = selectedKey === seg.key;

                    return (
                      <circle
                        key={seg.key}
                        cx="110"
                        cy="110"
                        r={radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isFocused ? 15 : 10}
                        strokeLinecap="round"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        style={
                          isFocused
                            ? { filter: `drop-shadow(0 0 8px ${seg.color}88)` }
                            : undefined
                        }
                        onClick={() => setSelectedKey(seg.key)}
                        className="cursor-pointer transition-[stroke-width,stroke-dasharray,stroke-dashoffset] duration-300"
                      />
                    );
                  })}
                </g>
              </svg>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="editorial-accent tabular-nums text-6xl leading-none text-paper">
                  {displayedTotal}
                </span>
                <span className="mt-1 tabular-nums text-[13px] font-semibold text-gold/88">
                  of 100 · Click ring or adjust
                </span>
              </div>
            </div>

            <p className="type-h3-serif mt-5 text-paper">{getReflectionLine(displayedTotal)}</p>
            <p className="mt-2 text-[13px] text-paper/76">
              Free activities count. Spending does not. Participation, not a medical assessment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
