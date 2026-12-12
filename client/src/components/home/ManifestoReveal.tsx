import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../../assets/images/images';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, useGSAP } from '../../lib/gsap';

const WORDS = [
  { text: 'Built', accent: false },
  { text: 'for', accent: false },
  { text: 'serious', accent: false },
  { text: 'workdays.', accent: false },
  { text: 'Designed', accent: false },
  { text: 'for', accent: false },
  { text: 'everyday', accent: true },
  { text: 'living', accent: true },
  { text: 'around', accent: true },
  { text: 'them.', accent: true },
];

/**
 * Scroll-scrubbed word-reveal manifesto between Dawn Hero and Mountain Day Pillars.
 * Balances the full width with a faint Himalayan backdrop wash and an arch-cropped
 * trail photograph so zero empty white void sits beside the headline.
 */
export function ManifestoReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = sectionRef.current;
      if (!container) return;
      const wordNodes = container.querySelectorAll<HTMLElement>('[data-manifesto-word]');
      if (wordNodes.length === 0) return;

      if (reducedMotion) {
        gsap.set(wordNodes, { opacity: 1 });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          wordNodes,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 80%',
              end: 'center 45%',
              scrub: 0.35,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-label="Nomlyi manifesto"
      className="relative overflow-hidden bg-snow pt-16 pb-10 text-ink sm:pt-24 sm:pb-14"
    >
      {/* Subtle atmospheric mountain wash behind frosted Snow scrim (never hurts text contrast) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={NOMLYI_IMAGES.heroHills.src}
          srcSet={NOMLYI_IMAGES.heroHills.srcSet}
          sizes="100vw"
          alt=""
          width={NOMLYI_IMAGES.heroHills.width}
          height={NOMLYI_IMAGES.heroHills.height}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.14] saturate-[0.85]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,248,252,0.88) 0%, rgba(245,248,252,0.72) 50%, rgba(245,248,252,0.96) 100%)',
          }}
        />
      </div>

      <div className="nomlyi-container relative z-10">
        <div className="card-snow grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] bg-paper/82 p-6 shadow-[var(--shadow-md)] backdrop-blur-md sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-11">
          <div className="lg:col-span-7">
            <p className="type-eyebrow text-twilight">Stay · Work · Unwind · Belong</p>
            <p className="type-display mt-4 text-predawn">
              {WORDS.map((word, index) => (
                <span key={`${word.text}-${index}`}>
                  <span
                    data-manifesto-word
                    className={word.accent ? 'editorial-accent' : undefined}
                  >
                    {word.text}
                  </span>
                  {index < WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>
            <p className="prose-measure mt-4 text-[16px] leading-relaxed text-ink/78">
              Across Naddi, Bhagsu, and Lower Dharamkot Road in Himachal Pradesh, our properties
              pair restorative private suites and reliable fibre offices with mountain trails and
              chef-led tables.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-haze pt-4">
              <span className="text-[13px] font-semibold text-twilight">
                3 Dharamshala locations · 10+ partner spaces
              </span>
              <Link
                to="/about"
                className="link-underline text-[14px] font-semibold text-predawn"
              >
                <span>Read why we started Nomlyi</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="nomlyi-photo-frame crop-arch aspect-[4/3] w-full shadow-[var(--shadow-md)]">
                <img
                  src={NOMLYI_IMAGES.ridgeTrail.src}
                  srcSet={NOMLYI_IMAGES.ridgeTrail.srcSet}
                  sizes="(min-width: 1024px) 460px, 92vw"
                  alt={NOMLYI_IMAGES.ridgeTrail.alt}
                  width={NOMLYI_IMAGES.ridgeTrail.width}
                  height={NOMLYI_IMAGES.ridgeTrail.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
              <div className="glass-snow mt-3 flex items-center justify-between rounded-[var(--radius-sm)] px-4 py-2.5 text-[13px]">
                <span className="font-semibold text-predawn">Dhauladhar ridge · ~2,000 m</span>
                <span className="font-semibold text-coral-ink">Satovari to Dharamkot</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
