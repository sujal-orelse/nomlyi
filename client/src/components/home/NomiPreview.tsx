import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

interface NomiSample {
  id: string;
  chip: string;
  guestMsg: string;
  nomiReply: string;
  suggestedBase: string;
}

const SAMPLE_CHATS: NomiSample[] = [
  {
    id: 'work-weeks',
    chip: '3 weeks of deep work + yoga',
    guestMsg: 'Planning three remote-work weeks in October with steady call connectivity and calm morning walks.',
    nomiReply:
      'Patedor on Satovari Road in Naddi fits naturally: sunlit coliving rooms, dependable fibre desks with backup power, and open-air terrace yoga overlooking the peaks. Shall I prepare a host enquiry?',
    suggestedBase: 'Patedor (Naddi)',
  },
  {
    id: 'short-break',
    chip: '5-day break in Bhagsu',
    guestMsg: 'Visiting for five days together, hoping for walkable hill lanes, good bakeries, and quiet nights.',
    nomiReply:
      'Bhagsu gives you walkable Bhagsunag village trails, waterfall walks, warm timber rooms, and shared café tables without crowds. Our host confirms exact room availability directly.',
    suggestedBase: 'Bhagsu',
  },
  {
    id: 'day-pass',
    chip: 'A focused café workday',
    guestMsg: 'Staying near Dharamkot and looking for a quiet mountain desk with reliable Wi-Fi for two days.',
    nomiReply:
      'Drop into Lower Dharamkot Road from 08:30 for solid deodar tables, power outlets at every seat, tested fibre connectivity, and hand-brewed single-estate coffee.',
    suggestedBase: 'Lower Dharamkot Road',
  },
];

export function NomiPreview() {
  const reducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(reducedMotion ? 999 : 0);
  const [inView, setInView] = useState(reducedMotion);
  const sectionRef = useRef<HTMLElement>(null);

  const sample = SAMPLE_CHATS[selectedIdx];

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      setTypedLen(999);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setTypedLen(sample.nomiReply.length);
      return;
    }
    setTypedLen(0);
    const interval = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= sample.nomiReply.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 4;
      });
    }, 24);
    return () => window.clearInterval(interval);
  }, [inView, selectedIdx, sample.nomiReply.length, reducedMotion]);

  return (
    <section ref={sectionRef} aria-label="Meet Nomi visit guide" className="bg-snow pt-8 pb-20 sm:pt-10 sm:pb-24">
      <div className="nomlyi-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="type-eyebrow text-coral-ink">Nomi Visit Guide</p>
          <h2 className="type-display mt-3 text-predawn">
            Unsure which hillside suits you?{' '}
            <span className="editorial-accent">Plan with Nomi.</span>
          </h2>
          <p className="type-lead prose-measure mt-4 text-ink/76">
            Share your trip dates, who is joining, and your daily priorities. Nomi matches you
            with Patedor, Bhagsu, or Lower Dharamkot Road and passes a clear note to our host.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5" role="group" aria-label="Sample guest prompts">
            {SAMPLE_CHATS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-pressed={selectedIdx === idx}
                className={cn(
                  'min-h-[44px] rounded-[var(--radius-sm)] border px-3.5 py-2 text-[13px] font-semibold transition-[border-color,background-color,color,box-shadow] duration-150 active:scale-[0.97] cursor-pointer',
                  selectedIdx === idx
                    ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                    : 'border-haze bg-paper text-ink/82 hover:border-twilight hover:text-predawn'
                )}
              >
                {item.chip}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <Button to="/nomi" variant="primary" size="md">
              Open Nomi guide
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
          </div>
        </div>

        {/* Frosted Paper Chat Window */}
        <div className="lg:col-span-7">
          <div className="card-snow rounded-[var(--radius-lg)] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-haze pb-4">
              <div>
                <p className="font-sans text-[17px] font-semibold text-predawn">
                  Nomi · Visit Planner
                </p>
                <p className="text-[13px] text-ink/68">
                  Suggested base: {sample.suggestedBase} · Host confirms availability
                </p>
              </div>
              <span className="rounded-full border border-haze bg-snow px-3 py-1 text-[13px] font-semibold text-twilight">
                Dharamshala Hills
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="ml-auto max-w-[85%] rounded-[var(--radius-md)] rounded-br-sm bg-predawn px-4 py-3 text-[15px] leading-relaxed text-paper shadow-[var(--shadow-sm)]">
                {sample.guestMsg}
              </div>

              <div className="mr-auto max-w-[90%] rounded-[var(--radius-md)] rounded-bl-sm border border-haze bg-snow px-4 py-3.5 text-[15px] leading-relaxed text-ink">
                <p className="text-[13px] font-semibold text-twilight">Nomi</p>
                <p className="mt-1.5 min-h-[72px] text-ink/88">
                  {sample.nomiReply.slice(0, typedLen)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
