import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { MultiStepEnquiryStepper } from '../components/forms/MultiStepEnquiryStepper';
import { SPACES_DATA } from '../data/nomlyiData';
import { NOMLYI_FACTS } from '../lib/utils';

export function DestinationsPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-twilight">{NOMLYI_FACTS.footerLine}</p>
          <h1 className="type-display mt-3 text-predawn">
            Rooted in Dharamshala, growing with{' '}
            <span className="editorial-accent">partner hills.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Three active Nomlyi spaces in Himachal Pradesh alongside 10+ vetted partner spaces that
            extend coliving, studios, and wellness as our footprint grows carefully across India.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SPACES_DATA.map((space) => (
            <article
              key={space.slug}
              className="card-snow card-snow-hover flex flex-col justify-between rounded-[var(--radius-lg)] p-6"
            >
              <div className="min-w-0">
                <div className="nomlyi-photo-frame aspect-[4/3] w-full rounded-[var(--radius-md)]">
                  <img
                    src={space.heroImage.src}
                    srcSet={space.heroImage.srcSet}
                    sizes="(min-width: 768px) 380px, 94vw"
                    alt={space.heroImage.alt}
                    width={space.heroImage.width}
                    height={space.heroImage.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="alpenglow-photo h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[13px] font-semibold text-twilight">{space.area}</p>
                <h2 className="type-h3-serif mt-1 text-predawn">{space.name}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/78">{space.summary}</p>
              </div>
              <Link
                to={`/spaces/${space.slug}`}
                className="link-underline mt-5 self-start text-[15px] font-semibold text-predawn"
              >
                <span>Explore {space.name}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="surface-predawn rounded-[var(--radius-lg)] p-7 shadow-[var(--shadow-md)] sm:p-9 lg:col-span-5">
            <div className="nomlyi-photo-frame mb-6 aspect-[16/9] w-full rounded-[var(--radius-md)]">
              <img
                src={NOMLYI_IMAGES.destinationsValley.src}
                srcSet={NOMLYI_IMAGES.destinationsValley.srcSet}
                sizes="(min-width: 1024px) 440px, 92vw"
                alt={NOMLYI_IMAGES.destinationsValley.alt}
                width={NOMLYI_IMAGES.destinationsValley.width}
                height={NOMLYI_IMAGES.destinationsValley.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
            <p className="type-eyebrow text-gold">10+ partner spaces</p>
            <h2 className="type-section mt-2 text-paper">
              Growing slowly, never rushing the land.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-paper/82">
              Alongside Patedor (Naddi), Bhagsu, and Lower Dharamkot Road, our 10+ partner spaces
              connect independent hill homes, quiet studios, and wellness sanctuaries across
              Himachal and upcoming Indian hubs. Every partner stay is confirmed by our host desk.
            </p>
          </div>

          <div className="lg:col-span-7">
            <MultiStepEnquiryStepper
              contextLabel="Destinations"
              defaultDuration="1 to 2 weeks"
              defaultGroup="Solo"
              heading="Ask about Dharamshala or partner destinations"
              subheading="Share where you want to base yourself and our host will match you with the right space."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
