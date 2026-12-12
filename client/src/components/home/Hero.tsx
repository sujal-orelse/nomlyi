import { lazy, Suspense, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES, NOMLYI_VIDEOS } from '../../assets/images/images';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { saveEnquiry } from '../../lib/storage';
import { nomlyiToast } from '../../lib/toast';
import { NOMLYI_FACTS } from '../../lib/utils';
import { Button } from '../ui/Button';

const HeroMistCanvas = lazy(() => import('./HeroMistCanvas'));

export function Hero() {
  const reducedMotion = useReducedMotion();
  const fineDesktop = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const enableWebGLMist = fineDesktop && !reducedMotion;

  const sectionRef = useRef<HTMLElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const backdropMediaRef = useRef<HTMLDivElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLSpanElement[]>([]);

  // Docked frosted-glass "Find your place" state
  const [where, setWhere] = useState('Patedor (Naddi)');
  const [brings, setBrings] = useState('Coliving stay');
  const [when, setWhen] = useState('A few weeks');
  const [contactEmail, setContactEmail] = useState('');
  const [askEmail, setAskEmail] = useState(false);
  const [confirmedMsg, setConfirmedMsg] = useState<string | null>(null);
  const [error, setError] = useState('');

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (linesRef.current.length > 0) {
          gsap.fromTo(
            linesRef.current,
            { yPercent: 106, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.12,
              ease: EASE_OUT_EXPO,
              delay: 0.08,
              clearProps: 'opacity,transform',
            }
          );
        }

        if (backdropMediaRef.current) {
          gsap.fromTo(
            backdropMediaRef.current,
            { scale: 1.07 },
            { scale: 1, duration: 1.5, ease: EASE_OUT_EXPO, clearProps: 'transform' }
          );
        }

        if (mediaFrameRef.current && headlineWrapRef.current) {
          gsap.to(mediaFrameRef.current, {
            scale: 0.96,
            borderRadius: '32px',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });

          gsap.to(headlineWrapRef.current, {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const handleFindSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!askEmail) {
      setAskEmail(true);
      setError('');
      window.setTimeout(() => {
        document.getElementById('hero-email')?.focus();
      }, 40);
      return;
    }

    if (!contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      const msg = 'Enter a valid email so our host can reply directly.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }

    setError('');
    const record = saveEnquiry({
      name: 'Guest via Find Panel',
      email: contactEmail.trim(),
      phone: '',
      space: where,
      interest: brings,
      dates: when,
      type: brings.toLowerCase().includes('team')
        ? 'team'
        : brings.toLowerCase().includes('coworking')
          ? 'work'
          : 'stay',
      message: `Quick enquiry from hero Find panel (${where} · ${brings} · ${when}).`,
    });

    nomlyiToast.enquirySent(where, record.id);
    setConfirmedMsg(
      `Noted for ${where} (${brings}, ${when}) · Ref ${record.id}. Our host replies directly at ${contactEmail.trim()}.`
    );
    setAskEmail(false);
    setContactEmail('');
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent"
      aria-label="Nomlyi introduction"
    >
      <div
        ref={mediaFrameRef}
        data-dark-surface="true"
        className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-predawn text-paper will-change-transform"
      >
        {/* Pre-dawn Ridge Backdrop + Lazy Three.js Mist Layer (desktop only) */}
        <div className="absolute inset-0 overflow-hidden">
          <div ref={backdropMediaRef} className="h-full w-full will-change-transform">
            {!enableWebGLMist ? (
              <img
                src={NOMLYI_IMAGES.heroHills.src}
                srcSet={NOMLYI_IMAGES.heroHills.srcSet}
                sizes="100vw"
                alt={NOMLYI_IMAGES.heroHills.alt}
                width={1376}
                height={768}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover object-center"
              />
            ) : (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={NOMLYI_VIDEOS.heroHillsLoop.poster}
                aria-label={NOMLYI_VIDEOS.heroHillsLoop.label}
                className="alpenglow-photo h-full w-full object-cover object-center"
              >
                <source src={NOMLYI_VIDEOS.heroHillsLoop.src} type="video/mp4" />
              </video>
            )}
          </div>

          {/* Pre-dawn indigo bottom-left scrim for crisp WCAG AA readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(16deg, rgba(11,27,63,0.92) 0%, rgba(11,27,63,0.68) 44%, rgba(43,74,143,0.34) 76%, rgba(11,27,63,0.58) 100%)',
            }}
          />

          {/* Single lightweight Three.js shader mist moment (desktop only, lazy loaded) */}
          {enableWebGLMist && (
            <Suspense fallback={null}>
              <HeroMistCanvas />
            </Suspense>
          )}
        </div>

        {/* Fixed Frosted Header spacer */}
        <div className="h-[88px] shrink-0" aria-hidden="true" />

        {/* Alpenglow Editorial Headline & Single Supporting Sentence */}
        <div
          ref={headlineWrapRef}
          className="nomlyi-container relative z-10 pt-6 pb-8 will-change-transform sm:pt-12"
        >
          <p className="type-eyebrow text-gold">
            Premium Coliving, Coworking &amp; Wellness · Himachal Pradesh
          </p>

          <h1 className="type-hero mt-4 max-w-5xl text-paper">
            <span className="block overflow-hidden pb-1.5">
              <span
                ref={(el) => {
                  if (el) linesRef.current[0] = el;
                }}
                className="block will-change-transform"
              >
                Live, work &amp; belong
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5">
              <span
                ref={(el) => {
                  if (el) linesRef.current[1] = el;
                }}
                className="block will-change-transform"
              >
                in the{' '}
                <span className="editorial-accent text-gold">mountains.</span>
              </span>
            </span>
          </h1>

          <p className="type-lead prose-measure mt-5 text-paper/90">
            Private coliving rooms, high-speed fibre coworking desks, specialty cafés and open-air
            wellness across Patedor (Naddi), Bhagsu and Lower Dharamkot Road in Dharamshala for
            stays from days to months.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button to="/contact" variant="hero" size="lg">
              Plan your stay
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
            <Link
              to="/spaces"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-paper/94 underline decoration-gold/65 underline-offset-8 transition-colors hover:text-gold hover:decoration-gold"
            >
              <span>Explore our 3 spaces</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Docked Frosted-Glass "Find your place" Panel */}
        <div className="nomlyi-container relative z-10 pb-6 sm:pb-8">
          <div className="glass-alpenglow rounded-[var(--radius-lg)] p-4 sm:p-5">
            {confirmedMsg ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                    <Check className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <p className="text-[15px] leading-relaxed text-paper">{confirmedMsg}</p>
                </div>
                <Button
                  variant="outlineLight"
                  size="sm"
                  magnetic={false}
                  onClick={() => setConfirmedMsg(null)}
                >
                  Edit enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleFindSubmit} noValidate>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
                  <div className="min-w-0 lg:col-span-3">
                    <label
                      htmlFor="hero-where"
                      className="block text-[13px] font-semibold tracking-[0.01em] text-gold"
                    >
                      Where
                    </label>
                    <select
                      id="hero-where"
                      value={where}
                      onChange={(e) => setWhere(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--glass-border)] bg-predawn/75 px-3 py-2 text-base sm:text-[15px] text-paper focus:border-coral focus:outline-none"
                    >
                      <option value="Patedor (Naddi)">Patedor (Satovari Rd, Naddi)</option>
                      <option value="Bhagsu">Bhagsu (Dharamshala Hills)</option>
                      <option value="Lower Dharamkot Road">Lower Dharamkot Road</option>
                      <option value="Any Dharamshala space">Open to host suggestion</option>
                    </select>
                  </div>

                  <div className="min-w-0 lg:col-span-3">
                    <label
                      htmlFor="hero-brings"
                      className="block text-[13px] font-semibold tracking-[0.01em] text-gold"
                    >
                      What brings you
                    </label>
                    <select
                      id="hero-brings"
                      value={brings}
                      onChange={(e) => setBrings(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--glass-border)] bg-predawn/75 px-3 py-2 text-base sm:text-[15px] text-paper focus:border-coral focus:outline-none"
                    >
                      <option value="Coliving stay">Coliving stay</option>
                      <option value="Coworking desk">Coworking desk</option>
                      <option value="Wellness & yoga">Wellness & yoga</option>
                      <option value="Sabbatical">Sabbatical</option>
                      <option value="Team offsite">Team offsite</option>
                    </select>
                  </div>

                  <div className="min-w-0 lg:col-span-3">
                    <label
                      htmlFor="hero-when"
                      className="block text-[13px] font-semibold tracking-[0.01em] text-gold"
                    >
                      When
                    </label>
                    <select
                      id="hero-when"
                      value={when}
                      onChange={(e) => setWhen(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--glass-border)] bg-predawn/75 px-3 py-2 text-base sm:text-[15px] text-paper focus:border-coral focus:outline-none"
                    >
                      <option value="A few hours">A few hours (drop-in)</option>
                      <option value="A few days">A few days</option>
                      <option value="A few weeks">A few weeks</option>
                      <option value="A few months">A few months</option>
                    </select>
                  </div>

                  <div className="lg:col-span-3">
                    <Button
                      type="submit"
                      variant="hero"
                      size="md"
                      magnetic={false}
                      className="w-full rounded-[var(--radius-sm)]"
                    >
                      {askEmail ? 'Confirm & send' : 'Send enquiry'}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </Button>
                  </div>
                </div>

                {askEmail && (
                  <div className="mt-3 flex flex-col gap-2 border-t border-white/16 pt-3 sm:flex-row sm:items-center">
                    <label htmlFor="hero-email" className="text-[13px] font-semibold text-gold">
                      Almost done · Email for our host reply *
                    </label>
                    <input
                      id="hero-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="min-h-[44px] flex-1 rounded-[var(--radius-sm)] border border-coral/75 bg-predawn/80 px-3.5 py-2 text-base sm:text-[15px] text-paper placeholder:text-paper/55 focus:border-coral focus:outline-none"
                    />
                  </div>
                )}

                {error && (
                  <p role="alert" aria-live="polite" className="mt-2 text-[13px] font-semibold text-gold">
                    {error}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-paper/82">
                  <span>{NOMLYI_FACTS.bookingNote}</span>
                  <a
                    href="#manifesto"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-paper/92 transition-colors hover:text-gold"
                  >
                    <span>Explore the ridge below</span>
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
