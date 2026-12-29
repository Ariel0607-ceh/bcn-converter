import { motion } from 'framer-motion';

interface HeroSectionProps {
  onScrollToConverter: () => void;
}

export default function HeroSection({ onScrollToConverter }: HeroSectionProps) {
  return (
    <section className="relative min-h-[calc(100svh-100px)] flex items-center justify-center overflow-hidden py-10 sm:min-h-screen sm:py-0">
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#C8A97E] mb-4 sm:mb-6"
          >
            Ancient Linguistics, Modern Interface
          </motion.p>
          
          <h1 className="text-[clamp(2rem,10vw,3rem)] sm:text-6xl md:text-7xl lg:text-8xl font-light text-white mb-4 leading-tight">
            <span className="gold-gradient-text neon-glow">COPTIC</span>
            <br />
            <span className="text-white">NUMERALS</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-base sm:text-lg md:text-xl text-[#A0A0A0] max-w-2xl mx-auto mt-5 sm:mt-8 leading-relaxed"
          >
            Decode the sacred numeric language of ancient Egypt. 
            Convert modern numbers into symbolic characters and linguistic names 
            with precise gender distinctions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-8 sm:mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <button
              onClick={onScrollToConverter}
              className="group relative px-8 py-4 bg-transparent border border-[#C8A97E] text-[#C8A97E] rounded-full hover:bg-[#C8A97E] hover:text-black transition-all duration-500 text-sm uppercase tracking-widest font-medium overflow-hidden"
            >
              <span className="relative z-10">Begin Exploration</span>
              <div className="absolute inset-0 bg-[#C8A97E] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </button>
            <a
              href="./transliterator/"
              className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium text-[#C8A97E] hover:bg-[#C8A97E]/10 hover:text-[#F0D9A0]"
            >
              Coptic Transliterator
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
