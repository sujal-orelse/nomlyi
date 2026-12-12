import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SPACES_DATA } from '../../data/nomlyiData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, useGSAP } from '../../lib/gsap';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

/**
 * Places as a Sticky Stack on desktop (clean normal stack on mobile):
 * Patedor, Bhagsu, and Lower Dharamkot Road with arch-top crops, service chips,
 * an inline Alpenglow ridge-line SVG, and magnetic Enquire CTA.
 */
export function PlacesStack() {
  const reducedMotion = useReducedMotion();
  const stackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !stackRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const container = stackRef.current;
        if (!container) return;
        const cards = Array.from(container.querySelectorAll<HTMLElement>('[data-place-card]'));

        cards.forEach((card, index) => {
          if (index === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.955,
            opacity: 0.9,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top 78%',
              end: 'top 18%',
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: stackRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="our-places" className="scroll-mt-28 bg-snow pt-12 pb-20 text-ink sm:pt-16 sm:pb-28 lg:pb-36">
      <div className="nomlyi-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="type-display text-predawn">
              Three connected hillside spaces in{' '}
              <span className="editorial-accent">Dharamshala.</span>
            </h2>
            <p className="type-lead prose-measure mt-4 text-ink/76">
              Move naturally between Patedor above Naddi, village-close Bhagsu, and our pine-lined
              coworking café on Lower Dharamkot Road.
            </p>
          </div>

          <Link
            to="/spaces"
            className="link-underline self-start text-[15px] font-semibold text-predawn lg:self-end"
          >
            <span>Explore all spaces</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div ref={stackRef} className="mt-12 space-y-8 pb-4 sm:space-y-12">
          {SPACES_DATA.map((space, index) => {
            const isDark = index === 2;
            return (
              <article
                key={space.slug}
                data-place-card
                className={cn(
                  'rounded-[var(--radius-lg)] p-6 sm:p-8 lg:p-10 will-change-transform',
                  index === 0 && 'lg:sticky lg:top-[108px]',
                  index === 1 && 'lg:sticky lg:top-[130px]',
                  isDark
                    ? 'surface-predawn border border-[var(--glass-border)] shadow-[var(--shadow-lg)]'
                    : 'card-snow shadow-[var(--shadow-md)]'
                )}
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Arch-top photography */}
                  <div className={cn('lg:col-span-5', index === 1 && 'lg:order-2')}>
                    <div className="nomlyi-photo-frame crop-arch aspect-[4/3] w-full shadow-[var(--shadow-sm)]">
                      <img
                        src={space.heroImage.src}
                        srcSet={space.heroImage.srcSet}
                        sizes="(min-width: 1024px) 480px, 92vw"
                        alt={space.heroImage.alt}
                        width={space.heroImage.width}
                        height={space.heroImage.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="alpenglow-photo h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Narrative, ridge position SVG, and actions */}
                  <div className={cn('lg:col-span-7', index === 1 && 'lg:order-1')}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={cn(
                          'text-[13px] font-semibold tracking-[0.01em]',
                          isDark ? 'text-gold' : 'text-twilight'
                        )}
                      >
                        {space.area} · {space.elevation}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {space.services.map((service) => (
                          <span
                            key={service}
                            className={cn(
                              'rounded-full px-2.5 py-0.5 text-[12px] font-semibold',
                              isDark
                                ? 'border border-white/20 bg-white/10 text-paper/90'
                                : 'border border-haze bg-snow text-ink/78'
                            )}
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3
                      className={cn(
                        'type-section mt-3',
                        isDark ? 'text-paper' : 'text-predawn'
                      )}
                    >
                      {space.name}
                    </h3>

                    <p
                      className={cn(
                        'type-lead mt-4',
                        isDark ? 'text-paper/92' : 'text-ink/88'
                      )}
                    >
                      {space.tagline}
                    </p>
                    <p
                      className={cn(
                        'prose-measure mt-3 text-[16px] leading-relaxed',
                        isDark ? 'text-paper/76' : 'text-ink/74'
                      )}
                    >
                      {space.summary}
                    </p>

                    {/* Alpenglow Ridge-line SVG marker */}
                    <div className="mt-6">
                      <svg
                        viewBox="0 0 360 40"
                        className="h-10 w-full max-w-sm"
                        role="img"
                        aria-label={`${space.name} position on the Dharamshala ridge`}
                      >
                        <path
                          d="M 4 32 Q 70 8, 145 20 T 275 16 T 356 29"
                          fill="none"
                          stroke={isDark ? '#FFD7A0' : '#2B4A8F'}
                          strokeWidth="1.5"
                          strokeDasharray="3 4"
                          opacity={isDark ? '0.55' : '0.45'}
                        />
                        <circle
                          cx={(space.ridgeX / 100) * 340 + 10}
                          cy={index === 0 ? 15 : index === 1 ? 19 : 22}
                          r="6"
                          fill="#FF7A3D"
                          stroke={isDark ? '#0B1B3F' : '#FFFFFF'}
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      <Button
                        to={`/contact?space=${encodeURIComponent(space.name)}`}
                        variant={isDark ? 'hero' : 'primary'}
                        size="sm"
                      >
                        Enquire
                        <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                      </Button>
                      <Link
                        to={`/spaces/${space.slug}`}
                        className={cn(
                          'inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold underline underline-offset-4',
                          isDark
                            ? 'text-gold decoration-gold/55 hover:decoration-gold'
                            : 'text-predawn decoration-coral/55 hover:decoration-coral'
                        )}
                      >
                        <span>Explore {space.name}</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
