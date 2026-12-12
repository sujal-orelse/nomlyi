import { ArrowRight } from 'lucide-react';
import { NOMLYI_IMAGES } from '../assets/images/images';
import { Button } from '../components/ui/Button';

const CAFE_TABLES = [
  {
    name: 'Lower Dharamkot Road',
    hours: '08:30 to 20:00',
    mood: 'Long cedar tables, single-estate pour-overs, and calm daytime laptop focus.',
    plates:
      'Sourdough toast with Kangra honey, masala shakshuka, hand-brewed filter coffee, ginger-lemon infusions.',
    image: NOMLYI_IMAGES.dharamkotCafe,
    crop: 'rounded-[var(--radius-lg)]',
  },
  {
    name: 'Patedor Terrace Kitchen · Naddi',
    hours: '08:00 to 21:00',
    mood: 'Unhurried morning light overlooking deodar pines, turning into shared resident suppers.',
    plates:
      'Seasonal millet bowls, warm pahadi dal, freshly baked flatbreads, evening chamomile blends.',
    image: NOMLYI_IMAGES.cafeTable,
    crop: 'crop-arch',
  },
  {
    name: 'Bhagsu House Table',
    hours: '08:30 to 20:30',
    mood: 'Unhurried veranda teas, fresh bakes, and calm afternoon table conversations along walkable Bhagsunag lanes.',
    plates:
      'Slow French press, toasted banana walnut loaves, warm seasonal mountain lunches, sunset chai.',
    image: NOMLYI_IMAGES.nomiHero,
    crop: 'rounded-[var(--radius-md)]',
  },
];

export function CafesPage() {
  return (
    <div className="bg-snow pt-28 pb-24 text-ink sm:pt-36">
      <div className="nomlyi-container">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow text-coral-ink">Cafés & shared tables</p>
            <h1 className="type-display mt-3 text-predawn">
              Slow pours, regional plates and{' '}
              <span className="editorial-accent">shared tables.</span>
            </h1>
            <p className="type-lead prose-measure mt-4 text-ink/78">
              Across Lower Dharamkot Road, Patedor in Naddi, and Bhagsu, our kitchens serve honest
              regional Kangra plates and slow-poured coffee where solo visitors feel genuinely at home.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Button to="/contact?interest=Caf%C3%A9%20visit" variant="primary" size="md">
              Ask about tables or group meals
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
          </div>
        </div>

        <div className="mt-14 space-y-10">
          {CAFE_TABLES.map((cafe, idx) => (
            <article
              key={cafe.name}
              className="card-snow card-snow-hover grid grid-cols-1 items-center gap-8 rounded-[var(--radius-lg)] p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className={idx === 1 ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'}>
                <div className={`nomlyi-photo-frame aspect-[4/3] w-full ${cafe.crop}`}>
                  <img
                    src={cafe.image.src}
                    srcSet={cafe.image.srcSet}
                    sizes="(min-width: 1024px) 580px, 94vw"
                    alt={cafe.image.alt}
                    width={cafe.image.width}
                    height={cafe.image.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="alpenglow-photo h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className={idx === 1 ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6'}>
                <p className="text-[13px] font-semibold tabular-nums text-twilight">
                  Indicative kitchen hours · {cafe.hours}
                </p>
                <h2 className="type-section mt-2 text-predawn">{cafe.name}</h2>
                <p className="type-lead mt-4 text-ink/86">{cafe.mood}</p>
                <p className="mt-4 border-t border-haze pt-4 text-[15px] leading-relaxed text-ink/76">
                  <strong className="text-predawn">On the table:</strong> {cafe.plates}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
