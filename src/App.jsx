import { useCallback, useRef } from 'react';
import './App.css';
import ContactSection from './components/ContactSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollytellingStage from './components/ScrollytellingStage';
import FlexCarouselSection from './components/FlexCarouselSection';

export default function App() {
  const stageRef = useRef(null);

  const handleNavigate = useCallback((item) => {
    if (typeof item.scrollProgress === 'number' && stageRef.current) {
      const track = stageRef.current;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const maxScroll = Math.max(0, track.offsetHeight - window.innerHeight);
      const targetY = trackTop + item.scrollProgress * maxScroll;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    if (item.href && item.href.startsWith('#')) {
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  return (
    <div className="app-shell">
      <Navbar onNavigate={handleNavigate} />

      <main>
        <ScrollytellingStage stageRef={stageRef} />
        <FlexCarouselSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
