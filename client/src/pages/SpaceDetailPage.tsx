import { useState } from 'react';
import { ArrowLeft, Expand } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { SPACES_DATA } from '../data/nomlyiData';
import { NotFoundPage } from './NotFoundPage';

export function SpaceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const space = SPACES_DATA.find((item) => item.slug === slug);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (!space) return <NotFoundPage />;

  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <Link
          to="/spaces"
          className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-twilight transition-colors hover:text-coral-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Back to all spaces</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left main column: Hero photo, gallery w/ lightbox, services tabs, daily flow */}
          <div className="min-w-0 space-y-10 lg:col-span-7">
            <div>
              <p className="type-eyebrow text-twilight">
                {space.area} · {space.elevation}
              </p>
              <h1 className="type-display mt-2 text-predawn">{space.name}</h1>
              <p className="mt-2 text-[14px] font-semibold text-coral-ink">
                {space.services.join(' · ')}
              </p>
              <p className="type-lead prose-measure mt-4 text-ink/84">{space.tagline}</p>
            </div>

            {/* Interactive Gallery with Lightbox triggers */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {space.gallery.map((img, idx) => (
                <button
                  key={`${img.id}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open full view: ${img.alt}`}
                  className={
                    idx === 0
                      ? 'nomlyi-photo-frame group relative aspect-[16/10] w-full rounded-[var(--radius-lg)] text-left shadow-[var(--shadow-md)] sm:col-span-12 cursor-pointer'
                      : 'nomlyi-photo-frame group relative aspect-[4/3] w-full rounded-[var(--radius-md)] text-left shadow-[var(--shadow-sm)] sm:col-span-6 cursor-pointer'
                  }
                >
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes={idx === 0 ? '(min-width: 1024px) 740px, 94vw' : '(min-width: 1024px) 360px, 94vw'}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="alpenglow-photo h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="glass-alpenglow absolute right-3 bottom-3 z-10 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-predawn/75 px-3.5 py-1 text-[13px] font-semibold text-paper">
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>View photo</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Services & Details in Tabs */}
            <div className="card-snow rounded-[var(--radius-lg)] p-6 sm:p-8">
              <Tabs defaultValue="highlights">
                <TabsList>
                  <TabsTrigger value="highlights">Amenities & desks</TabsTrigger>
                  <TabsTrigger value="ideal">Who stays here</TabsTrigger>
                  <TabsTrigger value="overview">Location guide</TabsTrigger>
                </TabsList>

                <TabsContent value="highlights">
                  <ul className="space-y-3 text-[16px] leading-relaxed text-ink/84">
                    {space.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>

                <TabsContent value="ideal">
                  <ul className="space-y-3 text-[16px] leading-relaxed text-ink/84">
                    {space.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-twilight" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>

                <TabsContent value="overview">
                  <p className="prose-measure text-[16px] leading-relaxed text-ink/84">
                    {space.description}
                  </p>
                </TabsContent>
              </Tabs>
            </div>

            {/* How the day flows strip */}
            <section className="surface-predawn rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-md)] sm:p-8">
              <h2 className="type-h3-serif text-paper">A typical day at {space.name}</h2>
              <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {space.dailyRhythm.map((slot) => (
                  <li
                    key={slot.time}
                    className="rounded-[var(--radius-md)] border border-[var(--glass-border)] bg-white/5 p-4"
                  >
                    <p className="text-[13px] font-semibold tabular-nums text-gold">{slot.time}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-paper/90">{slot.label}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right sticky enquiry panel */}
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <EnquiryForm
              defaultSpace={space.name}
              defaultInterest={space.services[0] ?? 'Coliving stay'}
              heading={`Enquire about ${space.name}`}
              compact
            />
          </aside>
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      <Dialog open={lightboxIdx !== null} onOpenChange={(open) => !open && setLightboxIdx(null)}>
        <DialogContent>
          {lightboxIdx !== null && space.gallery[lightboxIdx] && (
            <>
              <DialogTitle className="font-sans text-[19px] font-semibold text-paper">
                {space.name} · Photo {lightboxIdx + 1} of {space.gallery.length}
              </DialogTitle>
              <DialogDescription className="mt-1 text-[13px] text-paper/75">
                {space.gallery[lightboxIdx].alt}
              </DialogDescription>
              <div className="mt-4 overflow-hidden rounded-[var(--radius-md)] bg-predawn">
                <img
                  src={space.gallery[lightboxIdx].src}
                  srcSet={space.gallery[lightboxIdx].srcSet}
                  sizes="(min-width: 1024px) 840px, 92vw"
                  alt={space.gallery[lightboxIdx].alt}
                  width={space.gallery[lightboxIdx].width}
                  height={space.gallery[lightboxIdx].height}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full object-cover"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
