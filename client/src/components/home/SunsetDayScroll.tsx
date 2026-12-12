import { useState } from 'react';
import { NOMLYI_IMAGES, type NomlyiImageAsset } from '../../assets/images/images';
import { cn } from '../../lib/utils';

interface DayChapter {
  id: string;
  time: string;
  phase: string;
  title: string;
  detail: string;
  place: string;
  skyClass: string;
  textClass: string;
  accentClass: string;
  image: NomlyiImageAsset;
}

const DAY_CHAPTERS: DayChapter[] = [
  {
    id: 'morning',
    time: '07:15',
    phase: 'Sunrise mist',
    title: 'Ridge walk & crisp morning light',
    detail:
      'Walk the pine ridges above Naddi and Satovari while first light clears over the Dhauladhar snowline, then settle into fresh pour-over coffee before work begins.',
    place: 'Satovari & Naddi pine ridge',
    skyClass: 'from-[#E9EFF8] via-[#F5F8FC] to-[#FFFFFF]',
    textClass: 'text-ink',
    accentClass: 'text-coral-ink',
    image: NOMLYI_IMAGES.destinationsValley,
  },
  {
    id: 'workday',
    time: '10:30',
    phase: 'Clear daylight',
    title: 'Deep work beside open windows',
    detail:
      'Settle into solid timber desks beside tall mountain windows with dependable fibre connectivity, backup power, and quiet acoustic focus throughout your workday.',
    place: 'Patedor rooftop & Lower Dharamkot',
    skyClass: 'from-[#F5F8FC] via-[#FFFFFF] to-[#E6EEF9]',
    textClass: 'text-ink',
    accentClass: 'text-twilight',
    image: NOMLYI_IMAGES.coworkMeeting,
  },
  {
    id: 'golden',
    time: '17:15',
    phase: 'Golden hour',
    title: 'Open-air yoga & terrace stillness',
    detail:
      'Close the laptop as amber light washes across the valley. Unroll a mat on the stone terrace for guided yoga, breathwork, or quiet stillness facing the cedars.',
    place: 'Patedor mountain terrace',
    skyClass: 'from-[#2B4A8F] via-[#7C4D69] to-[#FF9A6B]',
    textClass: 'text-paper',
    accentClass: 'text-gold',
    image: NOMLYI_IMAGES.wellnessShala,
  },
  {
    id: 'evening',
    time: '20:00',
    phase: 'Alpine night',
    title: 'Shared supper & unhurried talk',
    detail:
      'Gather in the courtyard under soft evening lanterns for seasonal Kangra plates, acoustic notes, and unhurried conversation with fellow builders and travellers.',
    place: 'Bhagsu & Naddi courtyard',
    skyClass: 'from-[#0B1B3F] via-[#13295C] to-[#2B4A8F]',
    textClass: 'text-paper',
    accentClass: 'text-gold',
    image: NOMLYI_IMAGES.eventCurated,
  },
];

/**
 * "A day at Nomlyi" Interactive Alpenglow Story Showcase.
 * Renders a direct crisp featured frame plus all 4 real day-chapter visuals visible at once
 * in a clean gallery strip so nothing is ever hidden or clipped offscreen.
 */
export function SunsetDayScroll() {
  const [activeIndex, setActiveIndex] = useState(1);
  const current = DAY_CHAPTERS[activeIndex];
  const isDarkSky = activeIndex >= 2;

  return (
    <section
      aria-label="A day at Nomlyi"
      className={cn(
        'bg-gradient-to-br py-16 transition-colors duration-700 sm:py-24',
        current.skyClass,
        current.textClass
      )}
    >
      <div className="nomlyi-container">
        {/* Header + Time pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className={cn('type-eyebrow', current.accentClass)}>
              A day at Nomlyi · {current.phase}
            </p>
            <h2 className="type-display mt-3">
              Morning trails to{' '}
              <span className={cn('editorial-accent', isDarkSky ? 'text-gold' : 'text-coral-ink')}>
                shared dinner light.
              </span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Time of day moments at Nomlyi"
          >
            {DAY_CHAPTERS.map((chapter, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'min-h-[44px] rounded-[var(--radius-sm)] border px-3.5 py-2 text-[13px] font-semibold tabular-nums transition-colors cursor-pointer',
                    active
                      ? 'border-coral bg-coral text-coral-on shadow-[var(--shadow-sm)]'
                      : isDarkSky
                        ? 'border-white/25 bg-predawn/40 text-paper/86 hover:border-gold/70'
                        : 'border-haze bg-paper/90 text-ink/82 hover:border-twilight'
                  )}
                >
                  {chapter.time} · {chapter.phase}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Story Card (Selected Chapter) */}
        <div
          className={cn(
            'mt-10 grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] border p-5 sm:p-8 lg:grid-cols-12 lg:gap-10',
            isDarkSky
              ? 'border-[var(--glass-border)] bg-predawn/48 shadow-[var(--shadow-lg)] backdrop-blur-md'
              : 'border-haze bg-paper shadow-[var(--shadow-md)]'
          )}
        >
          <div className="lg:col-span-7">
            <div className="nomlyi-photo-frame aspect-[16/10] w-full rounded-[var(--radius-md)] shadow-[var(--shadow-sm)]">
              <img
                key={current.image.id}
                src={current.image.src}
                srcSet={current.image.srcSet}
                sizes="(min-width: 1024px) 680px, 94vw"
                alt={current.image.alt}
                width={current.image.width}
                height={current.image.height}
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className={cn('text-[13px] font-semibold tabular-nums', current.accentClass)}>
              {current.time} · {current.phase} · {current.place}
            </p>
            <h3 className={cn('type-section mt-3', isDarkSky ? 'text-paper' : 'text-predawn')}>
              {current.title}
            </h3>
            <p
              className={cn(
                'type-lead mt-4 leading-relaxed',
                isDarkSky ? 'text-paper/88' : 'text-ink/82'
              )}
            >
              {current.detail}
            </p>
          </div>
        </div>

        {/* All 4 Visual Moments Strip — always visible cleanly across desktop & mobile */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DAY_CHAPTERS.map((chapter, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'group flex flex-col overflow-hidden rounded-[var(--radius-md)] border p-3 text-left transition-[transform,border-color,box-shadow,background-color] duration-200 hover:-translate-y-0.5 cursor-pointer',
                  active
                    ? isDarkSky
                      ? 'border-gold bg-predawn/65 shadow-[var(--shadow-md)]'
                      : 'border-coral bg-paper shadow-[var(--shadow-md)]'
                    : isDarkSky
                      ? 'border-white/18 bg-predawn/35 hover:border-white/40'
                      : 'border-haze bg-paper/82 hover:border-twilight/45'
                )}
              >
                <div className="nomlyi-photo-frame aspect-[16/10] w-full rounded-[var(--radius-sm)]">
                  <img
                    src={chapter.image.src}
                    srcSet={chapter.image.srcSet}
                    sizes="(min-width: 1024px) 280px, 46vw"
                    alt={chapter.image.alt}
                    width={chapter.image.width}
                    height={chapter.image.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="alpenglow-photo h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3">
                  <p
                    className={cn(
                      'text-[12px] font-semibold tabular-nums',
                      active
                        ? isDarkSky
                          ? 'text-gold'
                          : 'text-coral-ink'
                        : isDarkSky
                          ? 'text-paper/70'
                          : 'text-twilight'
                    )}
                  >
                    {chapter.time} · {chapter.phase}
                  </p>
                  <p
                    className={cn(
                      'mt-1 font-sans text-[15px] font-semibold leading-snug',
                      isDarkSky ? 'text-paper' : 'text-predawn'
                    )}
                  >
                    {chapter.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
