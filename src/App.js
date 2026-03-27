import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import About from './pages/About';
import TeamPage from './pages/TeamPage';
import Contact from './pages/Contact';
import Scene3D from './components/Scene3D';
import CustomCursor from './components/CustomCursor';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function AppContent() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScrollProgress = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / (totalScroll || 1)) * 100);
    };
    window.addEventListener('scroll', handleScrollProgress);

    // Initial Reveal logic
    const observerOptions = { threshold: 0.1 };
    const createObserver = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, observerOptions);

      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach(el => observer.observe(el));
      return observer;
    };

    let observer = createObserver();

    // Re-observe periodically or on route change for safety
    const interval = setInterval(() => {
        const revealElements = document.querySelectorAll('.reveal:not(.active)');
        revealElements.forEach(el => observer.observe(el));
    }, 1000);

    return () => {
      window.removeEventListener('scroll', handleScrollProgress);
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="App">
      <CustomCursor />
      <Analytics />
      <SpeedInsights />
      <SmoothScroll>
        <ScrollToTop />
        
        {/* Background Decor */}
        <div className="bg-ambient"></div>
        <div className="bg-ambient-2"></div>
        
        {/* Global 3D Canvas (Background) */}
        <div className="global-canvas-container" style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}>
           <Scene3D />
        </div>

        {/* Vertical Scroll Progress Overlay */}
        <div className="scroll-progress-container" style={{ display: scrollProgress > 1 ? 'block' : 'none' }}>
          <div className="scroll-progress-bar" style={{ height: `${scrollProgress}%` }}></div>
        </div>

        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </SmoothScroll>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
