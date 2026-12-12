interface GuestVoice {
  quote: string;
  author: string;
  context: string;
}

const SAMPLE_VOICES: GuestVoice[] = [
  {
    quote:
      'Came to Patedor for ten days to finish a product spec and stayed six weeks. Morning light on the terrace changed how I started every workday.',
    author: 'Sample guest reflection · Product Designer',
    context: 'Patedor · 6-week stay',
  },
  {
    quote:
      'Lower Dharamkot Road gave me steady internet for client calls without losing the warmth of a neighbourhood hill café.',
    author: 'Sample guest reflection · Independent Strategist',
    context: 'Lower Dharamkot Road · Weekly desk',
  },
  {
    quote:
      'Our eight-person leadership week in Bhagsu felt miles away from hotel conference halls. Real conversations happened on the evening ridge walks.',
    author: 'Sample guest reflection · Startup Co-founder',
    context: 'Bhagsu · Team offsite',
  },
  {
    quote:
      'I appreciated that nothing was forced. Some nights I joined the long dinner table, other nights I read quietly on the balcony.',
    author: 'Sample guest reflection · Writer & Researcher',
    context: 'Patedor · Sabbatical month',
  },
];

/**
 * Calm horizontal stream of representative sample guest reflections (pauses on hover).
 * Clearly marked as sample reflections until published member stories arrive.
 */
export function VoicesBand() {
  const repeated = [...SAMPLE_VOICES, ...SAMPLE_VOICES];

  return (
    <section
      aria-label="Voices from the hills"
      className="surface-predawn overflow-hidden py-16 sm:py-24"
    >
      <div className="nomlyi-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="type-display text-paper">
              Reflections shared around the{' '}
              <span className="editorial-accent text-gold">house table.</span>
            </h2>
          </div>
          <p className="text-[13px] font-medium text-paper/70">
            Representative sample guest reflections (published member stories coming soon).
          </p>
        </div>
      </div>

      {/* Desktop infinite moving track (left to right, pauses on hover) */}
      <div className="mt-12 hidden overflow-hidden md:block">
        <div className="animate-nomlyi-marquee-ltr gap-6 pr-6">
          {repeated.map((item, idx) => (
            <figure
              key={`${item.author}-${idx}`}
              className="glass-alpenglow flex w-[420px] shrink-0 flex-col justify-between rounded-[var(--radius-lg)] p-7"
            >
              <blockquote className="font-display text-[1.75rem] leading-[1.15] text-paper">
                "{item.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-white/16 pt-4">
                <p className="text-[14px] font-semibold text-gold">{item.author}</p>
                <p className="mt-0.5 text-[13px] text-paper/70">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Mobile native horizontal touch carousel */}
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:px-6 md:hidden">
        {SAMPLE_VOICES.map((item) => (
          <figure
            key={item.author}
            className="glass-alpenglow flex w-[85vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[var(--radius-lg)] p-6"
          >
            <blockquote className="font-display text-[1.5rem] leading-[1.18] text-paper">
              "{item.quote}"
            </blockquote>
            <figcaption className="mt-5 border-t border-white/16 pt-3">
              <p className="text-[13px] font-semibold text-gold">{item.author}</p>
              <p className="mt-0.5 text-[13px] text-paper/70">{item.context}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
