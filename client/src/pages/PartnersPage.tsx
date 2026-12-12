import { EnquiryForm } from '../components/forms/EnquiryForm';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const PARTNER_MODELS = [
  {
    title: 'List a curated hill space',
    subtitle: 'Join our 10+ partner spaces network',
    detail:
      'For independent homestays, boutique mountain properties, and sunlit cafés with dependable internet and warm hosting standards.',
  },
  {
    title: 'MOCA partnership model',
    subtitle: 'Manage · Operate · Co-create · Align',
    detail:
      'Long-term operating alignment with property owners looking to transform under-occupied stays into year-round coliving, coworking, and wellness destinations.',
  },
  {
    title: 'Host a wellness or craft session',
    subtitle: 'Practitioners, teachers & local guides',
    detail:
      'Collaborate across yoga, breathwork, sound baths, Ayurveda, pottery, and Kangra ridge walks for our resident community.',
  },
];

export function PartnersPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-coral-ink">Partnerships</p>
          <h1 className="type-display mt-3 text-predawn">
            Partner on thoughtful hill stays and{' '}
            <span className="editorial-accent">MOCA hosting.</span>
          </h1>
          <p className="type-lead prose-measure mt-4 text-ink/78">
            We partner across Dharamshala, Himachal Pradesh, and emerging hubs in India with boutique
            property owners, wellness practitioners, and independent hospitality hosts focused on
            long-stay quality.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PARTNER_MODELS.map((model, idx) => (
            <article
              key={model.title}
              className={
                idx === 1
                  ? 'surface-predawn rounded-[var(--radius-lg)] p-7 shadow-[var(--shadow-md)]'
                  : 'card-snow card-snow-hover rounded-[var(--radius-lg)] p-7'
              }
            >
              <p className={idx === 1 ? 'type-eyebrow text-gold' : 'type-eyebrow text-twilight'}>
                {model.subtitle}
              </p>
              <h2 className={idx === 1 ? 'type-h3-serif mt-2 text-paper' : 'type-h3-serif mt-2 text-predawn'}>
                {model.title}
              </h2>
              <p
                className={
                  idx === 1
                    ? 'mt-3 text-[15px] leading-relaxed text-paper/82'
                    : 'mt-3 text-[15px] leading-relaxed text-ink/78'
                }
              >
                {model.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="type-section text-predawn">Common partner questions</h2>
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="location">
                <AccordionTrigger>Do you only partner in Dharamshala?</AccordionTrigger>
                <AccordionContent>
                  Dharamshala is our active home base, and we are actively speaking with quiet hill,
                  coastal, and forest properties across India that align with our four pillars.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="moca">
                <AccordionTrigger>What does MOCA stand for?</AccordionTrigger>
                <AccordionContent>
                  Manage, Operate, Co-create, and Align: Nomlyi's collaborative operating model turning
                  independent hillside properties into steady year-round coliving and coworking
                  hubs.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultInterest="Partnership / List a space"
              defaultDuration="A few months"
              heading="Start a partnership conversation"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
