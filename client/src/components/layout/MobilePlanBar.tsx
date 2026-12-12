import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useUI } from '../../context/UIContext';

/**
 * Sticky mobile "Plan my visit" bar anchored cleanly with safe-area padding.
 * Hidden on desktop, when the mobile menu sheet is open, and on /contact.
 */
export function MobilePlanBar() {
  const { pathname } = useLocation();
  const { mobileMenuOpen } = useUI();

  if (mobileMenuOpen || pathname === '/contact') {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[65] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="glass-snow pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-3 rounded-[var(--radius-pill)] py-1.5 pr-1.5 pl-4 text-ink shadow-[var(--shadow-lg)]">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold tracking-[0.01em] text-coral-ink">
            Dharamshala Hills
          </p>
          <p className="truncate text-xs text-ink/75">Host confirms availability</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-pill)] bg-coral px-4 py-2 text-[15px] font-semibold text-coral-on shadow-[var(--shadow-glow)] transition-transform duration-150 ease-[var(--ease-out-expo)] active:scale-[0.97]"
        >
          <span>Plan my visit</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </Link>
      </div>
    </div>
  );
}
