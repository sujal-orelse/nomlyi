import { useState } from 'react';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { PondRippleStage } from '../components/ui/signature-effects';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { WELLNESS_MENU } from '../data/nomlyiData';
import { cn, NOMLYI_FACTS } from '../lib/utils';

const CATEGORIES = ['All', 'Yoga & movement', 'Rest & sound', 'Ayurveda'] as const;

const WEEKLY_SCHEDULE = {
  early: [
    { day: 'Monday · 07:15', title: 'Open-air ridge yoga', place: 'Patedor stone terrace' },
    { day: 'Tuesday · 18:00', title: 'Breath & evening stillness', place: 'Patedor terrace' },
  ],
  mid: [
    { day: 'Wednesday · 07:15', title: 'Mixed-level group yoga', place: 'Patedor / partner shala' },
    { day: 'Thursday · 18:15', title: 'Himalayan singing-bowl sound bath', place: 'Patedor' },
  ],
  weekend: [
    { day: 'Friday · 17:30', title: 'Sunset pause & gentle mobility', place: 'Bhagsu terrace' },
    {
      day: 'Saturday · By enquiry',
      title: 'Traditional Ayurveda consultation',
      place: 'Kangra partner practitioner',
    },
  ],
};

export function WellnessPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
  const items = WELLNESS_MENU.filter((w) => cat === 'All' || w.category === cat);

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      {/* Calm Pond Ripple Hero */}
      <div className="nomlyi-container">
        <PondRippleStage className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="type-eyebrow text-twilight">
                Wellness at Patedor & partner shalas
              </p>
              <h1 className="type-display mt-3 text-predawn">
                Unhurried yoga, sound and{' '}
                <span className="editorial-accent">mountain stillness.</span>
              </h1>
              <p className="type-lead prose-measure mt-4 text-ink/80">
                Morning terrace yoga in Naddi, evening Himalayan singing-bowl sound baths, guided
                breathwork, and traditional Kangra Ayurveda coordinated directly with local
                practitioners.
              </p>
              <p className="mt-5 text-[13px] leading-relaxed text-ink/68">
                {NOMLYI_FACTS.wellnessDisclaimer} Sessions are non-clinical and confirmed for
                suitability directly with your host and practitioner.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="nomlyi-photo-frame crop-arch aspect-[3/4] w-full shadow-[var(--shadow-md)]">
                <img
                  src={NOMLYI_IMAGES.wellnessShala.src}
                  srcSet={NOMLYI_IMAGES.wellnessShala.srcSet}
                  sizes="(min-width: 1024px) 460px, 92vw"
                  alt={NOMLYI_IMAGES.wellnessShala.alt}
                  width={NOMLYI_IMAGES.wellnessShala.width}
                  height={NOMLYI_IMAGES.wellnessShala.height}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </PondRippleStage>

        {/* Practice Menu Cards */}
        <section className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="type-section text-predawn">Guided sessions & indicative rates</h2>
              <p className="mt-1 text-[15px] text-ink/72">
                Participation counts toward Nomlyi One. Free self-guided walks count equally.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={cn(
                    'min-h-[44px] rounded-[var(--radius-sm)] border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer',
                    cat === c
                      ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                      : 'border-haze bg-paper text-ink/78 hover:border-twilight'
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.id}
                className="card-snow card-snow-hover flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6"
              >
                <div>
                  <div className="nomlyi-photo-frame mb-5 aspect-[16/10] w-full rounded-[var(--radius-md)]">
                    <img
                      src={item.image.src}
                      srcSet={item.image.srcSet}
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 92vw"
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="alpenglow-photo h-full w-full object-cover"
                    />
                  </div>
                  <p className="text-[13px] font-semibold text-twilight">
                    {item.category} · {item.duration}
                  </p>
                  <h3 className="type-h3-serif mt-2 text-predawn">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] font-semibold tabular-nums text-coral-ink">
                    {item.rate}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/78">{item.description}</p>
                </div>
                <p className="mt-5 border-t border-haze pt-3 text-[13px] text-ink/64">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Weekly Schedule in Tabs */}
        <section className="card-snow mt-16 rounded-[var(--radius-lg)] p-6 sm:p-9">
          <Tabs defaultValue="early">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="type-h3-serif text-predawn">Typical weekly rhythm</h2>
              <TabsList>
                <TabsTrigger value="early">Mon - Tue</TabsTrigger>
                <TabsTrigger value="mid">Wed - Thu</TabsTrigger>
                <TabsTrigger value="weekend">Fri - Sun</TabsTrigger>
              </TabsList>
            </div>

            {(['early', 'mid', 'weekend'] as const).map((key) => (
              <TabsContent key={key} value={key}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {WEEKLY_SCHEDULE[key].map((slot) => (
                    <div
                      key={slot.day}
                      className="rounded-[var(--radius-md)] border border-haze bg-snow p-5"
                    >
                      <p className="text-[13px] font-semibold tabular-nums text-twilight">
                        {slot.day}
                      </p>
                      <p className="mt-1.5 font-sans text-[18px] font-semibold text-predawn">
                        {slot.title}
                      </p>
                      <p className="mt-1 text-[13px] text-ink/70">{slot.place}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        <div className="mx-auto mt-14 max-w-3xl">
          <EnquiryForm
            defaultSpace="Patedor"
            defaultInterest="Wellness session"
            defaultDuration="A few days"
            heading="Arrange a session with our host"
          />
        </div>
      </div>
    </div>
  );
}
