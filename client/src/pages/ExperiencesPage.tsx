import { useState } from 'react';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { PhotoTrail } from '../components/ui/signature-effects';
import { LOCAL_FIELD_NOTES } from '../data/nomlyiData';
import { cn } from '../lib/utils';

const AREAS = [
  'All',
  'Dharamkot & Bhagsu',
  'McLeod Ganj & Dharamshala',
  'Bir-Billing',
  'Palampur & Kangra Valley',
] as const;

const INTERESTS = [
  'All',
  'Trails & outdoors',
  'Culture & everyday life',
  'Meditation & reflection',
] as const;

const TRAIL_PHOTOS = [
  NOMLYI_IMAGES.ridgeTrail,
  NOMLYI_IMAGES.heroHills,
  NOMLYI_IMAGES.patedorTerrace,
  NOMLYI_IMAGES.wellnessShala,
  NOMLYI_IMAGES.cafeTable,
  NOMLYI_IMAGES.dharamkotCafe,
];

export function ExperiencesPage() {
  const [area, setArea] = useState<(typeof AREAS)[number]>('All');
  const [interest, setInterest] = useState<(typeof INTERESTS)[number]>('All');

  const notes = LOCAL_FIELD_NOTES.filter((item) => {
    const areaOk = area === 'All' || item.area === area;
    const interestOk = interest === 'All' || item.interest === interest;
    return areaOk && interestOk;
  });

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-coral-ink">Kangra Valley field notes</p>
          <h1 className="type-display mt-3 text-predawn">
            Trail notes and slow mornings across{' '}
            <span className="editorial-accent">Kangra Valley.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Twelve curated Dharamshala trails, Tibetan craft studios, silent cedar meditation paths,
            and Kangra Valley excursions across Dharamkot, Bhagsu, Bir-Billing, and Palampur.
          </p>
        </div>

        {/* Interactive Photo Trail (desktop) / Tap-to-reveal gallery (touch) */}
        <div className="mt-12">
          <PhotoTrail
            images={TRAIL_PHOTOS}
            title="Postcards from the Dhauladhar ridge"
            subtitle="Glide across this frame on desktop, or tap any thumbnail on touch devices, to preview moments along Satovari, Bhagsu, and Dharamkot trails."
          />
        </div>

        {/* Filter Controls */}
        <div className="mt-14 space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by area">
            {AREAS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setArea(a)}
                className={cn(
                  'min-h-[44px] rounded-[var(--radius-sm)] border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer',
                  area === a
                    ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                    : 'border-haze bg-paper text-ink/78 hover:border-twilight'
                )}
              >
                {a}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by interest">
            {INTERESTS.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setInterest(i)}
                className={cn(
                  'min-h-[44px] rounded-[var(--radius-sm)] border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer',
                  interest === i
                    ? 'border-coral bg-coral text-coral-on shadow-[var(--shadow-sm)]'
                    : 'border-haze bg-paper/85 text-ink/78 hover:border-coral/60'
                )}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        {/* Field Notes Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <article
              key={note.id}
              className="card-snow card-snow-hover flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6"
            >
              <div className="min-w-0">
                <div className="nomlyi-photo-frame mb-5 aspect-[16/10] w-full rounded-[var(--radius-md)]">
                  <img
                    src={note.image.src}
                    srcSet={note.image.srcSet}
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 92vw"
                    alt={note.image.alt}
                    width={note.image.width}
                    height={note.image.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="alpenglow-photo h-full w-full object-cover"
                  />
                </div>
                <p className="text-[13px] font-semibold text-twilight">
                  {note.area} · {note.duration}
                </p>
                <h2 className="type-h3-serif mt-2.5 text-predawn">{note.title}</h2>
                <p className="mt-1 text-[13px] font-semibold text-coral-ink">{note.interest}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/78">{note.summary}</p>
              </div>
              <p className="mt-5 border-t border-haze pt-3 text-[13px] leading-relaxed text-ink/68">
                <strong className="text-predawn">Host tip:</strong> {note.tip}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
