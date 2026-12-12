import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { Button } from '../components/ui/Button';
import { FieldError, Input } from '../components/ui/input';
import { SAMPLE_EVENTS } from '../data/nomlyiData';
import { saveSubscriber } from '../lib/storage';
import { nomlyiToast } from '../lib/toast';
import { cn } from '../lib/utils';

const EVENT_CATS = ['All', 'Shared table', 'Walk & outdoors', 'Conversation', 'Wellness'] as const;

export function EventsPage() {
  const [category, setCategory] = useState<(typeof EVENT_CATS)[number]>('All');
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const items = SAMPLE_EVENTS.filter((ev) => category === 'All' || ev.category === category);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = 'Please enter a valid email address.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    setError('');
    const result = saveSubscriber(email.trim());
    nomlyiToast.subscribed(result.alreadySubscribed);
    setSaved(true);
    setEmail('');
  };

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow text-coral-ink">Gatherings & calendar</p>
            <h1 className="type-display mt-3 text-predawn">
              Intimate hill dinners, trail walks and{' '}
              <span className="editorial-accent">chai evenings.</span>
            </h1>
            <p className="type-lead prose-measure mt-4 text-ink/78">
              Weekly Friday sunset chai tables in Bhagsu, dawn cedar walks from Patedor, and
              seasonal long-table dinners across Dharamshala open to residents and visiting guests.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="nomlyi-photo-frame crop-arch aspect-[4/3] w-full shadow-[var(--shadow-md)]">
              <img
                src={NOMLYI_IMAGES.courtyardOverview.src}
                srcSet={NOMLYI_IMAGES.courtyardOverview.srcSet}
                sizes="(min-width: 1024px) 460px, 94vw"
                alt={NOMLYI_IMAGES.courtyardOverview.alt}
                width={NOMLYI_IMAGES.courtyardOverview.width}
                height={NOMLYI_IMAGES.courtyardOverview.height}
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {EVENT_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'min-h-[44px] rounded-[var(--radius-sm)] border px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer',
                category === cat
                  ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                  : 'border-haze bg-paper text-ink/78 hover:border-twilight'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="card-snow mt-8 rounded-[var(--radius-lg)] p-8">
            <h2 className="type-h3-serif text-predawn">
              Nothing scheduled in this category this week.
            </h2>
            <p className="mt-2 text-[15px] text-ink/76">
              Leave your email below and our host will let you know when the next gathering is set.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {items.map((ev) => (
              <article
                key={ev.id}
                className="card-snow card-snow-hover flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-7"
              >
                <div className="min-w-0">
                  <div className="nomlyi-photo-frame mb-5 aspect-[16/10] w-full rounded-[var(--radius-md)]">
                    <img
                      src={ev.image.src}
                      srcSet={ev.image.srcSet}
                      sizes="(min-width: 768px) 380px, 92vw"
                      alt={ev.image.alt}
                      width={ev.image.width}
                      height={ev.image.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="alpenglow-photo h-full w-full object-cover"
                    />
                  </div>
                  <p className="text-[13px] font-semibold text-twilight">
                    {ev.category} · {ev.dateLabel}
                  </p>
                  <h2 className="type-h3-serif mt-2.5 text-predawn">{ev.title}</h2>
                  <p className="mt-1 text-[13px] font-semibold text-ink/65">{ev.location}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/78">{ev.note}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-haze pt-4">
                  <span className="text-[13px] font-semibold text-twilight">
                    {ev.openToNonResidents ? 'Open to non-residents' : 'Residents only'}
                  </span>
                  <Link
                    to={`/contact?interest=${encodeURIComponent(ev.title)}`}
                    className="link-underline text-[14px] font-semibold text-predawn"
                  >
                    <span>RSVP note</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <section className="card-snow mt-14 rounded-[var(--radius-lg)] p-6 sm:p-9">
          <h2 className="type-h3-serif text-predawn">Get the monthly gathering note</h2>
          <p className="mt-2 text-[15px] text-ink/76">
            One quiet email at the start of the month when tables and walks are confirmed.
          </p>
          {saved ? (
            <p role="status" className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-twilight">
              <Check className="h-4 w-4 text-coral-ink" strokeWidth={2} />
              <span>Added to our monthly Dharamshala note.</span>
            </p>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="mt-5 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="ev-page-email" className="sr-only">
                Email address
              </label>
              <Input
                id="ev-page-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
              />
              <Button type="submit" variant="primary" size="md" magnetic={false}>
                Notify me
              </Button>
            </form>
          )}
          <FieldError message={error} className="mt-2" />
        </section>
      </div>
    </div>
  );
}
