import { NOMLYI_FACTS } from '../lib/utils';

export function PrivacyPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container max-w-3xl">
        <p className="type-eyebrow text-twilight">Legal & trust</p>
        <h1 className="type-display mt-3 text-predawn">Privacy policy</h1>
        <div className="card-snow mt-8 space-y-6 rounded-[var(--radius-lg)] p-6 text-[16px] leading-relaxed text-ink/84 sm:p-9">
          <section>
            <h2 className="type-h3-serif text-predawn">
              1. Information you share on enquiry
            </h2>
            <p className="mt-2">
              When you enquire about a coliving stay, coworking desk, wellness session, sabbatical,
              or team offsite, we collect only the name, contact details, dates, and preferences you
              voluntarily submit so our host can confirm availability and pricing directly.
            </p>
          </section>
          <section>
            <h2 className="type-h3-serif text-predawn">2. Nomlyi One private journal</h2>
            <p className="mt-2">
              Your Nomlyi One participation journal and reflection dial are stored locally in your
              browser unless you explicitly export or share a note with our host.{' '}
              {NOMLYI_FACTS.wellnessDisclaimer}
            </p>
          </section>
          <section>
            <h2 className="type-h3-serif text-predawn">3. Contact</h2>
            <p className="mt-2">
              For deletion or privacy questions, write directly to{' '}
              <a href={NOMLYI_FACTS.emailHref} className="font-semibold text-twilight underline">
                {NOMLYI_FACTS.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container max-w-3xl">
        <p className="type-eyebrow text-twilight">Legal & trust</p>
        <h1 className="type-display mt-3 text-predawn">Terms of stay & enquiry</h1>
        <div className="card-snow mt-8 space-y-6 rounded-[var(--radius-lg)] p-6 text-[16px] leading-relaxed text-ink/84 sm:p-9">
          <section>
            <h2 className="type-h3-serif text-predawn">1. Enquiry-based confirmation</h2>
            <p className="mt-2">
              {NOMLYI_FACTS.bookingNote} Submitting a form on this website does not constitute an
              instant charge or confirmed reservation until our host confirms dates, inclusions, and
              rates in writing.
            </p>
          </section>
          <section>
            <h2 className="type-h3-serif text-predawn">
              2. Wellness & outdoor activities
            </h2>
            <p className="mt-2">
              Yoga, sound baths, breathwork, and Ayurveda sessions are non-clinical wellbeing
              offerings coordinated with independent practitioners. Please confirm personal
              suitability with your host and instructor ahead of any session.
            </p>
          </section>
          <section>
            <h2 className="type-h3-serif text-predawn">3. House respect</h2>
            <p className="mt-2">
              All Nomlyi spaces in Patedor, Bhagsu, and Lower Dharamkot Road are shared environments
              for rest and focused work. We ask every guest to honour quiet hours and local hill
              ecology.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
