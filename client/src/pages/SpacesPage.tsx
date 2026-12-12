import { useState } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { SPACES_DATA, type SpaceProfile } from '../data/nomlyiData';
import { cn, NOMLYI_FACTS } from '../lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { Button } from '../components/ui/Button';
import { TiltedCard } from '../components/ui/signature-effects';

type ServiceFilterId =
  | 'all'
  | 'coliving'
  | 'coworking'
  | 'cafe'
  | 'wellness'
  | 'day-pass'
  | 'weekly'
  | 'sabbatical'
  | 'teams'
  | 'partners';

type AreaFilterId = 'all' | SpaceProfile['slug'];

const SERVICE_FILTERS: Array<{ id: ServiceFilterId; label: string }> = [
  { id: 'all', label: 'All spaces' },
  { id: 'coliving', label: 'Coliving stays' },
  { id: 'coworking', label: 'Coworking desks' },
  { id: 'cafe', label: 'Mountain cafés' },
  { id: 'wellness', label: 'Wellness & shala' },
  { id: 'day-pass', label: 'Day passes' },
  { id: 'weekly', label: 'Weekly stays' },
  { id: 'sabbatical', label: 'Sabbaticals (4–12w)' },
  { id: 'teams', label: 'Teams & offsites' },
  { id: 'partners', label: '10+ partner spaces' },
];

const AREA_FILTERS: Array<{ id: AreaFilterId; label: string }> = [
  { id: 'all', label: 'All hills' },
  { id: 'patedor', label: 'Naddi · Patedor' },
  { id: 'bhagsu', label: 'Bhagsu village' },
  { id: 'lower-dharamkot', label: 'Lower Dharamkot trail' },
];

function matchesService(space: SpaceProfile, service: ServiceFilterId): boolean {
  const servicesLower = space.services.map((s) => s.toLowerCase());
  switch (service) {
    case 'all':
      return true;
    case 'coliving':
      return servicesLower.some((s) => s.includes('coliving'));
    case 'coworking':
      return servicesLower.some((s) => s.includes('coworking'));
    case 'cafe':
      return servicesLower.some((s) => s.includes('café') || s.includes('cafe'));
    case 'wellness':
      return servicesLower.some((s) => s.includes('wellness'));
    case 'day-pass':
      return servicesLower.some((s) => s.includes('coworking') || s.includes('caf'));
    case 'weekly':
    case 'sabbatical':
    case 'teams':
      return space.slug === 'patedor' || space.slug === 'bhagsu';
    case 'partners':
      return false;
    default:
      return true;
  }
}

export function SpacesPage() {
  const [serviceFilter, setServiceFilter] = useState<ServiceFilterId>('all');
  const [areaFilter, setAreaFilter] = useState<AreaFilterId>('all');

  const isFiltered = serviceFilter !== 'all' || areaFilter !== 'all';

  const filtered = SPACES_DATA.filter((space) => {
    const areaMatch = areaFilter === 'all' || space.slug === areaFilter;
    const serviceMatch = matchesService(space, serviceFilter);
    return areaMatch && serviceMatch;
  });

  const showPartnerCard =
    serviceFilter === 'partners' ||
    serviceFilter === 'all' ||
    serviceFilter === 'teams' ||
    serviceFilter === 'sabbatical' ||
    filtered.length === 1;

  const resetFilters = () => {
    setServiceFilter('all');
    setAreaFilter('all');
  };

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-3xl">
          <p className="type-eyebrow text-twilight">Rooted in the Dharamshala hills</p>
          <h1 className="type-display mt-3 text-predawn">
            Three Dharamshala spaces, one thoughtful{' '}
            <span className="editorial-accent">hillside network.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Compare Patedor in Naddi, our house in Bhagsu village, and our coworking café on Lower
            Dharamkot Road — supported by 10+ vetted partner spaces across Himachal.
          </p>
        </div>

        {/* Full-width Alpenglow Multi-Option Filter Bar */}
        <section
          aria-label="Filter Nomlyi spaces"
          className="card-snow mt-10 rounded-[var(--radius-lg)] p-4 sm:p-6"
        >
          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-twilight">
                Filter by space or stay rhythm
              </p>
              <div
                role="group"
                aria-label="Filter spaces by service or rhythm"
                className="flex flex-wrap items-center gap-2"
              >
                {SERVICE_FILTERS.map((item) => {
                  const active = serviceFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setServiceFilter(item.id)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex min-h-[44px] items-center rounded-[var(--radius-pill)] border px-4 py-2 text-[14px] font-semibold transition-colors cursor-pointer',
                        active
                          ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                          : 'border-haze bg-snow/70 text-ink/82 hover:border-twilight/40 hover:bg-snow hover:text-predawn'
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-haze pt-4 lg:flex-row lg:items-center">
              <div
                role="group"
                aria-label="Filter by hillside area"
                className="flex flex-wrap items-center gap-2"
              >
                <span className="mr-1 text-[12px] font-semibold tracking-[0.06em] uppercase text-ink/60">
                  Hillside:
                </span>
                {AREA_FILTERS.map((area) => {
                  const active = areaFilter === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setAreaFilter(area.id)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex min-h-[44px] items-center rounded-[var(--radius-pill)] border px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer',
                        active
                          ? 'border-coral bg-coral text-[#1A0F08] shadow-[var(--shadow-sm)]'
                          : 'border-haze bg-paper text-ink/78 hover:border-twilight/40 hover:text-predawn'
                      )}
                    >
                      {area.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <p aria-live="polite" className="text-[13px] font-semibold text-twilight">
                  {serviceFilter === 'partners'
                    ? 'Highlighting 10+ partner spaces across the hills'
                    : `Showing ${filtered.length} of ${SPACES_DATA.length} core hill spaces`}
                </p>
                {isFiltered ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-pill)] border border-haze bg-snow px-3.5 py-2 text-[13px] font-semibold text-predawn transition-colors hover:border-coral hover:text-coral-ink cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Reset
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {filtered.map((space, idx) => {
            const isHeroSpan = idx === 0 && (filtered.length > 1 || showPartnerCard);
            return (
              <TiltedCard
                key={space.slug}
                className={cn(
                  isHeroSpan
                    ? 'lg:col-span-7'
                    : filtered.length === 1 && !showPartnerCard
                      ? 'lg:col-span-12'
                      : 'lg:col-span-5'
                )}
              >
                <article className="card-snow card-snow-hover flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-8">
                  <div className="min-w-0">
                    <div
                      className={cn(
                        'nomlyi-photo-frame w-full',
                        idx === 0
                          ? 'aspect-[16/10] rounded-[var(--radius-md)]'
                          : idx === 1
                            ? 'crop-arch aspect-[4/3]'
                            : 'aspect-[16/11] rounded-[var(--radius-md)]'
                      )}
                    >
                      <img
                        src={space.heroImage.src}
                        srcSet={space.heroImage.srcSet}
                        sizes="(min-width: 1024px) 680px, 94vw"
                        alt={space.heroImage.alt}
                        width={space.heroImage.width}
                        height={space.heroImage.height}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="alpenglow-photo h-full w-full object-cover"
                      />
                    </div>

                    <p className="mt-5 text-[13px] font-semibold text-twilight">
                      {space.area} · {space.elevation}
                    </p>
                    <h2 className="type-section mt-2 text-predawn">{space.name}</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {space.services.map((service) => (
                        <span
                          key={service}
                          className="rounded-[var(--radius-pill)] border border-haze bg-snow px-3 py-1 text-[12px] font-semibold text-coral-ink"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                    <p className="type-lead mt-4 text-ink/88">{space.tagline}</p>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink/76">
                      {space.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-haze pt-5">
                    <Button to={`/spaces/${space.slug}`} variant="primary" size="sm">
                      Explore {space.name}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </Button>
                    <Link
                      to={`/contact?space=${encodeURIComponent(space.name)}`}
                      className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-predawn"
                    >
                      <span>Enquire directly</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              </TiltedCard>
            );
          })}

          {filtered.length === 0 && serviceFilter !== 'partners' ? (
            <div className="card-snow lg:col-span-12 rounded-[var(--radius-lg)] p-8 sm:p-10">
              <p className="type-eyebrow text-twilight">No direct core match for this pair</p>
              <h2 className="type-h3-serif mt-2 text-predawn">
                Pair neighbouring spaces across the ridge.
              </h2>
              <p className="prose-measure mt-3 text-[15px] leading-relaxed text-ink/78">
                Lower Dharamkot Road is our coworking café along the pine trail; rooms and
                on-site shala sessions are hosted minutes away at Patedor, Bhagsu, or through our
                10+ partner spaces.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="button" onClick={resetFilters} variant="primary" size="sm">
                  <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
                  Show all spaces
                </Button>
                <Link
                  to="/contact?interest=Custom%20Hills%20Stay"
                  className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-predawn"
                >
                  <span>Ask our host to combine spaces</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          ) : null}

          {showPartnerCard ? (
            <TiltedCard
              className={cn(
                filtered.length === 0 || filtered.length === 2
                  ? 'lg:col-span-12'
                  : filtered.length === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-7'
              )}
            >
              <article className="surface-predawn flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-paper/14 p-6 text-paper shadow-[var(--shadow-lg)] sm:p-8">
                <div className="min-w-0">
                  <div className="nomlyi-photo-frame aspect-[16/9] w-full rounded-[var(--radius-md)]">
                    <img
                      src={NOMLYI_IMAGES.destinationsValley.src}
                      srcSet={NOMLYI_IMAGES.destinationsValley.srcSet}
                      sizes="(min-width: 1024px) 680px, 94vw"
                      alt={NOMLYI_IMAGES.destinationsValley.alt}
                      width={NOMLYI_IMAGES.destinationsValley.width}
                      height={NOMLYI_IMAGES.destinationsValley.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="alpenglow-photo h-full w-full object-cover"
                    />
                  </div>

                  <p className="mt-5 text-[13px] font-semibold text-gold">
                    Dharamshala hills network · Host-curated
                  </p>
                  <h2 className="type-section mt-2 text-paper">
                    10+ Partner <span className="italic text-gold">Spaces</span>
                  </h2>
                  <p className="type-lead mt-4 text-paper/86">
                    Extended rooms, quiet cottages, shala halls, and overflow offsite capacity
                    matched personally by our host.
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-paper/74">
                    When you travel for a sabbatical, a multi-person leadership retreat, or prefer
                    private partner stays paired with our desks and cafés, our host coordinates the
                    full combination before you confirm.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-paper/14 pt-5">
                  <Button to="/contact?interest=Partner%20Spaces" variant="primary" size="sm">
                    Enquire for custom fit
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </Button>
                  <Link
                    to="/partners"
                    className="link-underline inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-gold"
                  >
                    <span>Partner & host network</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </article>
            </TiltedCard>
          ) : null}
        </div>

        {/* Comparison Table */}
        <section className="card-snow mt-16 rounded-[var(--radius-lg)] p-6 sm:p-9">
          <h2 className="type-h3-serif text-predawn">Compare spaces at a glance</h2>
          <p className="mt-2 text-[15px] text-ink/74">{NOMLYI_FACTS.bookingNote}</p>

          <div
            tabIndex={0}
            role="region"
            aria-label="Compare spaces at a glance"
            className="mt-6 overflow-x-auto"
          >
            <table className="w-full min-w-[600px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-haze text-[13px] font-semibold text-twilight">
                  <th className="py-3 pr-4">Location</th>
                  <th className="py-3 pr-4">Neighbourhood</th>
                  <th className="py-3 pr-4">Coliving</th>
                  <th className="py-3 pr-4">Coworking</th>
                  <th className="py-3 pr-4">Café</th>
                  <th className="py-3">Wellness</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-haze">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">
                    <Link
                      to="/spaces/patedor"
                      className="inline-flex min-h-[44px] items-center text-predawn hover:text-coral-ink"
                    >
                      Patedor
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-ink/76">Satovari Road, Naddi</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 text-ink/82">On-site & partners</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">
                    <Link
                      to="/spaces/bhagsu"
                      className="inline-flex min-h-[44px] items-center text-predawn hover:text-coral-ink"
                    >
                      Bhagsu
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-ink/76">Bhagsunag, Dharamshala Hills</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 text-ink/82">Partner network</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold">
                    <Link
                      to="/spaces/lower-dharamkot"
                      className="inline-flex min-h-[44px] items-center text-predawn hover:text-coral-ink"
                    >
                      Lower Dharamkot Road
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-ink/76">Dharamkot Road, Bhagsu</td>
                  <td className="py-3.5 pr-4 text-ink/68">Via partner</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 pr-4 font-semibold text-twilight">Yes</td>
                  <td className="py-3.5 text-ink/82">Partner network</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Questions Accordion */}
        <section className="mt-16 max-w-3xl">
          <h2 className="type-section text-predawn">Before you write to our host</h2>
          <Accordion type="single" collapsible className="mt-6">
            <AccordionItem value="booking">
              <AccordionTrigger>How does enquiry-based booking work at Nomlyi?</AccordionTrigger>
              <AccordionContent>
                Every booking at Nomlyi is confirmed personally rather than through instant checkout.
                Share your dates, preferred space, and stay length, and your host replies directly
                with availability, workspace inclusions, and transparent pricing before you confirm.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="switching">
              <AccordionTrigger>Can I stay at Patedor or Bhagsu and work at Lower Dharamkot Road?</AccordionTrigger>
              <AccordionContent>
                Yes. Patedor (Satovari Road, Naddi), Bhagsu, and Lower Dharamkot Road connect within
                one Dharamshala hills neighbourhood, so weekly and sabbatical guests regularly pair
                quiet coliving rooms at Patedor or Bhagsu with desk hours and coffee at Lower
                Dharamkot Road.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="partners">
              <AccordionTrigger>How do the 10+ partner spaces work?</AccordionTrigger>
              <AccordionContent>
                When you book a multi-week sabbatical, team offsite for 4 to 24 people, or quiet
                private cottage stay, our host coordinates vetted partner rooms, shalas, and desks
                across Dharamshala and partner regions alongside Nomlyi's three core hill spaces.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  );
}
