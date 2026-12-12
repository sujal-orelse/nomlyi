import { useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { FieldError, Input, SelectField } from '../components/ui/input';
import {
  DEFAULT_ONE_ENTRIES,
  loadOneMember,
  saveOneMember,
  type OneMemberState,
} from '../lib/storage';
import { nomlyiToast } from '../lib/toast';
import { NOMLYI_FACTS } from '../lib/utils';
import {
  calculateWellnessScore,
  type JournalEntry,
  type WellnessPillar,
} from '../lib/wellnessScore';

const PILLARS: WellnessPillar[] = ['Move', 'Focus', 'Explore', 'Connect'];
const PILLAR_COLORS: Record<WellnessPillar, string> = {
  Move: '#FF7A3D',
  Focus: '#FFD7A0',
  Explore: '#FF9A6B',
  Connect: '#7E9BE0',
};

function getInitialMember(): OneMemberState {
  const existing = loadOneMember();
  if (existing) return existing;
  return {
    name: 'Founding Member',
    email: '',
    entries: DEFAULT_ONE_ENTRIES,
  };
}

export function OnePage() {
  const [member, setMember] = useState<OneMemberState>(() => getInitialMember());
  const [displayName, setDisplayName] = useState(member.name);
  const [memberEmail, setMemberEmail] = useState(member.email);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [pillar, setPillar] = useState<WellnessPillar>('Move');
  const [kind, setKind] = useState<'free' | 'guided'>('free');
  const [error, setError] = useState('');

  const score = calculateWellnessScore(member.entries);

  const persist = (next: OneMemberState) => {
    setMember(next);
    saveOneMember(next);
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const nextName = displayName.trim() || 'Founding Member';
    persist({
      ...member,
      name: nextName,
      email: memberEmail.trim(),
    });
    nomlyiToast.info(`Profile saved for ${nextName}.`);
  };

  const handleAddActivity = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      const msg = 'Describe a small moment - even a 20-minute cedar walk counts.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    setError('');
    const newEntry: JournalEntry = {
      id: `act-${Date.now()}`,
      pillar,
      title: title.trim(),
      note: note.trim() || 'Noted calmly in Nomlyi One.',
      isFreeActivity: kind === 'free',
      dateISO: new Date().toISOString().slice(0, 10),
    };
    persist({
      ...member,
      entries: [newEntry, ...member.entries],
    });
    nomlyiToast.info(`Logged "${newEntry.title}" to your ${pillar} reflection.`);
    setTitle('');
    setNote('');
  };

  const handleRemoveActivity = (id: string) => {
    persist({
      ...member,
      entries: member.entries.filter((a) => a.id !== id),
    });
    nomlyiToast.info('Removed journal moment.');
  };

  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const liquidTopY = 186 - (score.total / 100) * 152;

  return (
    <div className="bg-snow text-ink">
      {/* Predawn Night Reflection Hero */}
      <section className="surface-predawn pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="nomlyi-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="type-eyebrow text-gold">Nomlyi One · Private Journal</p>
            <h1 className="type-display mt-3 text-paper">
              Track calm daily habits with zero{' '}
              <span className="editorial-accent text-gold">spending bias.</span>
            </h1>
            <p className="type-lead prose-measure mt-4 text-paper/84">
              Record morning walks, deep-work blocks, local Kangra walks, and shared dinner tables in
              a private on-device journal. Free daily moments weigh equally; spending does not.
            </p>
            <p className="mt-5 border-t border-white/15 pt-4 text-[13px] leading-relaxed text-paper/70">
              {NOMLYI_FACTS.wellnessDisclaimer}
            </p>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <div className="glass-alpenglow w-full max-w-md rounded-[var(--radius-lg)] p-7 text-center">
              <p className="wrap-anywhere text-[13px] font-medium text-paper/76">
                {member.name} · {score.entryCount} logged moments ({score.freeEntryCount} free)
              </p>

              <div className="relative mx-auto mt-5 flex h-56 w-56 items-center justify-center">
                <svg
                  viewBox="0 0 220 220"
                  className="h-full w-full"
                  role="img"
                  aria-label={`Participation reflection ${score.total} out of 100`}
                >
                  <defs>
                    <clipPath id="one-page-pour">
                      <circle cx="110" cy="110" r="74" />
                    </clipPath>
                    <linearGradient id="one-page-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF9A6B" stopOpacity="0.52" />
                      <stop offset="65%" stopColor="#2B4A8F" stopOpacity="0.58" />
                      <stop offset="100%" stopColor="#0B1B3F" stopOpacity="0.72" />
                    </linearGradient>
                  </defs>
                  <circle cx="110" cy="110" r="74" fill="rgba(255,255,255,0.05)" />
                  <g clipPath="url(#one-page-pour)">
                    <g
                      style={{
                        transform: `translateY(${liquidTopY}px)`,
                        transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <path
                        d="M -20 6 Q 40 -4, 110 6 T 240 6 L 240 220 L -20 220 Z"
                        fill="url(#one-page-fill)"
                      />
                    </g>
                  </g>
                  <g transform="rotate(-90 110 110)">
                    <circle
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="10"
                    />
                    {PILLARS.map((p) => {
                      const val = score.pillars[p];
                      const len = (val / 100) * circumference;
                      const dash = Math.max(0, len - 5);
                      const strokeDasharray = `${dash} ${circumference - dash}`;
                      const strokeDashoffset = -offset;
                      offset += len;
                      return (
                        <circle
                          key={p}
                          cx="110"
                          cy="110"
                          r={radius}
                          fill="none"
                          stroke={PILLAR_COLORS[p]}
                          strokeWidth="11"
                          strokeLinecap="round"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                        />
                      );
                    })}
                  </g>
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    data-testid="one-live-score"
                    className="editorial-accent tabular-nums text-6xl leading-none text-paper"
                  >
                    {score.total}
                  </span>
                  <span className="mt-1 text-[13px] tabular-nums text-gold/85">of 100</span>
                </div>
              </div>

              <p className="mt-4 text-[15px] text-paper/84">{score.reflection}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile & Interactive Journal Workspace */}
      <section className="py-16 sm:py-24">
        <div className="nomlyi-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Profile & Log Entry */}
          <div className="space-y-6 lg:col-span-5">
            <form
              onSubmit={handleSaveProfile}
              className="card-snow space-y-4 rounded-[var(--radius-lg)] p-6"
            >
              <h2 className="font-sans text-[19px] font-semibold text-predawn">Your profile</h2>
              <div>
                <label htmlFor="one-name" className="block text-[13px] font-semibold text-twilight">
                  Name
                </label>
                <Input
                  id="one-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <label htmlFor="one-email" className="block text-[13px] font-semibold text-twilight">
                  Email (optional, kept locally)
                </label>
                <Input
                  id="one-email"
                  type="email"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5"
                />
              </div>
              <Button type="submit" variant="outline" size="sm" magnetic={false}>
                Save profile
              </Button>
            </form>

            <form
              onSubmit={handleAddActivity}
              noValidate
              className="card-snow space-y-4 rounded-[var(--radius-lg)] p-6"
            >
              <h2 className="font-sans text-[19px] font-semibold text-predawn">Log a moment</h2>
              <div>
                <label htmlFor="one-activity" className="block text-[13px] font-semibold text-twilight">
                  What did you make time for?
                </label>
                <Input
                  id="one-activity"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Sunset walk on Satovari road"
                  className="mt-1.5"
                />
              </div>
              <div>
                <label htmlFor="one-note" className="block text-[13px] font-semibold text-twilight">
                  Short reflection (optional)
                </label>
                <Input
                  id="one-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="How did it feel afterward?"
                  className="mt-1.5"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="one-pillar" className="block text-[13px] font-semibold text-twilight">
                    Pillar
                  </label>
                  <SelectField
                    id="one-pillar"
                    value={pillar}
                    onChange={(e) => setPillar(e.target.value as WellnessPillar)}
                    className="mt-1.5"
                  >
                    {PILLARS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </SelectField>
                </div>
                <div>
                  <label htmlFor="one-kind" className="block text-[13px] font-semibold text-twilight">
                    Format (same weight)
                  </label>
                  <SelectField
                    id="one-kind"
                    value={kind}
                    onChange={(e) => setKind(e.target.value as 'free' | 'guided')}
                    className="mt-1.5"
                  >
                    <option value="free">Free / self-guided</option>
                    <option value="guided">Guided session</option>
                  </SelectField>
                </div>
              </div>

              <FieldError message={error} />

              <Button type="submit" variant="primary" size="md" magnetic={false}>
                Add to journal
              </Button>
            </form>
          </div>

          {/* Right column: Pillar breakdown & Recent entries */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PILLARS.map((p) => (
                <div key={p} className="card-snow rounded-[var(--radius-md)] p-4">
                  <p className="text-[13px] font-semibold text-twilight">{p}</p>
                  <p className="mt-1 font-display text-[2.25rem] leading-none tabular-nums text-predawn">
                    {score.pillars[p]}
                    <span className="font-sans text-[13px] font-semibold text-ink/50">/25</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-8">
              <h2 className="type-h3-serif text-predawn">Recent journal notes</h2>
              {member.entries.length === 0 ? (
                <p className="mt-4 text-[15px] text-ink/70">
                  Your journal is quiet. Log a morning walk, deep-work block, or café conversation
                  to begin reflecting.
                </p>
              ) : (
                <ul className="mt-5 divide-y divide-haze">
                  {member.entries.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="wrap-anywhere font-semibold text-predawn">{item.title}</p>
                        {item.note && (
                          <p className="wrap-anywhere mt-0.5 text-[14px] text-ink/74">{item.note}</p>
                        )}
                        <p className="mt-1 text-[13px] text-ink/60">
                          <span className="font-semibold text-twilight">{item.pillar}</span> ·{' '}
                          {item.isFreeActivity ? 'Free activity' : 'Guided session'} ·{' '}
                          {item.dateISO}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveActivity(item.id)}
                        aria-label={`Remove "${item.title}"`}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-coral/12 hover:text-coral-ink cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
