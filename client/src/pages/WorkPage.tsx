import { useState } from 'react';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { TiltedCard } from '../components/ui/signature-effects';

const WORK_PLANS = {
  day: {
    name: 'Day pass',
    headline: 'Drop in for three calm focus hours or a full workday.',
    bestFor: 'Travellers passing through Dharamkot or local hill residents needing reliable calls.',
    included: 'Cedar desk seat, fibre Wi-Fi with backup power, power socket at your seat, café menu access.',
  },
  weekly: {
    name: 'Weekly desk',
    headline: 'A steady desk across five to seven mountain workdays.',
    bestFor: 'Remote professionals pairing morning trails with focused afternoon shipping.',
    included: 'Priority sunlit seat at Lower Dharamkot Road or Patedor, call-corner access, community invites.',
  },
  monthly: {
    name: 'Monthly pass',
    headline: 'Your dependable hill office for an entire season.',
    bestFor: 'Founders, writers, and builders spending a month or more across Dharamshala.',
    included: 'Full access across Patedor, Bhagsu, and Lower Dharamkot Road tables plus partner cafés.',
  },
} as const;

export function WorkPage() {
  const [plan, setPlan] = useState<'day' | 'weekly' | 'monthly'>('weekly');
  const current = WORK_PLANS[plan];

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-twilight">Coworking in the hills</p>
          <h1 className="type-display mt-3 text-predawn">
            Calm hillside desks for deep{' '}
            <span className="editorial-accent">focus.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Solid cedar coworking desks in Dharamshala with tested fibre internet, backup power,
            quiet call windows, and deodar trails right outside the door.
          </p>
        </div>

        {/* Desk & Cabin Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TiltedCard className="lg:col-span-7">
            <div className="card-snow h-full rounded-[var(--radius-lg)] p-6 sm:p-8">
              <div className="nomlyi-photo-frame aspect-[16/10] w-full rounded-[var(--radius-md)]">
                <img
                  src={NOMLYI_IMAGES.dharamkotCafe.src}
                  srcSet={NOMLYI_IMAGES.dharamkotCafe.srcSet}
                  sizes="(min-width: 1024px) 720px, 94vw"
                  alt={NOMLYI_IMAGES.dharamkotCafe.alt}
                  width={NOMLYI_IMAGES.dharamkotCafe.width}
                  height={NOMLYI_IMAGES.dharamkotCafe.height}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
              <h2 className="type-h3-serif mt-5 text-predawn">
                Long cedar tables · Lower Dharamkot Road
              </h2>
              <p className="mt-2 text-[16px] text-ink/78">
                Open from 08:30 with acoustic warmth, woven lamps, power sockets at every seat, and
                hand-brewed single-estate coffee.
              </p>
            </div>
          </TiltedCard>

          <div className="grid grid-cols-1 gap-6 lg:col-span-5">
            <div className="surface-predawn rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-md)] sm:p-7">
              <div className="nomlyi-photo-frame mb-4 aspect-[16/9] w-full rounded-[var(--radius-md)]">
                <img
                  src={NOMLYI_IMAGES.coworkMeeting.src}
                  srcSet={NOMLYI_IMAGES.coworkMeeting.srcSet}
                  sizes="(min-width: 1024px) 440px, 92vw"
                  alt={NOMLYI_IMAGES.coworkMeeting.alt}
                  width={NOMLYI_IMAGES.coworkMeeting.width}
                  height={NOMLYI_IMAGES.coworkMeeting.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
              <p className="type-eyebrow text-gold">Quiet focus rooms</p>
              <h3 className="type-h3-serif mt-2 text-paper">Call corners & private desks</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-paper/82">
                Quiet indoor wood tables and sunny call corners at Patedor and Bhagsu designed for
                uninterrupted product reviews, client meetings, and focused writing.
              </p>
            </div>

            <div className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-7">
              <p className="type-eyebrow text-twilight">Infrastructure</p>
              <h3 className="type-h3-serif mt-2 text-predawn">Fibre + backup power</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink/76">
                Hill weather changes quickly; our desks keep steady power backup and tested fibre
                links so your client meetings stay calm.
              </p>
            </div>
          </div>
        </div>

        {/* Day pass / Weekly / Monthly Plan Switcher */}
        <section className="card-snow mt-14 rounded-[var(--radius-lg)] p-6 sm:p-9">
          <Tabs value={plan} onValueChange={(v) => setPlan(v as 'day' | 'weekly' | 'monthly')}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="type-h3-serif text-predawn">Workspace plans</h2>
              <TabsList>
                <TabsTrigger value="day">Day pass</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value={plan}>
              <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-3">
                <div>
                  <p className="type-eyebrow text-coral-ink">{current.name}</p>
                  <p className="mt-2 font-sans text-[19px] font-semibold leading-snug text-predawn">
                    {current.headline}
                  </p>
                </div>
                <div>
                  <p className="type-eyebrow text-twilight">Best suited for</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/78">{current.bestFor}</p>
                </div>
                <div>
                  <p className="type-eyebrow text-twilight">Included on enquiry</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/78">{current.included}</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <div className="mx-auto mt-14 max-w-3xl">
          <EnquiryForm
            defaultSpace="Lower Dharamkot Road"
            defaultInterest="Coworking desk"
            defaultDuration={
              plan === 'day' ? 'A few hours' : plan === 'weekly' ? 'A few weeks' : 'A few months'
            }
            heading="Reserve a desk with our host"
          />
        </div>
      </div>
    </div>
  );
}
