import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { Button } from '../components/ui/Button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const STAY_MODES = {
  short: {
    label: 'Short break (3 to 6 nights)',
    summary: 'Step out of city noise for a long weekend or gentle mid-week reset in Bhagsu or Naddi.',
    inclusions: [
      'Private mountain-daylight room with cedar desk',
      'Fibre Wi-Fi and backup power for light calls',
      'Morning coffee access and local trail recommendations',
    ],
    bestBase: 'Bhagsu or Patedor',
  },
  weekly: {
    label: 'Weekly stay (1 to 3 weeks)',
    summary: 'Long enough to learn your morning trail, finish a creative sprint, and settle into shared tables.',
    inclusions: [
      'Dedicated coliving room plus full coworking desk access',
      'Weekly house rhythms, shared suppers, and optional yoga',
      'Flexible host support for local Kangra valley day trips',
    ],
    bestBase: 'Patedor (Naddi) or Bhagsu',
  },
  monthly: {
    label: 'Monthly chapter (4+ weeks)',
    summary: 'Build an unhurried seasonal routine in the hills with housing, workspace, and community woven together.',
    inclusions: [
      'Long-stay room arrangement with direct host confirmation',
      'Access across Patedor, Bhagsu, and Lower Dharamkot Road desks',
      'Nomlyi One participation journal and partner wellness network',
    ],
    bestBase: 'Patedor & Partner Network',
  },
} as const;

const ROOM_CARDS = [
  {
    name: 'Cedar Slope Cottage · Patedor',
    location: 'Satovari Road, Naddi, Dharamshala',
    note: 'Private coliving cottage suite on the quiet deodar hillside, featuring morning ridge daylight, a writing desk, and direct access to the open-air yoga terrace.',
    image: NOMLYI_IMAGES.cottageStay,
    crop: 'crop-arch',
  },
  {
    name: 'Balcony Timber Room · Bhagsu',
    location: 'Bhagsunag, Dharamshala Hills',
    note: 'Warm lime-plaster bedroom with sunlit cedar windows, work desk, and walkable neighbourhood access to cafés and waterfall trails.',
    image: NOMLYI_IMAGES.bhagsuRoom,
    crop: 'rounded-[var(--radius-md)]',
  },
];

export function StaysPage() {
  const [stayTier, setStayTier] = useState<'short' | 'weekly' | 'monthly'>('weekly');
  const current = STAY_MODES[stayTier];

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-coral-ink">Coliving stays</p>
          <h1 className="type-display mt-3 text-predawn">
            Stay longer where focus meets{' '}
            <span className="editorial-accent">mountain quiet.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Book quiet hillside coliving rooms in Patedor (Naddi) or Bhagsu for three nights,
            multi-week remote work chapters, or full Himalayan seasons with host-confirmed details.
          </p>
        </div>

        {/* Comparison Toggle: Short break / Weekly / Monthly */}
        <section className="card-snow mt-12 rounded-[var(--radius-lg)] p-6 sm:p-9">
          <Tabs
            value={stayTier}
            onValueChange={(val) => setStayTier(val as 'short' | 'weekly' | 'monthly')}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="type-h3-serif text-predawn">Compare stay horizons</h2>
              <TabsList>
                <TabsTrigger value="short">Short break</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value={stayTier}>
              <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="type-eyebrow text-twilight">{current.label}</p>
                  <p className="type-lead mt-2 text-ink/88">{current.summary}</p>
                  <p className="mt-4 text-[15px] text-ink/74">
                    Recommended base: <strong className="text-predawn">{current.bestBase}</strong>
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <ul className="space-y-3 text-[16px] text-ink/84">
                    {current.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Asymmetric Room-Type Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {ROOM_CARDS.map((room, idx) => (
            <article
              key={room.name}
              className={
                idx === 0
                  ? 'card-snow card-snow-hover rounded-[var(--radius-lg)] p-6 sm:p-8 lg:col-span-7'
                  : 'card-snow card-snow-hover rounded-[var(--radius-lg)] p-6 sm:p-8 lg:col-span-5'
              }
            >
              <div className={`nomlyi-photo-frame aspect-[4/3] w-full ${room.crop}`}>
                <img
                  src={room.image.src}
                  srcSet={room.image.srcSet}
                  sizes="(min-width: 1024px) 660px, 94vw"
                  alt={room.image.alt}
                  width={room.image.width}
                  height={room.image.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
              <p className="mt-5 text-[13px] font-semibold text-twilight">{room.location}</p>
              <h3 className="type-h3-serif mt-1.5 text-predawn">{room.name}</h3>
              <p className="mt-2.5 text-[16px] leading-relaxed text-ink/78">{room.note}</p>
              <div className="mt-6">
                <Button
                  to={`/contact?interest=${encodeURIComponent('Coliving stay')}`}
                  variant="outline"
                  size="sm"
                >
                  Check room availability
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <EnquiryForm
            defaultInterest="Coliving stay"
            defaultDuration={
              stayTier === 'short' ? 'A few days' : stayTier === 'weekly' ? 'A few weeks' : 'A few months'
            }
            heading="Ask our host about coliving dates"
          />
        </div>
      </div>
    </div>
  );
}
