import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { getEnquiries, type StoredEnquiry } from '../lib/storage';
import { NOMLYI_FACTS } from '../lib/utils';

export function ContactPage() {
  const [params] = useSearchParams();
  const spaceParam = params.get('space') || 'Any Dharamshala space';
  const interestParam = params.get('interest') || 'Coliving stay';
  const durationParam = params.get('duration') || 'A few weeks';

  const [recentEnquiries, setRecentEnquiries] = useState<StoredEnquiry[]>(() =>
    getEnquiries().slice(0, 3)
  );

  useEffect(() => {
    const syncEnquiries = () => setRecentEnquiries(getEnquiries().slice(0, 3));
    window.addEventListener('nomlyi:enquiry-saved', syncEnquiries);
    return () => window.removeEventListener('nomlyi:enquiry-saved', syncEnquiries);
  }, []);

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-coral-ink">Direct host desk</p>
          <h1 className="type-display mt-3 text-predawn">
            Start a direct conversation with our{' '}
            <span className="editorial-accent">Dharamshala host.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            {NOMLYI_FACTS.bookingNote} Share rough dates, which space catches your eye, or simply
            tell us what kind of break you need.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-7">
            <EnquiryForm
              defaultSpace={spaceParam}
              defaultInterest={interestParam}
              defaultDuration={durationParam}
              heading="Write to our Dharamshala host"
            />
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-5">
            <div className="surface-predawn rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-md)] sm:p-8">
              <div className="nomlyi-photo-frame mb-6 aspect-[16/9] w-full rounded-[var(--radius-md)]">
                <img
                  src={NOMLYI_IMAGES.planVisitHero.src}
                  srcSet={NOMLYI_IMAGES.planVisitHero.srcSet}
                  sizes="(min-width: 1024px) 440px, 92vw"
                  alt={NOMLYI_IMAGES.planVisitHero.alt}
                  width={NOMLYI_IMAGES.planVisitHero.width}
                  height={NOMLYI_IMAGES.planVisitHero.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="alpenglow-photo h-full w-full object-cover"
                />
              </div>
              <p className="type-eyebrow text-gold">Write or call directly</p>
              <a
                href={NOMLYI_FACTS.emailHref}
                className="wrap-anywhere mt-3 inline-flex min-h-[44px] items-center font-display text-[1.75rem] leading-tight text-paper hover:text-gold"
              >
                {NOMLYI_FACTS.email}
              </a>
              <a
                href={NOMLYI_FACTS.phoneHref}
                className="flex min-h-[44px] items-center text-[16px] tabular-nums text-paper/84 hover:text-gold"
              >
                {NOMLYI_FACTS.phone}
              </a>
              <div className="mt-6 border-t border-white/15 pt-5 text-[15px] text-paper/80">
                <p className="font-semibold text-paper">Current locations</p>
                <p className="mt-1">
                  Patedor (Satovari Road, Naddi) · Bhagsu · Lower Dharamkot Road
                </p>
                <p className="mt-3 text-[13px] text-paper/68">{NOMLYI_FACTS.footerLine}</p>
              </div>
            </div>

            {recentEnquiries.length > 0 && (
              <div className="card-snow rounded-[var(--radius-lg)] p-6">
                <h2 className="font-sans text-[18px] font-semibold text-predawn">
                  Your recent notes on this device
                </h2>
                <ul className="mt-4 space-y-3 text-[13px] text-ink/80">
                  {recentEnquiries.map((enq) => (
                    <li key={enq.id} className="wrap-anywhere rounded-[var(--radius-sm)] bg-snow p-3">
                      <p className="font-semibold text-predawn">
                        {enq.space} · {enq.interest}
                      </p>
                      <p className="mt-0.5 text-ink/68">
                        {enq.dates} · Ref {enq.id}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
