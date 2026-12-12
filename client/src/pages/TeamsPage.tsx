import { NOMLYI_IMAGES } from '../assets/images/images';
import { MultiStepEnquiryStepper } from '../components/forms/MultiStepEnquiryStepper';
import { TEAM_USE_CASES } from '../data/nomlyiData';

export function TeamsPage() {
  const repeated = [...TEAM_USE_CASES, ...TEAM_USE_CASES];

  return (
    <div className="bg-snow text-ink">
      {/* Dark Predawn Hero */}
      <section className="surface-predawn pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="nomlyi-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="type-eyebrow text-gold">Teams & offsites</p>
            <h1 className="type-display mt-3 text-paper">
              Run focused offsites in the hills, away from{' '}
              <span className="editorial-accent text-gold">city hotels.</span>
            </h1>
            <p className="type-lead prose-measure mt-5 text-paper/84">
              Hosted team offsites and mountain workations in Dharamshala for 4 to 24 people.
              Combine sunlit workrooms, dependable fibre internet, seasonal Kangra meals, and guided
              ridge walks around your team schedule.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="nomlyi-photo-frame aspect-[16/10] w-full rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]">
              <img
                src={NOMLYI_IMAGES.teamGathering.src}
                srcSet={NOMLYI_IMAGES.teamGathering.srcSet}
                sizes="(min-width: 1024px) 600px, 94vw"
                alt={NOMLYI_IMAGES.teamGathering.alt}
                width={NOMLYI_IMAGES.teamGathering.width}
                height={NOMLYI_IMAGES.teamGathering.height}
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Marquee (Right to Left) */}
      <div className="overflow-hidden border-b border-haze bg-paper py-4 select-none">
        <div className="animate-nomlyi-marquee items-center gap-8 pr-8 whitespace-nowrap">
          {repeated.map((u, idx) => (
            <span
              key={`${u}-${idx}`}
              className="inline-flex items-center gap-8 font-sans text-[17px] font-semibold tracking-[-0.01em] text-predawn/84"
            >
              <span>{u}</span>
              <span aria-hidden="true" className="text-coral">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Formats + Multi-Step Stepper */}
      <section className="py-20 sm:py-24">
        <div className="nomlyi-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="type-section text-predawn">How we host your team</h2>
            <div className="card-snow rounded-[var(--radius-md)] p-5">
              <h3 className="font-sans text-[18px] font-semibold text-predawn">
                1. Rooms & workrooms aligned
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/78">
                Stay across Patedor, Bhagsu, or vetted partner hill stays with dedicated strategy
                tables and backup power.
              </p>
            </div>
            <div className="card-snow rounded-[var(--radius-md)] p-5">
              <h3 className="font-sans text-[18px] font-semibold text-predawn">
                2. Food & rhythm handled
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/78">
                Morning coffee, fresh Kangra lunches, and long-table suppers so organizers spend
                time with their team instead of chasing logistics.
              </p>
            </div>
            <div className="card-snow rounded-[var(--radius-md)] p-5">
              <h3 className="font-sans text-[18px] font-semibold text-predawn">
                3. Optional mountain pauses
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/78">
                Guided cedar walks, sound baths, or open-air morning yoga tailored cleanly to your
                group energy.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MultiStepEnquiryStepper
              contextLabel="Teams & offsites"
              defaultDuration="3 to 5 days"
              defaultGroup="Small team (4 to 10)"
              heading="Shape your team offsite"
              subheading="Three short steps - our host reviews group size, room blocks, and dates before quoting."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
