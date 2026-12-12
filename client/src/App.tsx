import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { CustomCursor } from './components/layout/CustomCursor';
import { Footer } from './components/layout/Footer';
import { GoToTopButton } from './components/layout/GoToTopButton';
import { Header } from './components/layout/Header';
import { MobilePlanBar } from './components/layout/MobilePlanBar';
import { SkyArcBackdrop } from './components/layout/SkyArcBackdrop';
import { TooltipProvider } from './components/ui/tooltip';
import { UIProvider, useUI } from './context/UIContext';
import { useLenis } from './hooks/useLenis';
import { getRouteMeta, routeHasDarkHero } from './lib/utils';
import { AppRoutes } from './routes';

function updateMetaTag(selector: string, content: string, attr: 'name' | 'property' = 'name', attrValue?: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el && attrValue) {
    el = document.createElement('meta');
    el.setAttribute(attr, attrValue);
    document.head.appendChild(el);
  }
  if (el) el.setAttribute('content', content);
}

function updateCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function getDynamicSpaceSeo(pathname: string): { title: string; description: string } | null {
  const clean = pathname.replace(/\/+$/, '');
  switch (clean) {
    case '/spaces/patedor':
      return {
        title: 'Patedor (Naddi): Coliving, Coworking & Wellness - Nomlyi',
        description:
          'Private coliving rooms, dependable fibre coworking, seasonal kitchen and open-air terrace yoga on Satovari Road, Naddi in Dharamshala.',
      };
    case '/spaces/bhagsu':
      return {
        title: 'Bhagsu House: Hillside Coliving, Desks & Café - Nomlyi',
        description:
          'Walkable village coliving rooms, quiet daylight work tables and shared evening meals in Bhagsunag, Dharamshala hills.',
      };
    case '/spaces/lower-dharamkot':
      return {
        title: 'Lower Dharamkot Road: Daylight Coworking Café - Nomlyi',
        description:
          'Solid cedar work tables, reliable Wi-Fi, power at every seat, and single-estate coffee along the pine path between Bhagsu and Dharamkot.',
      };
    default:
      return null;
  }
}

function updateBreadcrumbSchema(origin: string, cleanPath: string, pageTitle: string) {
  let script = document.getElementById('nomlyi-breadcrumbs') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'nomlyi-breadcrumbs';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const items: Array<{ '@type': 'ListItem'; position: number; name: string; item: string }> = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
  ];

  if (cleanPath.startsWith('/spaces/') && cleanPath !== '/spaces') {
    items.push({ '@type': 'ListItem', position: 2, name: 'Spaces', item: `${origin}/spaces` });
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: pageTitle.split(' - Nomlyi')[0],
      item: `${origin}${cleanPath}`,
    });
  } else if (cleanPath !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: pageTitle.split(' - Nomlyi')[0],
      item: `${origin}${cleanPath}`,
    });
  }

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  });
}

function AppShell() {
  const location = useLocation();
  const { megaMenuOpen, mobileMenuOpen } = useUI();

  useLenis({
    locked: megaMenuOpen || mobileMenuOpen,
    pathname: location.pathname,
  });

  useEffect(() => {
    const meta = getRouteMeta(location.pathname);
    const spaceSeo = getDynamicSpaceSeo(location.pathname);
    const title = spaceSeo?.title ?? (meta ? meta.title : 'Page Not Found - Nomlyi');
    const description =
      spaceSeo?.description ??
      (meta
        ? meta.description
        : 'This mountain trail does not exist. Explore Nomlyi spaces in Dharamshala.');
    const origin = window.location.origin;
    const cleanPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const canonicalUrl = `${origin}${cleanPath}`;
    const shareImage = `${origin}${import.meta.env.BASE_URL}src/assets/images/himalayan_first_light_hills_1796975946687.webp`;

    document.title = title;
    updateCanonical(canonicalUrl);
    updateBreadcrumbSchema(origin, cleanPath, title);
    updateMetaTag('meta[name="description"]', description);
    updateMetaTag('meta[property="og:title"]', title, 'property', 'og:title');
    updateMetaTag('meta[property="og:description"]', description, 'property', 'og:description');
    updateMetaTag('meta[property="og:url"]', canonicalUrl, 'property', 'og:url');
    updateMetaTag('meta[property="og:image"]', shareImage, 'property', 'og:image');
    updateMetaTag('meta[name="twitter:title"]', title, 'name', 'twitter:title');
    updateMetaTag('meta[name="twitter:description"]', description, 'name', 'twitter:description');
    updateMetaTag('meta[name="twitter:image"]', shareImage, 'name', 'twitter:image');
    updateMetaTag(
      'meta[name="theme-color"]',
      routeHasDarkHero(location.pathname) ? '#0B1B3F' : '#F5F8FC'
    );
  }, [location.pathname]);

  return (
    <TooltipProvider delayDuration={180} skipDelayDuration={120}>
      <SkyArcBackdrop />
      <div className="relative flex min-h-screen flex-col bg-transparent text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-[var(--radius-pill)] focus:bg-coral focus:px-4 focus:py-2.5 focus:text-[15px] focus:font-semibold focus:text-coral-on focus:shadow-[var(--shadow-lg)]"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <AppRoutes />
        </main>

        <Footer />
        <MobilePlanBar />
        <GoToTopButton />
        <CustomCursor />
        <Toaster
          position="bottom-right"
          offset={24}
          mobileOffset={86}
          closeButton
          toastOptions={{
            style: {
              background: '#FFFFFF',
              color: '#0B1B3F',
              border: '1px solid #D9E3F2',
              borderRadius: '14px',
              boxShadow: '0 2px 4px rgba(11,27,63,.05), 0 12px 24px -6px rgba(11,27,63,.14)',
              fontFamily: 'var(--font-sans)',
            },
          }}
        />
      </div>
    </TooltipProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <UIProvider>
        <AppShell />
      </UIProvider>
    </BrowserRouter>
  );
}
