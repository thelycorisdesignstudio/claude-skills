import { useState, useEffect, useCallback, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Marketplace from './pages/Marketplace';
import Guides from './pages/Guides';
import GuideDetail from './pages/GuideDetail';
import Shortcuts from './pages/Shortcuts';
import Stacks from './pages/Stacks';
import AntiPatterns from './pages/AntiPatterns';
import Search from './pages/Search';
import NotFound from './pages/NotFound';
import Toast from './components/Toast';

export default function App() {
  const [toast, setToast] = useState({ show: false, msg: '' });
  const [scrollProgress, setScrollProgress] = useState(0);
  const progressRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 2800);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(scrollTop / docHeight, 1));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        ref={progressRef}
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/browse" element={<Marketplace showToast={showToast} />} />
        <Route path="/browse/:categoryId" element={<Marketplace showToast={showToast} />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<GuideDetail />} />
        <Route path="/shortcuts" element={<Shortcuts />} />
        <Route path="/stacks" element={<Stacks showToast={showToast} />} />
        <Route path="/anti-patterns" element={<AntiPatterns showToast={showToast} />} />
        <Route path="/search" element={<Search showToast={showToast} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toast show={toast.show} msg={toast.msg} />
    </>
  );
}
