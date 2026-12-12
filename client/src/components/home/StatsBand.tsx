import { NumberTicker } from '../ui/signature-effects';

export function StatsBand() {
  return (
    <section aria-label="Nomlyi key figures" className="bg-snow pt-16 pb-10 sm:pt-24 sm:pb-12">
      <div className="nomlyi-container">
        <div className="glass-snow grid grid-cols-1 divide-y divide-haze rounded-[var(--radius-lg)] p-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:p-9">
          <div className="pb-6 sm:pr-8 sm:pb-0">
            <p className="font-display text-5xl tracking-[-0.02em] text-predawn sm:text-6xl">
              <NumberTicker value={3} />
            </p>
            <p className="mt-2 font-sans text-[17px] font-semibold text-ink">
              Current hill locations
            </p>
            <p className="mt-1 text-[15px] text-ink/72">
              Patedor (Satovari Road, Naddi), Bhagsu, and Lower Dharamkot Road in Dharamshala.
            </p>
          </div>

          <div className="py-6 sm:px-8 sm:py-0">
            <p className="font-display text-5xl tracking-[-0.02em] text-coral-ink sm:text-6xl">
              <NumberTicker value={10} suffix="+" />
            </p>
            <p className="mt-2 font-sans text-[17px] font-semibold text-ink">Partner spaces</p>
            <p className="mt-1 text-[15px] text-ink/72">
              Vetted hillside coliving stays, work studios, and wellness partners across the hills.
            </p>
          </div>

          <div className="pt-6 sm:pl-8 sm:pt-0">
            <p className="editorial-accent text-4xl leading-tight text-coral-ink sm:text-5xl">
              Hours to months
            </p>
            <p className="mt-2 font-sans text-[17px] font-semibold text-ink">
              Stays shaped to your rhythm
            </p>
            <p className="mt-1 text-[15px] text-ink/72">
              From a few hours at a café desk to 12-week sabbaticals and hosted team offsites.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
