import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ScrollAnimations from './components/Layout/ScrollAnimations.jsx';
import NamasteAwards from './pages/NamasteAwards.jsx';
import PageTemplate from './pages/PageTemplate.jsx';

const RouteScroll = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }

      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

const App = () => {
  return (
    <main>
      <RouteScroll />
      <ScrollAnimations />
      <Routes>
        <Route path="/" element={<NamasteAwards />} />
        <Route path="/namaste-awards" element={<NamasteAwards />} />
        <Route path="/contact" element={<PageTemplate type="contact" />} />
        <Route path="/privacy-policy" element={<PageTemplate slug="privacy-policy" />} />
        <Route path="/terms-of-use" element={<PageTemplate slug="terms-of-use" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
};

export default App;
