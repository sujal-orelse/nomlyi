import { NOMLYI_IMAGES } from '../assets/images/images';
import { MultiStepEnquiryStepper } from '../components/forms/MultiStepEnquiryStepper';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

export function SabbaticalsPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="type-eyebrow text-coral-ink">Sabbaticals · 4 to 12 weeks</p>
            <h1 className="type-display mt-3 text-predawn">
              Spend 4 to 12 weeks in Dharamshala without{' '}
              <span className="editorial-accent">logistics stress.</span>
            </h1>
            <p className="type-lead prose-measure mt-4 text-ink/78">
              Designed for writers, founders, and career-transition guests spending four to twelve
              weeks in the Dharamshala hills. Your room, coworking desk, weekly wellness, and house
              community are coordinated smoothly before arrival.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="nomlyi-photo-frame crop-arch aspect-[4/3] w-full shadow-[var(--shadow-lg)]">
              <img
                src={NOMLYI_IMAGES.ridgeTrail.src}
                srcSet={NOMLYI_IMAGES.ridgeTrail.srcSet}
                sizes="(min-width: 1024px) 580px, 94vw"
                alt={NOMLYI_IMAGES.ridgeTrail.alt}
                width={NOMLYI_IMAGES.ridgeTrail.width}
                height={NOMLYI_IMAGES.ridgeTrail.height}
                decoding="async"
                referrerPolicy="no-referrer"
                className="alpenglow-photo h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-5">
            <div className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-8">
              <h2 className="type-h3-serif text-predawn">What a sabbatical month holds</h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/82">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  <span>Private room at Patedor, Bhagsu, or a curated hill partner space</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  <span>Dependable coworking tables and café access across all three spaces</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  <span>Weekly yoga, trail walks, and shared dinner tables at your own pace</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  <span>Nomlyi One private journal to reflect gently on your chapter</span>
                </li>
              </ul>
            </div>

            <Accordion type="single" collapsible>
              <AccordionItem value="solo">
                <AccordionTrigger>Do most sabbatical guests arrive solo?</AccordionTrigger>
                <AccordionContent>
                  Yes. Many guests arrive solo for four to eight weeks. Shared café tables and
                  optional Friday sunset pauses make meeting people easy without ever feeling
                  intrusive.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="pricing">
                <AccordionTrigger>How are monthly sabbatical rates confirmed?</AccordionTrigger>
                <AccordionContent>
                  Because season, room category, and meal or wellness preferences vary, our host
                  prepares a clear monthly note directly after your enquiry.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <MultiStepEnquiryStepper
              contextLabel="Sabbaticals"
              defaultDuration="4 to 6 weeks"
              defaultGroup="Solo"
              heading="Plan your sabbatical chapter"
              subheading="Tell our host your preferred weeks, base, and what you want space to work on or step away from."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
