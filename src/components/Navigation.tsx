import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, BookOpen, ScrollText, ArrowUp } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

const navItems = [
  { id: 'converter', label: 'Converter', icon: <Calculator className="w-4 h-4" /> },
  { id: 'rules', label: 'Rules', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'reference', label: 'Reference', icon: <ScrollText className="w-4 h-4" /> },
];

export default function Navigation({ activeSection }: NavigationProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Navigation Bar - Always visible */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-[#C8A97E] hover:text-[#F0D9A0] transition-colors"
            >
              <span className="coptic-font text-lg">ⲁ</span>
              <span className="text-xs sm:text-sm font-medium">Coptic Numerals</span>
            </button>

            {/* Nav Links */}
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-[#C8A97E]'
                      : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="topNavIndicator"
                      className="absolute inset-0 bg-[#C8A97E]/10 border border-[#C8A97E]/30 rounded-lg"
                      transition={{ type: 'spring', duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.icon}</span>
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#111]/80 backdrop-blur-xl rounded-full border border-white/10 flex items-center justify-center text-[#C8A97E] hover:bg-[#C8A97E] hover:text-black transition-all duration-300 shadow-2xl"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </>
  );
}
