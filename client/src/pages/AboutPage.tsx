import { NOMLYI_IMAGES } from '../assets/images/images';
import { BookFlipReader, type StoryChapter } from '../components/ui/signature-effects';
import { LEADERSHIP_TEAM } from '../data/nomlyiData';
import { NOMLYI_FACTS } from '../lib/utils';

const STORY_CHAPTERS: StoryChapter[] = [
  {
    chapter: 'Chapter 1 · The question',
    title: 'Why do we reserve real living for 48-hour weekends?',
    excerpt:
      'Most cities split where you sleep, where you concentrate, where you step outdoors, and where you gather with friends. Nomlyi began in Naddi and Bhagsu by keeping all four along the same walkable mountain hillside.',
    footnote: 'Notes from our first winter in Naddi, Dharamshala.',
  },
  {
    chapter: 'Chapter 2 · Beginning in Himachal',
    title: 'Three grounded houses instead of a loud resort.',
    excerpt:
      'Rather than gating off a resort compound, we built around Patedor on Satovari Road, Bhagsu village, and Lower Dharamkot Road alongside local hosts, mountain kitchens, and independent wellness teachers.',
    footnote: '3 current locations · 10+ partner spaces.',
  },
  {
    chapter: 'Chapter 3 · Personal enquiry',
    title: 'Hospitality starts before you pack a bag.',
    excerpt:
      'Every Nomlyi stay or offsite begins with a real conversation. Our host confirms availability, room fit, Wi-Fi needs, and inclusions directly so your arrival feels calm from day one.',
    footnote: 'Stay. Work. Unwind. Belong.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow text-coral-ink">About Nomlyi</p>
            <h1 className="type-display mt-3 text-predawn">
              Designing slower mountain spaces for{' '}
              <span className="editorial-accent">intentional living.</span>
            </h1>
            <p className="type-lead prose-measure mt-4 text-ink/78">
              {NOMLYI_FACTS.footerLine} Founded by {NOMLYI_FACTS.founder} to unite hillside
              coliving, dependable remote work desks, slow cafés, and open-air wellness into one
              connected human rhythm.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="nomlyi-photo-frame crop-arch aspect-[16/10] w-full shadow-[var(--shadow-md)]">
              <img
                src={NOMLYI_IMAGES.spacesHero.src}
                srcSet={NOMLYI_IMAGES.spacesHero.srcSet}
                sizes="(min-width: 1024px) 460px, 94vw"
                alt={NOMLYI_IMAGES.spacesHero.alt}
                width={NOMLYI_IMAGES.spacesHero.width}
                height={NOMLYI_IMAGES.spacesHero.height}
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Chapter Reader */}
        <section className="mt-16">
          <BookFlipReader chapters={STORY_CHAPTERS} />
        </section>

        {/* Leadership & Advisors */}
        <section className="mt-16">
          <h2 className="type-section text-predawn">Founder & advisory circle</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((person, idx) => (
              <article
                key={person.name}
                className={
                  idx === 0
                    ? 'surface-predawn rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-md)] sm:p-8'
                    : 'card-snow rounded-[var(--radius-lg)] p-6 sm:p-8'
                }
              >
                {idx === 0 && (
                  <div className="mb-5 flex items-center gap-4">
                    <div className="nomlyi-photo-frame h-16 w-16 shrink-0 rounded-full border border-gold/45">
                      <img
                        src={NOMLYI_IMAGES.founderJayant.src}
                        srcSet={NOMLYI_IMAGES.founderJayant.srcSet}
                        sizes="64px"
                        alt={NOMLYI_IMAGES.founderJayant.alt}
                        width={NOMLYI_IMAGES.founderJayant.width}
                        height={NOMLYI_IMAGES.founderJayant.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="type-eyebrow text-gold">{person.role}</p>
                      <h3 className="type-h3-serif mt-0.5 text-paper">{person.name}</h3>
                    </div>
                  </div>
                )}
                {idx !== 0 && (
                  <>
                    <p className="type-eyebrow text-twilight">{person.role}</p>
                    <h3 className="type-h3-serif mt-2 text-predawn">{person.name}</h3>
                  </>
                )}
                <p
                  className={
                    idx === 0
                      ? 'mt-4 text-[15px] leading-relaxed text-paper/84'
                      : 'mt-4 text-[15px] leading-relaxed text-ink/78'
                  }
                >
                  {person.bio}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
