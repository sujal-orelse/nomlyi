import { useState, type FormEvent } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { saveEnquiry } from '../../lib/storage';
import { nomlyiToast } from '../../lib/toast';
import { cn, NOMLYI_FACTS } from '../../lib/utils';
import { Button } from '../ui/Button';
import { FieldError, Input, SelectField, Textarea } from '../ui/input';

interface StepperProps {
  contextLabel: 'Teams & offsites' | 'Sabbaticals' | 'Destinations';
  defaultDuration?: string;
  defaultGroup?: string;
  heading: string;
  subheading: string;
}

const STEPS = ['Shape & timing', 'Place & rhythm', 'Your details'] as const;

export function MultiStepEnquiryStepper({
  contextLabel,
  defaultDuration = 'A few weeks',
  defaultGroup = 'Solo',
  heading,
  subheading,
}: StepperProps) {
  const [step, setStep] = useState(0);
  const [space, setSpace] = useState('Patedor (Naddi)');
  const [duration, setDuration] = useState(defaultDuration);
  const [groupSize, setGroupSize] = useState(defaultGroup);
  const [focus, setFocus] = useState('Balanced work, stillness, and shared meals');
  const [dates, setDates] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleNext = () => {
    setError('');
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const handleBack = () => {
    setError('');
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      const msg = 'Please share your name so our host knows who to greet.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = 'Please enter a valid email address for our host reply.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    setError('');
    const record = saveEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      space,
      interest: `${contextLabel} (${groupSize} · ${focus})`,
      dates: dates.trim() ? `${dates.trim()} (${duration})` : duration,
      type: contextLabel === 'Teams & offsites' ? 'team' : 'stay',
      message: notes.trim() || `${contextLabel} plan (${duration}, ${groupSize}) at ${space}.`,
    });
    nomlyiToast.enquirySent(space, record.id);
    setSubmittedRef(record.id);
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="card-snow rounded-[var(--radius-lg)] p-7 sm:p-10"
      >
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-coral/15 text-coral-ink">
          <Check className="h-5 w-5" strokeWidth={2} />
        </div>
        <h3 className="type-section mt-4 text-predawn">Enquiry noted with our host.</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-ink/82">
          Thank you, {name}. Your {contextLabel.toLowerCase()} note for <strong>{space}</strong> (
          {duration}, {groupSize}) has been recorded under reference{' '}
          <span className="font-mono text-xs">{submittedRef}</span>. {NOMLYI_FACTS.bookingNote} At{' '}
          {email}.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmittedRef(null);
              setStep(0);
              setNotes('');
            }}
          >
            Start another plan
          </Button>
          <a
            href={NOMLYI_FACTS.phoneHref}
            className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-twilight underline underline-offset-4"
          >
            Or call {NOMLYI_FACTS.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-9">
      <h3 className="type-section text-predawn">{heading}</h3>
      <p className="mt-2 text-[15px] text-ink/76">{subheading}</p>

      {/* Accessible step indicator */}
      <ol aria-label="Enquiry steps" className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {STEPS.map((label, idx) => {
          const done = idx < step;
          const active = idx === step;
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => idx <= step && setStep(idx)}
                disabled={idx > step}
                className={cn(
                  'flex w-full min-h-[48px] flex-col items-start rounded-[var(--radius-sm)] border px-3.5 py-2 text-left transition-colors',
                  active
                    ? 'border-coral bg-coral/10 text-predawn'
                    : done
                      ? 'border-twilight/40 bg-snow text-twilight cursor-pointer'
                      : 'border-haze bg-snow/60 text-ink/50'
                )}
              >
                <span className="text-[11px] font-semibold tabular-nums">
                  Step {idx + 1} of 3
                </span>
                <span className="text-[13px] font-semibold">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {step === 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="step-duration" className="block text-[13px] font-semibold text-twilight">
                Duration
              </label>
              <SelectField
                id="step-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="mt-1.5"
              >
                <option value="3 to 5 days">3 to 5 days</option>
                <option value="1 to 2 weeks">1 to 2 weeks</option>
                <option value="4 to 6 weeks">4 to 6 weeks</option>
                <option value="2 to 3 months">2 to 3 months</option>
              </SelectField>
            </div>

            <div>
              <label htmlFor="step-group" className="block text-[13px] font-semibold text-twilight">
                Who is travelling
              </label>
              <SelectField
                id="step-group"
                value={groupSize}
                onChange={(e) => setGroupSize(e.target.value)}
                className="mt-1.5"
              >
                <option value="Solo">Solo</option>
                <option value="Couple or two friends">Couple or two friends</option>
                <option value="Small team (4 to 10)">Small team (4 to 10)</option>
                <option value="Larger group (10 to 24)">Larger group (10 to 24)</option>
              </SelectField>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="step-dates" className="block text-[13px] font-semibold text-twilight">
                Preferred month or dates (optional)
              </label>
              <Input
                id="step-dates"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="e.g., Mid-October for 3 weeks"
                className="mt-1.5"
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="step-space" className="block text-[13px] font-semibold text-twilight">
                Preferred base
              </label>
              <SelectField
                id="step-space"
                value={space}
                onChange={(e) => setSpace(e.target.value)}
                className="mt-1.5"
              >
                <option value="Patedor (Naddi)">Patedor (Satovari Road, Naddi)</option>
                <option value="Bhagsu">Bhagsu (Dharamshala Hills)</option>
                <option value="Lower Dharamkot Road">Lower Dharamkot Road</option>
                <option value="Partner hill network (10+ spaces)">
                  Partner hill network (10+ spaces)
                </option>
                <option value="Open to host recommendation">Open to host recommendation</option>
              </SelectField>
            </div>

            <div>
              <label htmlFor="step-focus" className="block text-[13px] font-semibold text-twilight">
                Main intention
              </label>
              <SelectField
                id="step-focus"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="mt-1.5"
              >
                <option value="Balanced work, stillness, and shared meals">
                  Balanced work, stillness, and shared meals
                </option>
                <option value="Leadership offsite & strategy sessions">
                  Leadership offsite & strategy sessions
                </option>
                <option value="Deep writing or creative sabbatical">
                  Deep writing or creative sabbatical
                </option>
                <option value="Wellness, yoga, and Kangra trails">
                  Wellness, yoga, and Kangra trails
                </option>
              </SelectField>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="step-notes" className="block text-[13px] font-semibold text-twilight">
                Any room, desk, meal, or accessibility notes
              </label>
              <Textarea
                id="step-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share call-room needs, dietary preferences, or wellness sessions you would like arranged."
                className="mt-1.5"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="step-name" className="block text-[13px] font-semibold text-twilight">
                Your name *
              </label>
              <Input
                id="step-name"
                required
                aria-invalid={Boolean(error && !name.trim())}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ananya Sharma"
                className="mt-1.5"
              />
            </div>

            <div>
              <label htmlFor="step-email" className="block text-[13px] font-semibold text-twilight">
                Email address *
              </label>
              <Input
                id="step-email"
                type="email"
                required
                aria-invalid={Boolean(error && name.trim())}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="mt-1.5"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="step-phone" className="block text-[13px] font-semibold text-twilight">
                Phone or WhatsApp (optional)
              </label>
              <Input
                id="step-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="mt-1.5"
              />
            </div>
          </div>
        )}

        <FieldError message={error} />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {step > 0 ? (
            <Button variant="outline" size="sm" onClick={handleBack}>
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
              Back
            </Button>
          ) : (
            <span className="text-[13px] text-ink/68">No instant charge - host confirms directly.</span>
          )}

          {step < STEPS.length - 1 ? (
            <Button variant="primary" size="md" onClick={handleNext}>
              Continue
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          ) : (
            <Button type="submit" variant="primary" size="md">
              Send enquiry
            </Button>
          )}
        </div>

        <p className="border-t border-haze pt-4 text-[13px] leading-relaxed text-ink/70">
          {NOMLYI_FACTS.bookingNote}
        </p>
      </form>
    </div>
  );
}
