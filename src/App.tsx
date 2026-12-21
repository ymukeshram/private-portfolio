import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import BackgroundParticles from './components/BackgroundParticles';

const Admin = lazy(() => import('./pages/Admin'));
const InternshipsPage = lazy(() => import('./pages/Internships'));
const CertificationsPage = lazy(() => import('./pages/Certifications'));
const ProjectsPage = lazy(() => import('./pages/Projects'));
const SkillsPage = lazy(() => import('./pages/Skills'));
const AchievementsPage = lazy(() => import('./pages/Achievements'));

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <BackgroundParticles />}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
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
