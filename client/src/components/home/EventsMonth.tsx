import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SAMPLE_EVENTS } from '../../data/nomlyiData';
import { saveSubscriber } from '../../lib/storage';
import { nomlyiToast } from '../../lib/toast';
import { Button } from '../ui/Button';
import { Input } from '../ui/input';

export function EventsMonth() {
  const [showEmptyDemo, setShowEmptyDemo] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleEvents = showEmptyDemo ? [] : SAMPLE_EVENTS;

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleNotify = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = 'Enter a valid email to receive monthly gathering notes.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    setError('');
    const result = saveSubscriber(email.trim());
    nomlyiToast.subscribed(result.alreadySubscribed);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section aria-label="This month at Nomlyi" className="bg-snow pt-10 pb-12 sm:pt-12 sm:pb-14">
      <div className="nomlyi-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="type-display text-predawn">
              Upcoming gatherings in the{' '}
              <span className="editorial-accent">Dharamshala hills.</span>
            </h2>
            <p className="type-lead prose-measure mt-3 text-ink/76">
              Small shared dinners, dawn Satovari trail walks, and sunset tea tables in
              Dharamshala, open to house guests and visiting neighbours alike.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowEmptyDemo((prev) => !prev)}
              className="min-h-[44px] rounded-[var(--radius-sm)] border border-haze bg-paper px-4 py-2 text-[13px] font-semibold text-ink/82 transition-colors hover:border-twilight hover:text-predawn active:scale-[0.97] cursor-pointer"
            >
              {showEmptyDemo ? 'Show sample gatherings' : 'Preview quiet-week state'}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                disabled={visibleEvents.length === 0}
                aria-label="Previous gatherings"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-haze bg-paper text-ink shadow-[var(--shadow-sm)] transition-colors hover:border-twilight disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                disabled={visibleEvents.length === 0}
                aria-label="Next gatherings"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-haze bg-paper text-ink shadow-[var(--shadow-sm)] transition-colors hover:border-twilight disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel or graceful empty state */}
        {visibleEvents.length === 0 ? (
          <div className="card-snow mt-10 rounded-[var(--radius-lg)] p-8 sm:p-10">
            <h3 className="type-h3-serif text-predawn">A quieter week on the calendar.</h3>
            <p className="prose-measure mt-3 text-[16px] leading-relaxed text-ink/76">
              Gatherings follow the weather and who is in the house. Leave your email below and our
              host will share the next shared table or sunrise walk as soon as dates are set.
            </p>
          </div>
        ) : (
          <div
            ref={trackRef}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {visibleEvents.map((item) => (
              <article
                key={item.id}
                className="card-snow card-snow-hover flex w-[84vw] max-w-[390px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-7"
              >
                <div>
                  <div className="nomlyi-photo-frame mb-5 aspect-[16/10] w-full rounded-[var(--radius-md)]">
                    <img
                      src={item.image.src}
                      srcSet={item.image.srcSet}
                      sizes="360px"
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
                    {item.category} · {item.dateLabel}
                  </p>
                  <h3 className="type-h3-serif mt-3 text-predawn">{item.title}</h3>
                  <p className="mt-2 text-[13px] font-semibold text-ink/65">{item.location}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/78">{item.note}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-haze pt-4">
                  <span className="text-[13px] font-semibold text-twilight">
                    {item.openToNonResidents ? 'Open to non-residents' : 'Residents only'}
                  </span>
                  <Link
                    to={`/contact?interest=${encodeURIComponent(item.title)}`}
                    className="link-underline text-[14px] font-semibold text-predawn"
                  >
                    <span>Save a seat</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Notify me strip */}
        <div className="mt-8 rounded-[var(--radius-lg)] border border-haze bg-paper p-6 shadow-[var(--shadow-sm)] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-7">
          <div className="max-w-md">
            <h3 className="type-h3-serif text-predawn">Receive one quiet note a month.</h3>
            <p className="mt-1.5 text-[15px] text-ink/74">
              Upcoming dinners, ridge walks, and open terrace sessions in Dharamshala.
            </p>
          </div>

          {subscribed ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-twilight sm:mt-0"
            >
              <Check className="h-4 w-4 text-coral-ink" strokeWidth={2} />
              <span>You are on the monthly calendar list.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNotify}
              noValidate
              className="mt-4 flex w-full max-w-md flex-col gap-2.5 sm:mt-0 sm:flex-row"
            >
              <label htmlFor="events-notify-email" className="sr-only">
                Email address for monthly event updates
              </label>
              <Input
                id="events-notify-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1"
              />
              <Button type="submit" variant="primary" size="md" magnetic={false}>
                Notify me
              </Button>
            </form>
          )}
        </div>
        {error && (
          <p role="alert" aria-live="polite" className="mt-2 text-[13px] font-semibold text-coral-ink">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
