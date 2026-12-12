import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { NomlyiImageAsset } from '../../assets/images/images';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { cn } from '../../lib/utils';

/* --------------------------------------------------------------------------
 * 1. Flat Card Wrapper (3D tilt omitted per design-taste-frontend)
 * -------------------------------------------------------------------------- */
export function TiltedCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  return <div className={className}>{children}</div>;
}

/* --------------------------------------------------------------------------
 * 2. Static Editorial Text Pass-Through
 * -------------------------------------------------------------------------- */
export function FollowText({
  text,
  className,
  as: Tag = 'div',
  ariaHidden = false,
}: {
  text: string;
  className?: string;
  as?: 'div' | 'h2' | 'span';
  ariaHidden?: boolean;
}) {
  return (
    <Tag aria-hidden={ariaHidden || undefined} className={cn('inline-block', className)}>
      {text}
    </Tag>
  );
}

/* --------------------------------------------------------------------------
 * 3. Smooth Scroll-Triggered Number Count-Up Ticker (tabular-nums, zero CLS)
 * -------------------------------------------------------------------------- */
export function NumberTicker({
  value,
  suffix = '',
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.textContent = `${value}${suffix}`;
      return;
    }

    el.textContent = `0${suffix}`;
    const counter = { val: 0 };
    let tween: gsap.core.Tween | null = null;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        obs.disconnect();
        tween = gsap.to(counter, {
          val: value,
          duration: 1.1,
          ease: EASE_OUT_EXPO,
          onUpdate: () => {
            if (numRef.current) {
              numRef.current.textContent = `${Math.round(counter.val)}${suffix}`;
            }
          },
          onComplete: () => {
            if (numRef.current) {
              numRef.current.textContent = `${value}${suffix}`;
            }
          },
        });
      },
      { threshold: 0.25 }
    );

    obs.observe(el);

    return () => {
      obs.disconnect();
      tween?.kill();
    };
  }, [value, suffix, reducedMotion]);

  return (
    <span ref={numRef} className={cn('inline-block tabular-nums', className)}>
      {value}
      {suffix}
    </span>
  );
}

/* --------------------------------------------------------------------------
 * 4. PhotoTrail (cursor trail on desktop, tap-reveal on touch)
 * -------------------------------------------------------------------------- */
interface TrailStamp {
  id: number;
  x: number;
  y: number;
  rotate: number;
  image: NomlyiImageAsset;
}

export function PhotoTrail({
  images,
  title,
  subtitle,
  className,
}: {
  images: NomlyiImageAsset[];
  title: string;
  subtitle: string;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const enableTrail = finePointer && !reducedMotion;

  const [stamps, setStamps] = useState<TrailStamp[]>([]);
  const [activeTapIdx, setActiveTapIdx] = useState(0);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const counterRef = useRef(0);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enableTrail || images.length === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);
    if (dist < 95) return;

    lastPosRef.current = { x, y };
    const id = ++counterRef.current;
    const img = images[id % images.length];
    const rotate = ((id % 5) - 2) * 3.5;

    setStamps((prev) => [...prev.slice(-4), { id, x, y, rotate, image: img }]);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => enableTrail && setStamps([])}
      className={cn(
        'surface-predawn relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--glass-border)] p-6 shadow-[var(--shadow-lg)] sm:p-10',
        enableTrail ? 'min-h-[380px] cursor-crosshair' : '',
        className
      )}
    >
      <div className="relative z-20 max-w-xl">
        <p className="text-[13px] font-semibold tracking-[0.01em] text-gold">
          {enableTrail ? 'Move your cursor across this frame' : 'Tap a postcard to preview'}
        </p>
        <h2 className="type-section mt-2 text-paper">{title}</h2>
        <p className="mt-3 text-[16px] leading-relaxed text-paper/80">{subtitle}</p>
      </div>

      {enableTrail ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {stamps.map((stamp) => (
            <figure
              key={stamp.id}
              style={{
                left: stamp.x - 95,
                top: stamp.y - 68,
                transform: `rotate(${stamp.rotate}deg)`,
              }}
              className="nomlyi-stamp-in absolute w-[190px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--glass-border)] bg-predawn shadow-[var(--shadow-lg)]"
            >
              <img
                src={stamp.image.src}
                srcSet={stamp.image.srcSet}
                sizes="190px"
                alt={stamp.image.alt}
                width={stamp.image.width}
                height={stamp.image.height}
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          ))}
        </div>
      ) : (
        <div className="relative z-20 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] bg-twilight/25 sm:col-span-8">
            <img
              src={images[activeTapIdx]?.src}
              srcSet={images[activeTapIdx]?.srcSet}
              sizes="(min-width: 640px) 60vw, 94vw"
              alt={images[activeTapIdx]?.alt ?? ''}
              width={images[activeTapIdx]?.width ?? 800}
              height={images[activeTapIdx]?.height ?? 600}
              decoding="async"
              referrerPolicy="no-referrer"
              className="alpenglow-photo h-full w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-2 sm:col-span-4 sm:grid-cols-2">
            {images.slice(0, 6).map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveTapIdx(idx)}
                aria-label={`Reveal photo ${idx + 1}: ${img.alt}`}
                className={cn(
                  'min-h-[54px] overflow-hidden rounded-[var(--radius-sm)] border transition-[border-color,opacity,transform] duration-150 active:scale-[0.97] cursor-pointer',
                  activeTapIdx === idx
                    ? 'border-coral ring-2 ring-coral/60'
                    : 'border-paper/20 opacity-75 hover:opacity-100'
                )}
              >
                <img
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes="120px"
                  alt=""
                  width={img.width}
                  height={img.height}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 5. PondRippleStage (calm Wellness hero CSS ripple layer)
 * -------------------------------------------------------------------------- */
export function PondRippleStage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const lastRippleAt = useRef(0);

  const spawnRipple = (clientX: number, clientY: number, target: HTMLDivElement) => {
    if (reducedMotion || !finePointer) return;
    const now = performance.now();
    if (now - lastRippleAt.current < 320) return;
    lastRippleAt.current = now;
    const rect = target.getBoundingClientRect();
    const id = Math.round(now);
    setRipples((prev) => [...prev.slice(-3), { id, x: clientX - rect.left, y: clientY - rect.top }]);
  };

  return (
    <div
      onMouseMove={(e) => spawnRipple(e.clientX, e.clientY, e.currentTarget)}
      className={cn('relative overflow-hidden', className)}
    >
      {!reducedMotion && finePointer && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {ripples.map((r) => (
            <span
              key={r.id}
              style={{ left: r.x - 70, top: r.y - 70 }}
              className="nomlyi-pond-ripple absolute h-[140px] w-[140px] rounded-full border border-ember/55"
            />
          ))}
        </div>
      )}
      <div className="relative z-20">{children}</div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 6. BookFlipReader (About page interactive chapter notebook with GSAP fade)
 * -------------------------------------------------------------------------- */
export interface StoryChapter {
  chapter: string;
  title: string;
  excerpt: string;
  footnote: string;
}

export function BookFlipReader({ chapters }: { chapters: StoryChapter[] }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const chapterRef = useRef<HTMLDivElement>(null);
  const active = chapters[index];

  useGSAP(
    () => {
      if (reducedMotion || !chapterRef.current) return;
      gsap.fromTo(
        chapterRef.current,
        { opacity: 0.25, x: 10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.28,
          ease: EASE_OUT_EXPO,
          clearProps: 'opacity,transform',
        }
      );
    },
    { dependencies: [index, reducedMotion] }
  );

  const prev = () => setIndex((i) => (i === 0 ? chapters.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === chapters.length - 1 ? 0 : i + 1));

  return (
    <div className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-haze pb-4">
        <p className="text-[13px] font-semibold tracking-[0.01em] text-twilight">
          Field journal · {active.chapter}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous chapter"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-haze bg-snow text-ink transition-[border-color,transform] duration-150 hover:border-twilight active:scale-[0.97] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <span className="min-w-[54px] text-center text-[13px] font-semibold tabular-nums text-ink/68">
            {index + 1} / {chapters.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next chapter"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-haze bg-snow text-ink transition-[border-color,transform] duration-150 hover:border-twilight active:scale-[0.97] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div className="mt-6 min-h-[190px]">
        <div ref={chapterRef} key={active.chapter}>
          <h3 className="type-h3-serif text-predawn">{active.title}</h3>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/82">{active.excerpt}</p>
          <p className="mt-5 text-[14px] font-semibold italic text-twilight">{active.footnote}</p>
        </div>
      </div>
    </div>
  );
}
