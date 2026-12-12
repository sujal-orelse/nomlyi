import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToTop } from '../../hooks/useLenis';
import { cn } from '../../lib/utils';

/**
 * Theme-matched Alpenglow Go-To-Top button (arrow-only, 44x44px hit target).
 * Sits above MobilePlanBar on mobile and clears bottom-right corner on desktop.
 */
export function GoToTopButton() {
  const reducedMotion = useReducedMotion();
  const { mobileMenuOpen, megaMenuOpen } = useUI();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (mobileMenuOpen || megaMenuOpen) return null;

  return (
    <button
      type="button"
      onClick={() => scrollToTop(reducedMotion)}
      aria-label="Scroll back to top"
      className={cn(
        'glass-snow fixed right-4 bottom-[5.25rem] z-[64] inline-flex h-11 w-11 items-center justify-center rounded-full text-predawn shadow-[var(--shadow-md)] transition-[opacity,transform,border-color,background-color] duration-200 ease-[var(--ease-out-expo)] active:scale-[0.97] hover:border-coral hover:bg-paper md:right-6 md:bottom-6 cursor-pointer',
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      )}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
    </button>
  );
}
