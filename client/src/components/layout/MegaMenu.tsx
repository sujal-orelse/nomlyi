import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NOMLYI_IMAGES } from '../../assets/images/images';
import { useUI } from '../../context/UIContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { MEGA_MENU_GROUPS, NOMLYI_FACTS } from '../../lib/utils';

export function MegaMenu() {
  const { megaMenuOpen, closeAllMenus } = useUI();
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!megaMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAllMenus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [megaMenuOpen, closeAllMenus]);

  useGSAP(
    () => {
      if (!megaMenuOpen || !panelRef.current || !backdropRef.current) return;

      if (reducedMotion) {
        gsap.set([backdropRef.current, panelRef.current], { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: -10, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.24,
          ease: EASE_OUT_EXPO,
          clearProps: 'transform,opacity',
        }
      );
    },
    { dependencies: [megaMenuOpen, reducedMotion] }
  );

  if (!megaMenuOpen) return null;

  return (
    <>
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={closeAllMenus}
        className="fixed inset-0 z-[60] bg-predawn/55 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Explore Nomlyi"
        style={{ transformOrigin: 'top center' }}
        className="fixed inset-x-0 top-[84px] z-[65] mx-auto hidden max-w-[1280px] px-4 md:block"
      >
        <div className="rounded-[var(--radius-lg)] border border-haze bg-paper p-8 text-ink shadow-[var(--shadow-lg)]">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-8 grid grid-cols-3 gap-7">
              {MEGA_MENU_GROUPS.map((group) => (
                <div key={group.heading}>
                  <h2 className="font-sans text-[13px] font-semibold tracking-[0.01em] text-twilight">
                    {group.heading}
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {group.links.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={closeAllMenus}
                          className="group -mx-2 block rounded-[var(--radius-sm)] p-2 transition-colors hover:bg-snow active:scale-[0.99]"
                        >
                          <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-ink group-hover:text-coral-ink">
                            {item.label}
                            <ArrowUpRight
                              className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                              strokeWidth={1.75}
                            />
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-ink/68">
                            {item.note}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Editorial hill feature card */}
            <div className="col-span-4 flex flex-col justify-between rounded-[var(--radius-md)] border border-haze bg-snow p-5">
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-sm)] bg-haze">
                  <img
                    src={NOMLYI_IMAGES.patedorTerrace.src}
                    srcSet={NOMLYI_IMAGES.patedorTerrace.srcSet}
                    sizes="360px"
                    alt={NOMLYI_IMAGES.patedorTerrace.alt}
                    width={896}
                    height={1200}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="alpenglow-photo h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">
                  Patedor, Bhagsu & Lower Dharamkot
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink/72">
                  {NOMLYI_FACTS.bookingNote}
                </p>
              </div>
              <Link
                to="/spaces"
                onClick={closeAllMenus}
                className="mt-4 inline-flex min-h-[44px] items-center self-start text-[15px] font-semibold text-coral-ink underline decoration-coral/60 underline-offset-4 hover:decoration-coral"
              >
                Compare all three locations
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
