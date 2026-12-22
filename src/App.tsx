import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OdysseyProvider } from './context/OdysseyContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ParksPage } from './pages/ParksPage';
import { CruisesPage } from './pages/CruisesPage';
import { ExcursionsPage } from './pages/ExcursionsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PlanTripPage } from './pages/PlanTripPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <OdysseyProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/destinos" element={<DestinationsPage />} />
                <Route path="/destinos/:slug" element={<DestinationDetailPage />} />
                <Route path="/experiencias" element={<ExperiencesPage />} />
                <Route path="/parques" element={<ParksPage />} />
                <Route path="/cruzeiros" element={<CruisesPage />} />
                <Route path="/excursoes" element={<ExcursionsPage />} />
                <Route path="/excursões" element={<Navigate to="/excursoes" replace />} />
                <Route path="/sobre" element={<AboutPage />} />
                <Route path="/contato" element={<ContactPage />} />
                <Route path="/planeje-sua-viagem" element={<PlanTripPage />} />
                <Route path="/privacidade" element={<PrivacyPage />} />
                <Route path="/termos" element={<TermsPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </OdysseyProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
