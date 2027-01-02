import { motion } from 'framer-motion';
import { Heart, Code, BookOpen } from 'lucide-react';

// Instagram SVG icon
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

// WhatsApp SVG icon — geometrically centered
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

export default function FooterSection() {
  return (
    <footer className="relative py-16 px-4 border-t border-white/10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative Coptic chars */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="coptic-font text-3xl text-[#C8A97E]/30">ⲁ</span>
            <span className="coptic-font text-3xl text-[#C8A97E]/50">ⲃ</span>
            <span className="coptic-font text-3xl text-[#C8A97E]/70">ⲅ</span>
            <span className="coptic-font text-3xl text-[#C8A97E]">ⲇ</span>
            <span className="coptic-font text-3xl text-[#C8A97E]/70">ⲉ</span>
            <span className="coptic-font text-3xl text-[#C8A97E]/50">ⲋ</span>
            <span className="coptic-font text-3xl text-[#C8A97E]/30">ⲍ</span>
          </div>

          <h3 className="text-2xl font-light text-white mb-4">
            Preserving the <span className="gold-gradient-text">Linguistic Heritage</span> of Egypt
          </h3>

          <p className="text-[#A0A0A0] text-sm max-w-lg mx-auto leading-relaxed mb-8">
            The Coptic numeral system represents one of the oldest continuous numeric traditions 
            in human history, bridging ancient Egyptian hieroglyphic mathematics with 
            Hellenistic Greek notation.
          </p>

          {/* Info badges - stack on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm text-[#A0A0A0]">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#C8A97E]" />
              <span>Bohairic Coptic</span>
            </div>
            <div className="w-8 sm:w-px h-px sm:h-4 bg-white/20" />
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-[#C8A97E]" />
              <span>Interactive Reference</span>
            </div>
            <div className="w-8 sm:w-px h-px sm:h-4 bg-white/20" />
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#C8A97E]" />
              <span>Open Knowledge</span>
            </div>
          </div>

          {/* Contact links */}
          <div className="mt-10">
            <p className="text-xs uppercase tracking-wider text-[#A0A0A0] mb-4">Get in Touch</p>
            <div className="flex items-center justify-center gap-5">
              <a
                href="https://www.instagram.com/hnnaufal_.330?igsh=MThwcmJkbjYweTEzdQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-[#A0A0A0] group-hover:border-[#C8A97E]/50 group-hover:text-[#C8A97E] transition-all duration-300">
                  <InstagramIcon className="w-5 h-5" />
                </div>
                <span className="text-xs text-[#A0A0A0] group-hover:text-[#C8A97E] transition-colors">Instagram</span>
              </a>
              <a
                href="https://wa.me/qr/GDYZ2XQO7XYHP1"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-[#A0A0A0] group-hover:border-[#C8A97E]/50 group-hover:text-[#C8A97E] transition-all duration-300">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <span className="text-xs text-[#A0A0A0] group-hover:text-[#C8A97E] transition-colors">WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-xs text-[#555]">
              Coptic Numerals Converter &mdash; Bridging Ancient and Modern
            </p>
            <p className="mt-2 text-xs text-[#A0A0A0]">
              Maintained by <span className="font-medium text-[#C8A97E]">Si Pusak Puteh</span>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
