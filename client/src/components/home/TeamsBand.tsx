import { ArrowRight } from 'lucide-react';
import { NOMLYI_IMAGES } from '../../assets/images/images';
import { TEAM_USE_CASES } from '../../data/nomlyiData';
import { Button } from '../ui/Button';

export function TeamsBand() {
  const repeatedCases = [...TEAM_USE_CASES, ...TEAM_USE_CASES];

  return (
    <section aria-label="Teams and offsites" className="bg-snow pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div className="nomlyi-container">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-predawn shadow-[var(--shadow-lg)]">
          {/* Full-bleed mountain team backdrop */}
          <div className="nomlyi-photo-frame aspect-[16/10] w-full sm:aspect-[21/9]">
            <img
              src={NOMLYI_IMAGES.teamGathering.src}
              srcSet={NOMLYI_IMAGES.teamGathering.srcSet}
              sizes="(min-width: 1280px) 1260px, 94vw"
              alt={NOMLYI_IMAGES.teamGathering.alt}
              width={NOMLYI_IMAGES.teamGathering.width}
              height={NOMLYI_IMAGES.teamGathering.height}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="alpenglow-photo h-full w-full object-cover"
            />
          </div>

          {/* Balanced overlapping 2-column content bar so zero right-side gap appears */}
          <div className="relative z-10 grid grid-cols-1 items-end gap-5 p-4 sm:p-8 lg:-mt-20 lg:grid-cols-12">
            <div className="rounded-[var(--radius-lg)] border border-haze bg-paper p-6 shadow-[var(--shadow-lg)] sm:p-8 lg:col-span-7">
              <p className="type-eyebrow text-coral-ink">Mountain offsites & workations</p>
              <h2 className="type-section mt-2 text-predawn">
                Move team thinking out of{' '}
                <span className="editorial-accent">glass boardrooms.</span>
              </h2>
              <p className="prose-measure mt-3 text-[16px] leading-relaxed text-ink/78">
                Host focused strategy sessions and team offsites for 4 to 24 people across
                Dharamshala with reliable fibre, mountain meals, and ridge trails instead of sterile
                conference rooms. Arranged directly by our host.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button to="/teams" variant="primary" size="md">
                  Plan a Dharamshala offsite
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Button>
              </div>
            </div>

            <div className="glass-alpenglow flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] p-5 text-paper lg:col-span-5">
              <div className="nomlyi-photo-frame aspect-[16/9] w-full rounded-[var(--radius-md)]">
                <img
                  src={NOMLYI_IMAGES.coworkMeeting.src}
                  srcSet={NOMLYI_IMAGES.coworkMeeting.srcSet}
                  sizes="(min-width: 1024px) 440px, 90vw"
                  alt={NOMLYI_IMAGES.coworkMeeting.alt}
                  width={NOMLYI_IMAGES.coworkMeeting.width}
                  height={NOMLYI_IMAGES.coworkMeeting.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="font-semibold text-gold">4 to 24 people · Hosted stays</span>
                <span className="text-paper/82">Rooms · Desks · Kitchen table</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Right-to-Left Marquee of use cases (pauses on hover, slows on reduced motion) */}
      <div className="mt-10 overflow-hidden border-y border-haze bg-paper/85 py-4 select-none">
        <div className="animate-nomlyi-marquee items-center gap-8 pr-8 whitespace-nowrap">
          {repeatedCases.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-8 font-sans text-[17px] font-semibold tracking-[-0.01em] text-predawn/86"
            >
              <span>{label}</span>
              <span aria-hidden="true" className="text-coral">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
