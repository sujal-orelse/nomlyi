import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type CursorVariant = 'default' | 'link' | 'view';

interface UIContextValue {
  megaMenuOpen: boolean;
  setMegaMenuOpen: (open: boolean) => void;
  toggleMegaMenu: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  closeAllMenus: () => void;
  cursorVariant: CursorVariant;
  cursorLabel: string;
  setCursorState: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');
  const [cursorLabel, setCursorLabel] = useState('');

  const toggleMegaMenu = useCallback(() => {
    setMegaMenuOpen((prev) => !prev);
    setMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
    setMegaMenuOpen(false);
  }, []);

  const closeAllMenus = useCallback(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, []);

  const setCursorState = useCallback((variant: CursorVariant, label = '') => {
    setCursorVariant(variant);
    setCursorLabel(label);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorVariant('default');
    setCursorLabel('');
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAllMenus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAllMenus]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = megaMenuOpen || mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [megaMenuOpen, mobileMenuOpen]);

  const value = useMemo<UIContextValue>(
    () => ({
      megaMenuOpen,
      setMegaMenuOpen,
      toggleMegaMenu,
      mobileMenuOpen,
      setMobileMenuOpen,
      toggleMobileMenu,
      closeAllMenus,
      cursorVariant,
      cursorLabel,
      setCursorState,
      resetCursor,
    }),
    [
      megaMenuOpen,
      mobileMenuOpen,
      toggleMegaMenu,
      toggleMobileMenu,
      closeAllMenus,
      cursorVariant,
      cursorLabel,
      setCursorState,
      resetCursor,
    ]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used inside UIProvider');
  }
  return ctx;
}
