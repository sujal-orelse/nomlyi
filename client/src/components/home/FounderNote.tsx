import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../../assets/images/images';
import { NOMLYI_FACTS } from '../../lib/utils';

export function FounderNote() {
  const portrait = NOMLYI_IMAGES.founderJayant;

  return (
    <section aria-label="Note from the founder" className="bg-snow py-16 sm:py-24">
      <div className="nomlyi-container">
        <div className="card-snow grid grid-cols-1 items-center gap-10 rounded-[var(--radius-lg)] p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
          <div className="lg:col-span-5">
            <div className="nomlyi-photo-frame crop-arch aspect-square w-full shadow-[var(--shadow-md)]">
              <img
                src={portrait.src}
                srcSet={portrait.srcSet}
                sizes="(min-width: 1024px) 460px, 92vw"
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-[13px] font-medium text-ink/68">
              {NOMLYI_FACTS.founder} · Founder, Nomlyi
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="type-eyebrow text-twilight">A note from founder Jayant Mishra</p>
            <h2 className="type-section mt-3 text-predawn">
              Why we built a home for life beyond{' '}
              <span className="editorial-accent">short weekends.</span>
            </h2>
            <p className="prose-measure mt-5 text-[17px] leading-relaxed text-ink/82">
              After years shaping flexible workspaces, wellness communities, and consumer brands,
              one insight stood out clearly: people think most clearly and recover deeply when daily
              architecture honours natural light, reliable connectivity, nourishing meals, and
              walkable hillside trails.
            </p>
            <p className="prose-measure mt-4 text-[17px] leading-relaxed text-ink/82">
              We built Nomlyi across three close-knit locations in Dharamshala with personal host
              guidance instead of impersonal self-check-in counters.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-haze pt-5">
              <div>
                <p className="font-sans text-[17px] font-semibold text-predawn">
                  {NOMLYI_FACTS.founder}
                </p>
                <p className="text-[13px] text-ink/68">Founder, Nomlyi, Intentional Living</p>
              </div>
              <Link to="/about" className="link-underline text-[15px] font-semibold text-predawn">
                <span>Read our story & team</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
