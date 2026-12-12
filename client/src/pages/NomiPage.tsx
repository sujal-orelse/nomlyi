import { useState, type FormEvent } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/input';
import {
  buildNomiPlan,
  type NomiCompanion,
  type NomiDuration,
  type NomiInterest,
} from '../lib/nomiPlanner';
import { nomlyiToast } from '../lib/toast';
import { cn, NOMLYI_FACTS } from '../lib/utils';

const DURATIONS: Array<{ id: NomiDuration; label: string }> = [
  { id: 'hours', label: 'A few hours' },
  { id: 'days', label: 'A few days' },
  { id: 'weeks', label: 'A few weeks' },
  { id: 'months', label: 'A few months' },
];

const INTERESTS: Array<{ id: NomiInterest; label: string }> = [
  { id: 'work', label: 'Deep work' },
  { id: 'wellness', label: 'Wellness & yoga' },
  { id: 'cafe', label: 'Cafés & food' },
  { id: 'trails', label: 'Trails & valley' },
  { id: 'community', label: 'Shared tables' },
  { id: 'rest', label: 'Quiet rest' },
];

const COMPANIONS: Array<{ id: NomiCompanion; label: string }> = [
  { id: 'solo', label: 'Solo' },
  { id: 'couple', label: 'Couple or two friends' },
  { id: 'family', label: 'With family' },
  { id: 'team', label: 'Remote team' },
];

export function NomiPage() {
  const [duration, setDuration] = useState<NomiDuration>('weeks');
  const [companion, setCompanion] = useState<NomiCompanion>('solo');
  const [interests, setInterests] = useState<NomiInterest[]>(['work', 'wellness', 'trails']);
  const [noteInput, setNoteInput] = useState('');
  const [customNotes, setCustomNotes] = useState<string[]>([]);

  const toggleInterest = (id: NomiInterest) => {
    setInterests((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const plan = buildNomiPlan({ duration, interests, companion });

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setCustomNotes((prev) => [...prev, noteInput.trim()]);
    nomlyiToast.info('Preference added to your visit note.');
    setNoteInput('');
  };

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-coral-ink">Meet Nomi</p>
          <h1 className="type-display mt-3 text-predawn">
            Design your Dharamshala rhythm before{' '}
            <span className="editorial-accent">writing our host.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            Select how long you plan to stay, who is travelling with you, and your daily focus.
            Nomi organizes a Dharamshala schedule across Patedor, Bhagsu, and Lower Dharamkot Road
            ready for our host.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left selector panel */}
          <div className="card-snow space-y-7 rounded-[var(--radius-lg)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="type-eyebrow text-twilight">1. How long do you have?</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {DURATIONS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDuration(d.id)}
                    className={cn(
                      'min-h-[44px] rounded-[var(--radius-sm)] border px-3 py-2 text-[14px] font-semibold transition-colors cursor-pointer',
                      duration === d.id
                        ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                        : 'border-haze bg-snow/70 text-ink/80 hover:border-twilight'
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="type-eyebrow text-twilight">2. Who is coming along?</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {COMPANIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCompanion(c.id)}
                    className={cn(
                      'min-h-[44px] rounded-[var(--radius-sm)] border px-3 py-2 text-[14px] font-semibold transition-colors cursor-pointer',
                      companion === c.id
                        ? 'border-predawn bg-predawn text-paper shadow-[var(--shadow-sm)]'
                        : 'border-haze bg-snow/70 text-ink/80 hover:border-twilight'
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="type-eyebrow text-twilight">3. What matters most?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {INTERESTS.map((item) => {
                  const selected = interests.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleInterest(item.id)}
                      aria-pressed={selected}
                      className={cn(
                        'min-h-[44px] rounded-[var(--radius-sm)] border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer',
                        selected
                          ? 'border-coral bg-coral text-coral-on shadow-[var(--shadow-sm)]'
                          : 'border-haze bg-paper text-ink/78 hover:border-coral/60'
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDuration('weeks');
                setCompanion('solo');
                setInterests(['work', 'wellness', 'trails']);
                setCustomNotes([]);
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-ink/68 hover:text-predawn cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Reset selections</span>
            </button>
          </div>

          {/* Right full interactive Nomi conversation & plan */}
          <div className="card-snow min-w-0 rounded-[var(--radius-lg)] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-haze pb-4">
              <div className="min-w-0">
                <h2 className="type-h3-serif text-predawn">
                  Suggested base: {plan.recommendedSpaceName}
                </h2>
                <p className="mt-0.5 text-[13px] font-semibold text-twilight">{plan.headline}</p>
              </div>
              <span className="rounded-full border border-haze bg-snow px-3 py-1 text-[13px] font-semibold text-twilight">
                Live guide
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-[var(--radius-md)] border border-haze bg-snow p-5 text-[16px] leading-relaxed text-ink/86">
                <p>{plan.summary}</p>
                <p className="mt-3 text-[13px] font-semibold text-twilight">{plan.hostNote}</p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-haze bg-paper p-5">
                <p className="type-eyebrow text-twilight">Suggested daily rhythm</p>
                <ol className="mt-4 space-y-3.5">
                  {plan.dailyRhythm.map((block) => (
                    <li key={block.time} className="flex items-start gap-3 text-[15px]">
                      <span className="w-12 shrink-0 font-semibold tabular-nums text-coral-ink">
                        {block.time}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-predawn">
                          {block.title}{' '}
                          <span className="text-[13px] font-medium text-twilight">
                            · {block.pillar}
                          </span>
                        </p>
                        <p className="mt-0.5 text-ink/76">{block.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {customNotes.length > 0 && (
                <div className="space-y-2">
                  {customNotes.map((msg, idx) => (
                    <div
                      key={`${msg}-${idx}`}
                      className="wrap-anywhere ml-auto max-w-[85%] rounded-[var(--radius-md)] bg-predawn px-4 py-2.5 text-[15px] text-paper"
                    >
                      {msg}
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleAddNote} className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="nomi-custom-note" className="sr-only">
                  Add a personal note to your Nomi visit summary
                </label>
                <Input
                  id="nomi-custom-note"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add a preference (e.g., quiet desk for 6 PM calls, vegetarian meals)..."
                />
                <Button type="submit" variant="outline" size="md" magnetic={false}>
                  Add note
                </Button>
              </form>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-haze pt-5">
              <Button
                to={`/contact?space=${encodeURIComponent(
                  plan.recommendedSpaceName.split(' (')[0]
                )}&duration=${encodeURIComponent(
                  DURATIONS.find((d) => d.id === duration)?.label ?? 'A few weeks'
                )}`}
                variant="primary"
                size="md"
              >
                Send this plan to our host
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Button>
              <p className="text-[13px] text-ink/65">{NOMLYI_FACTS.bookingNote}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
