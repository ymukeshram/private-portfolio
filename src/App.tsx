import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import InternshipsPage from './pages/Internships';
import CertificationsPage from './pages/Certifications';
import ProjectsPage from './pages/Projects';
import SkillsPage from './pages/Skills';
import AchievementsPage from './pages/Achievements';
import BackgroundParticles from './components/BackgroundParticles';

const Admin = lazy(() => import('./pages/Admin'));
const STUDIO_ROUTE = '/console-mr-9x7k';

function AppContent() {
  const location = useLocation();
  const isConsoleRoute = location.pathname.startsWith(STUDIO_ROUTE);

  return (
    <>
      {!isConsoleRoute && <BackgroundParticles />}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path={STUDIO_ROUTE} element={<Admin />} />
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
