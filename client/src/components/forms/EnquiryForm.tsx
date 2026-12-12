import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { saveEnquiry } from '../../lib/storage';
import { nomlyiToast } from '../../lib/toast';
import { cn, NOMLYI_FACTS } from '../../lib/utils';
import { Button } from '../ui/Button';
import { FieldError, Input, SelectField, Textarea } from '../ui/input';

interface EnquiryFormProps {
  defaultSpace?: string;
  defaultInterest?: string;
  defaultDuration?: string;
  heading?: string;
  compact?: boolean;
  className?: string;
}

export function EnquiryForm({
  defaultSpace = 'Any Dharamshala space',
  defaultInterest = 'Coliving stay',
  defaultDuration = 'A few weeks',
  heading = 'Send a personal enquiry',
  compact = false,
  className,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [space, setSpace] = useState(defaultSpace);
  const [interest, setInterest] = useState(defaultInterest);
  const [duration, setDuration] = useState(defaultDuration);
  const [dates, setDates] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    setSpace(defaultSpace);
  }, [defaultSpace]);

  useEffect(() => {
    setInterest(defaultInterest);
  }, [defaultInterest]);

  useEffect(() => {
    setDuration(defaultDuration);
  }, [defaultDuration]);

  const presetSpaces = [
    'Any Dharamshala space',
    'Patedor',
    'Bhagsu',
    'Lower Dharamkot Road',
  ];
  const presetInterests = [
    'Coliving stay',
    'Coworking desk',
    'Wellness session',
    'Café visit',
    'Sabbatical (4 to 12 weeks)',
    'Team offsite',
    'Partnership / List a space',
  ];
  const presetDurations = [
    'A few hours',
    'A few days',
    'A few weeks',
    'A few months',
  ];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      const msg = 'Please enter your name so our host can reply personally.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = 'Please enter a valid email address.';
      setError(msg);
      nomlyiToast.validationError(msg);
      return;
    }
    setError('');
    const saved = saveEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      space,
      interest,
      dates: dates.trim() ? `${dates.trim()} (${duration})` : duration,
      type: interest.toLowerCase().includes('team')
        ? 'team'
        : interest.toLowerCase().includes('partner')
          ? 'partner'
          : interest.toLowerCase().includes('coworking')
            ? 'work'
            : 'stay',
      message: notes.trim() || `${interest} enquiry (${duration}) for ${space}.`,
    });
    nomlyiToast.enquirySent(space, saved.id);
    window.dispatchEvent(new CustomEvent('nomlyi:enquiry-saved'));
    setSubmittedId(saved.id);
  };

  if (submittedId) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn('card-snow rounded-[var(--radius-lg)] p-6 sm:p-8', className)}
      >
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-coral/15 text-coral-ink">
          <Check className="h-5 w-5" strokeWidth={2} />
        </div>
        <h3 className="type-section mt-4 text-predawn">Your note is with our host.</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-ink/82">
          Thank you, {name}. We have saved your enquiry for <strong>{space}</strong> ({interest},{' '}
          {duration}) under reference <span className="font-mono text-xs">{submittedId}</span>.{' '}
          {NOMLYI_FACTS.bookingNote} Directly by email at {email}.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmittedId(null);
              setNotes('');
            }}
          >
            Send another note
          </Button>
          <a
            href={NOMLYI_FACTS.phoneHref}
            className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-twilight underline underline-offset-4"
          >
            Call {NOMLYI_FACTS.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn('card-snow rounded-[var(--radius-lg)] p-6 sm:p-8', className)}
    >
      {heading && <h3 className="type-h3-serif text-predawn">{heading}</h3>}
      <p className="mt-2 text-[13px] leading-relaxed text-ink/70">{NOMLYI_FACTS.bookingNote}</p>

      <div className={cn('mt-6 grid grid-cols-1 gap-4', !compact && 'sm:grid-cols-2')}>
        <div>
          <label htmlFor={`enq-name-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            Your name *
          </label>
          <Input
            id={`enq-name-${defaultSpace}`}
            required
            aria-invalid={Boolean(error && !name.trim())}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5"
          />
        </div>

        <div>
          <label htmlFor={`enq-email-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            Email address *
          </label>
          <Input
            id={`enq-email-${defaultSpace}`}
            type="email"
            required
            aria-invalid={Boolean(error && name.trim())}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="mt-1.5"
          />
        </div>

        <div>
          <label htmlFor={`enq-space-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            Space
          </label>
          <SelectField
            id={`enq-space-${defaultSpace}`}
            value={space}
            onChange={(e) => setSpace(e.target.value)}
            className="mt-1.5"
          >
            <option value="Any Dharamshala space">Any Dharamshala space</option>
            <option value="Patedor">Patedor (Satovari Road, Naddi)</option>
            <option value="Bhagsu">Bhagsu (Dharamshala Hills)</option>
            <option value="Lower Dharamkot Road">Lower Dharamkot Road</option>
            {space && !presetSpaces.includes(space) ? (
              <option value={space}>{space}</option>
            ) : null}
          </SelectField>
        </div>

        <div>
          <label htmlFor={`enq-interest-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            What brings you
          </label>
          <SelectField
            id={`enq-interest-${defaultSpace}`}
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-1.5"
          >
            <option value="Coliving stay">Coliving stay</option>
            <option value="Coworking desk">Coworking desk</option>
            <option value="Wellness session">Wellness session</option>
            <option value="Café visit">Café visit</option>
            <option value="Sabbatical (4 to 12 weeks)">Sabbatical (4 to 12 weeks)</option>
            <option value="Team offsite">Team offsite</option>
            <option value="Partnership / List a space">Partnership / List a space</option>
            {interest && !presetInterests.includes(interest) ? (
              <option value={interest}>{interest}</option>
            ) : null}
          </SelectField>
        </div>

        <div>
          <label htmlFor={`enq-duration-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            Time horizon
          </label>
          <SelectField
            id={`enq-duration-${defaultSpace}`}
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="mt-1.5"
          >
            <option value="A few hours">A few hours</option>
            <option value="A few days">A few days</option>
            <option value="A few weeks">A few weeks</option>
            <option value="A few months">A few months</option>
            {duration && !presetDurations.includes(duration) ? (
              <option value={duration}>{duration}</option>
            ) : null}
          </SelectField>
        </div>

        <div>
          <label htmlFor={`enq-dates-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            Rough dates
          </label>
          <Input
            id={`enq-dates-${defaultSpace}`}
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            placeholder="e.g., Next Friday or October"
            className="mt-1.5"
          />
        </div>

        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor={`enq-phone-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
              Phone or WhatsApp (optional)
            </label>
            <Input
              id={`enq-phone-${defaultSpace}`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className="mt-1.5"
            />
          </div>
        )}

        <div className={cn(!compact && 'sm:col-span-2')}>
          <label htmlFor={`enq-notes-${defaultSpace}`} className="block text-[13px] font-semibold text-twilight">
            Notes for your host
          </label>
          <Textarea
            id={`enq-notes-${defaultSpace}`}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share room preference, call schedule, wellness curiosity, or group size."
            className="mt-1.5"
          />
        </div>
      </div>

      <FieldError message={error} className="mt-4" />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" variant="primary" size="md">
          Send enquiry
        </Button>
        <p className="text-[13px] text-ink/65">Direct host desk: {NOMLYI_FACTS.email}</p>
      </div>
    </form>
  );
}
