import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PageTransition } from './components/layout/PageTransition';
import { HomePage } from './pages/HomePage';

const SpacesPage = lazy(() => import('./pages/SpacesPage').then((m) => ({ default: m.SpacesPage })));
const SpaceDetailPage = lazy(() =>
  import('./pages/SpaceDetailPage').then((m) => ({ default: m.SpaceDetailPage }))
);
const StaysPage = lazy(() => import('./pages/StaysPage').then((m) => ({ default: m.StaysPage })));
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const WellnessPage = lazy(() =>
  import('./pages/WellnessPage').then((m) => ({ default: m.WellnessPage }))
);
const CafesPage = lazy(() => import('./pages/CafesPage').then((m) => ({ default: m.CafesPage })));
const ExperiencesPage = lazy(() =>
  import('./pages/ExperiencesPage').then((m) => ({ default: m.ExperiencesPage }))
);
const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const TeamsPage = lazy(() => import('./pages/TeamsPage').then((m) => ({ default: m.TeamsPage })));
const SabbaticalsPage = lazy(() =>
  import('./pages/SabbaticalsPage').then((m) => ({ default: m.SabbaticalsPage }))
);
const DestinationsPage = lazy(() =>
  import('./pages/DestinationsPage').then((m) => ({ default: m.DestinationsPage }))
);
const NomiPage = lazy(() => import('./pages/NomiPage').then((m) => ({ default: m.NomiPage })));
const OnePage = lazy(() => import('./pages/OnePage').then((m) => ({ default: m.OnePage })));
const CommunityPage = lazy(() =>
  import('./pages/CommunityPage').then((m) => ({ default: m.CommunityPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const PartnersPage = lazy(() =>
  import('./pages/PartnersPage').then((m) => ({ default: m.PartnersPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return <div aria-busy="true" className="min-h-[65vh] bg-snow" />;
}

export function AppRoutes() {
  return (
    <PageTransition>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/spaces" element={<SpacesPage />} />
          <Route path="/spaces/:slug" element={<SpaceDetailPage />} />
          <Route path="/stays" element={<StaysPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/wellness" element={<WellnessPage />} />
          <Route path="/cafes" element={<CafesPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/sabbaticals" element={<SabbaticalsPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/nomi" element={<NomiPage />} />
          <Route path="/one" element={<OnePage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* Friendly aliases from reference site URLs */}
          <Route path="/coliving" element={<Navigate to="/stays" replace />} />
          <Route path="/coworking" element={<Navigate to="/work" replace />} />
          <Route path="/activities" element={<Navigate to="/experiences" replace />} />
          <Route path="/one-access" element={<Navigate to="/one" replace />} />
          <Route path="/enquire" element={<Navigate to="/contact" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </PageTransition>
  );
}
