import { ArrowRight } from 'lucide-react';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { Button } from '../components/ui/Button';
import { PhotoTrail } from '../components/ui/signature-effects';

const CIRCLES = [
  {
    name: 'Builders & writers',
    rhythm: 'Quiet weekday mornings at Lower Dharamkot Road & Patedor',
    note: 'Independent engineers, designers, founders, and authors keeping steady shipping hours side by side.',
  },
  {
    name: 'First-light walkers',
    rhythm: 'Early cedar loops toward Naddi, Satovari, and Bhagsunag',
    note: 'No pace pressure or fitness trackers required - just mountain air before the workday starts.',
  },
  {
    name: 'Long-table suppers',
    rhythm: 'Weekly seasonal Kangra kitchen dinners',
    note: 'Small 10 to 14 seat tables where solo guests and returning regulars share honest conversation.',
  },
  {
    name: 'Stillness & reading',
    rhythm: 'Evening sound baths, tea pauses, and silent porch hours',
    note: 'Respecting quiet company as much as lively discussion - nobody is pushed into forced networking.',
  },
];

const COMMUNITY_PHOTOS = [
  NOMLYI_IMAGES.courtyardOverview,
  NOMLYI_IMAGES.friendsGathering,
  NOMLYI_IMAGES.eventCurated,
  NOMLYI_IMAGES.teamGathering,
  NOMLYI_IMAGES.dharamkotCafe,
  NOMLYI_IMAGES.patedorTerrace,
];

export function CommunityPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-coral-ink">The Nomlyi circle</p>
          <h1 className="type-display mt-3 text-predawn">
            Quiet company, shared meals and{' '}
            <span className="editorial-accent">hillside belonging.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Life at Nomlyi across Naddi, Bhagsu, and Dharamkot balances shared seasonal meals and
            morning ridge walks with genuine respect for solo focus and quiet evenings.
          </p>
        </div>

        {/* Interactive Photo Trail / Tap-to-reveal community wall */}
        <div className="mt-12">
          <PhotoTrail
            images={COMMUNITY_PHOTOS}
            title="Moments across our three hill houses"
            subtitle="Shared pours, quiet morning terraces, and sunset conversations from Naddi to Dharamkot."
          />
        </div>

        {/* Circles */}
        <section className="mt-16">
          <h2 className="type-section text-predawn">Four quiet circles</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CIRCLES.map((circle) => (
              <article
                key={circle.name}
                className="card-snow card-snow-hover rounded-[var(--radius-lg)] p-6 sm:p-8"
              >
                <p className="text-[13px] font-semibold text-twilight">{circle.rhythm}</p>
                <h3 className="type-h3-serif mt-2 text-predawn">{circle.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/78">{circle.note}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Button to="/events" variant="primary" size="md">
            See this month's gatherings
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </Button>
          <Button to="/one" variant="outline" size="md">
            Explore Nomlyi One
          </Button>
        </div>
      </div>
    </div>
  );
}
