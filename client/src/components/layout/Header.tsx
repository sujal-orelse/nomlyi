import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_EXPO, gsap, useGSAP } from '../../lib/gsap';
import { cn, MEGA_MENU_GROUPS, NOMLYI_FACTS, routeHasDarkHero } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '../ui/sheet';
import { MegaMenu } from './MegaMenu';

const PRIMARY_LINKS = [
  { label: 'Spaces', to: '/spaces' },
  { label: 'Stays', to: '/stays' },
  { label: 'Nomi', to: '/nomi' },
  { label: 'About', to: '/about' },
] as const;

export function Header() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const { megaMenuOpen, toggleMegaMenu, mobileMenuOpen, setMobileMenuOpen, closeAllMenus } =
    useUI();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const sheetBodyRef = useRef<HTMLDivElement>(null);

  const isDarkHero = routeHasDarkHero(location.pathname);

  useEffect(() => {
    closeAllMenus();
  }, [location.pathname, closeAllMenus]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 44);

      if (megaMenuOpen || mobileMenuOpen || currentY < 110) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 12) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [megaMenuOpen, mobileMenuOpen]);

  // Choreographed stagger for mobile sheet links (skipped under reduced motion)
  useGSAP(
    () => {
      if (!mobileMenuOpen || reducedMotion || !sheetBodyRef.current) return;
      const items = sheetBodyRef.current.querySelectorAll<HTMLElement>('[data-sheet-link]');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: { each: 0.024, ease: 'power2.out' },
          ease: EASE_OUT_EXPO,
          clearProps: 'opacity,transform',
        }
      );
    },
    { scope: sheetBodyRef, dependencies: [mobileMenuOpen, reducedMotion] }
  );

  // Transparent frosted glass over dark heroes; transitions to frosted Snow glass once scrolled
  const overDark = isDarkHero && !scrolled && !megaMenuOpen && !mobileMenuOpen;

  return (
    <>
      <header
        className={cn(
          'pointer-events-none fixed inset-x-0 top-0 z-[70] transition-transform duration-300 ease-[var(--ease-out-expo)]',
          hidden ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <div className="mx-auto w-full max-w-[1320px] px-3 pt-3 sm:px-6">
          <div
            className={cn(
              'pointer-events-auto flex h-[64px] items-center justify-between gap-4 rounded-[var(--radius-pill)] px-4 transition-[background-color,border-color,color,box-shadow] duration-250 sm:px-6 lg:gap-6 lg:px-7',
              overDark ? 'glass-alpenglow text-paper' : 'glass-snow text-ink'
            )}
          >
            {/* Zone 1: Brand Wordmark (Instrument Serif >= 1.75rem, regular weight) */}
            <Link
              to="/"
              onClick={closeAllMenus}
              className={cn(
                'font-display text-[1.75rem] leading-none tracking-[-0.02em] whitespace-nowrap shrink-0 transition-[color,transform] duration-150 active:scale-[0.97]',
                overDark ? 'text-paper hover:text-gold' : 'text-predawn hover:text-coral-ink'
              )}
            >
              {NOMLYI_FACTS.brand}
            </Link>

            {/* Zone 2: Concise single-line desktop navigation (Inter Tight 600, 15px) */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-4 md:flex lg:gap-7">
              <button
                type="button"
                onClick={toggleMegaMenu}
                aria-expanded={megaMenuOpen}
                aria-haspopup="dialog"
                className={cn(
                  'inline-flex min-h-[44px] items-center gap-1.5 py-1 text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-[color,transform] duration-150 active:scale-[0.97]',
                  overDark ? 'text-paper/92 hover:text-paper' : 'text-ink/82 hover:text-ink',
                  megaMenuOpen && (overDark ? 'text-gold' : 'text-coral-ink')
                )}
              >
                <span>Discover</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200 ease-[var(--ease-out-expo)]',
                    megaMenuOpen && 'rotate-180'
                  )}
                  strokeWidth={1.75}
                />
              </button>

              {PRIMARY_LINKS.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      'inline-flex min-h-[44px] items-center py-1 text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150',
                      overDark ? 'text-paper/92 hover:text-paper' : 'text-ink/82 hover:text-ink',
                      active && (overDark ? 'text-gold underline decoration-gold/70 underline-offset-8' : 'text-coral-ink underline decoration-coral underline-offset-8')
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Primary action + Mobile Sheet trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden md:block">
                <Button to="/contact" variant="primary" size="sm" magnetic={false}>
                  Plan a visit
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] md:hidden cursor-pointer',
                  overDark
                    ? 'border-[var(--glass-border)] bg-white/10 text-paper hover:bg-white/18'
                    : 'border-haze bg-paper/80 text-ink hover:border-twilight'
                )}
              >
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MegaMenu />

      {/* Full-Height Mobile Navigation Sheet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent>
          <div className="border-b border-haze px-6 pt-6 pb-4">
            <SheetTitle className="font-display text-[2rem] leading-none tracking-[-0.02em] text-predawn">
              {NOMLYI_FACTS.brand}
            </SheetTitle>
            <SheetDescription className="mt-1.5 text-[13px] font-semibold tracking-[0.01em] text-ink/70">
              {NOMLYI_FACTS.tagline}
            </SheetDescription>
          </div>

          <div
            ref={sheetBodyRef}
            className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 space-y-7"
          >
            {MEGA_MENU_GROUPS.map((group) => (
              <div key={group.heading}>
                <h2 className="font-sans text-[13px] font-semibold tracking-[0.01em] text-twilight">
                  {group.heading}
                </h2>
                <ul className="mt-2.5 divide-y divide-haze/75">
                  {group.links.map((item) => (
                    <li key={item.to} data-sheet-link>
                      <Link
                        to={item.to}
                        onClick={closeAllMenus}
                        className="flex min-h-[44px] items-center justify-between py-2.5 text-[16px] font-semibold text-ink transition-colors hover:text-coral-ink active:scale-[0.99]"
                      >
                        <span>{item.label}</span>
                        <span className="text-[13px] font-semibold tracking-[0.01em] text-ink/55">
                          Explore
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div data-sheet-link className="border-t border-haze pt-5 text-[15px] text-ink/80">
              <a
                href={NOMLYI_FACTS.emailHref}
                className="inline-flex min-h-[44px] items-center font-semibold text-ink hover:text-coral-ink"
              >
                {NOMLYI_FACTS.email}
              </a>
              <a
                href={NOMLYI_FACTS.phoneHref}
                className="flex min-h-[44px] items-center tabular-nums text-ink/80 hover:text-ink"
              >
                {NOMLYI_FACTS.phone}
              </a>
            </div>
          </div>

          <div className="border-t border-haze bg-paper/92 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Button
              to="/contact"
              variant="hero"
              size="lg"
              magnetic={false}
              onClick={closeAllMenus}
              className="w-full"
            >
              Plan my visit
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
