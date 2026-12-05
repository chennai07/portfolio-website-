import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/common/CustomCursor';
import PageLoader from './components/common/PageLoader';
import BackToTop from './components/common/BackToTop';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import Veloce3DDemoPage from './pages/Veloce3DDemoPage';
import NexusPulseDemoPage from './pages/NexusPulseDemoPage';
import AetherUIDemoPage from './pages/AetherUIDemoPage';
import KinetixFlowDemoPage from './pages/KinetixFlowDemoPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-obsidian-950 dark:text-slate-100 transition-colors duration-300">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-0 noise-overlay"
            />
            <PageLoader />
            <CustomCursor />
            <Navbar />
            <div className="relative z-10">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/demos/veloce-3d" element={<Veloce3DDemoPage />} />
                <Route path="/demos/nexuspulse" element={<NexusPulseDemoPage />} />
                <Route path="/demos/aether-ui" element={<AetherUIDemoPage />} />
                <Route path="/demos/kinetix-flow" element={<KinetixFlowDemoPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
            <Footer />
            <BackToTop />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
