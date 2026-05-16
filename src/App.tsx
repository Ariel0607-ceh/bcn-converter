import { useState, useEffect, useCallback } from 'react';
import ParticleBackground from '@/components/ParticleBackground';
import Navigation from '@/components/Navigation';
import HeroSection from '@/sections/HeroSection';
import ConverterSection from '@/sections/ConverterSection';
import RulesSection from '@/sections/RulesSection';
import ReferenceSection from '@/sections/ReferenceSection';
import FooterSection from '@/sections/FooterSection';

function App() {
  const [activeSection, setActiveSection] = useState('');

  const handleScroll = useCallback(() => {
    const sections = ['converter', 'rules', 'reference'];
    let current = '';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) {
          current = id;
        }
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToConverter = () => {
    const element = document.getElementById('converter');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* 3D Particle Background */}
      <ParticleBackground />

      {/* Main Content - pt-14 accounts for fixed top nav */}
      <main className="relative z-10 pt-14">
        <HeroSection onScrollToConverter={scrollToConverter} />
        <ConverterSection />
        <RulesSection />
        <ReferenceSection />
        <FooterSection />
      </main>

      {/* Navigation */}
      <Navigation activeSection={activeSection} />
    </div>
  );
}

export default App;
