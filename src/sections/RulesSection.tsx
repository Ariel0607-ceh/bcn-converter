import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Info } from 'lucide-react';
import { toHtmlSymbolic } from '@/lib/copticConverter';

function SymbolicExample({ bars }: { bars: 1 | 2 | 3 }) {
  const letter = 'ⲁ';

  return (
    <div className="coptic-font mb-1 flex items-baseline gap-3 text-2xl text-[#F0D9A0]">
      <span>{letter}<span className="text-[#C8A97E]">{bars}</span></span>
      <span aria-hidden="true" className="h-5 self-center border-l border-white/20" />
      <span
        role="img"
        aria-label={`LaTeX output for ${letter}${bars} with ${bars} overline${bars === 1 ? '' : 's'}`}
        dangerouslySetInnerHTML={{ __html: toHtmlSymbolic(`${letter}${bars}`) }}
      />
    </div>
  );
}

interface RuleCard {
  id: number;
  title: string;
  icon: React.ReactNode;
  accent: string;
  description: string;
  examples: Array<{ label: string; masc: string; fem: string; note?: string }>;
  detail: string;
}

const rules: RuleCard[] = [
  {
    id: 1,
    title: "Gendered Units & Tens",
    icon: <BookOpen className="w-5 h-5" />,
    accent: "#C8A97E",
    description: "Numbers 1-9 and 10-20 possess distinct Masculine and Feminine forms. Tens 30+ use neutral/masculine forms only.",
    detail: "This is the foundational gender rule of Coptic numerals. Only the basic units (1-9) and the first two tens (10, 20) carry gender distinctions. All higher tens (30-90) have a single neutral form used for both genders.",
    examples: [
      { label: "One", masc: "ⲟⲩⲁⲓ", fem: "ⲟⲩⲓ", note: "Unit 1" },
      { label: "Ten", masc: "ⲙⲏⲧ", fem: "ⲙⲏϯ", note: "Ten 10" },
      { label: "Twenty", masc: "ϫⲱⲧ", fem: "ϫⲱϯ", note: "Ten 20" },
      { label: "Thirty", masc: "ⲙⲁⲡ", fem: "ⲙⲁⲡ (same)", note: "Ten 30+ — neutral" },
    ],
  },
  {
    id: 2,
    title: "The Ordinal Prefix",
    icon: <Info className="w-5 h-5" />,
    accent: "#4A90E2",
    description: "Ordinals are formed by prefixing the cardinal name with ⲙⲁϩ (mah-). 'First' is the irregular form ϩⲟⲩⲓⲧ/ϩⲟⲩⲓϯ.",
    detail: "To convert any cardinal number to its ordinal form, simply prefix it with ⲙⲁϩ. The only exception is 'First', which has the special forms ϩⲟⲩⲓⲧ (masc) and ϩⲟⲩⲓϯ (fem) instead of the regular ⲙⲁϩ ⲟⲩⲁⲓ or ⲙⲁϩ ⲟⲩⲓ.",
    examples: [
      { label: "First", masc: "ϩⲟⲩⲓⲧ", fem: "ϩⲟⲩⲓϯ", note: "Irregular form" },
      { label: "Second", masc: "ⲙⲁϩ ⲥⲛⲁⲩ", fem: "ⲙⲁϩ ⲥⲛⲟⲩϯ", note: "Regular prefix" },
      { label: "Third", masc: "ⲙⲁϩ ϣⲟⲙⲧ", fem: "ⲙⲁϩ ϣⲟⲙϯ", note: "Regular prefix" },
    ],
  },
  {
    id: 3,
    title: "Composite Numbers 21-99",
    icon: <ArrowRight className="w-5 h-5" />,
    accent: "#C8A97E",
    description: "Complex numbers combine the neutral ten with a gendered unit. Only the unit reflects gender; the ten stays neutral.",
    detail: "For numbers between 21 and 99, the tens part (30-90) always uses its neutral form, while the units part (1-9) reflects the chosen gender. The construction is simply [ten] + [unit] with a space between them.",
    examples: [
      { label: "21", masc: "ϫⲱⲧ ⲟⲩⲁⲓ", fem: "ϫⲱϯ ⲟⲩⲓ", note: "20 + 1" },
      { label: "35", masc: "ⲙⲁⲡ ϯⲟⲩ", fem: "ⲙⲁⲡ ⲧⲓⲉ", note: "30 + 5" },
      { label: "48", masc: "ϩⲙⲉ ϣⲙⲏⲛ", fem: "ϩⲙⲉ ϣⲙⲏⲛⲓ", note: "40 + 8" },
      { label: "67", masc: "ⲥⲉ ϣⲁϣϥ", fem: "ⲥⲉ ϣⲁϣϥⲓ", note: "60 + 7" },
    ],
  },
  {
    id: 4,
    title: "Hundreds & Higher",
    icon: <BookOpen className="w-5 h-5" />,
    accent: "#4A90E2",
    description: "Hundreds, thousands, and millions use neutral particles. The remainder may be gendered according to the standard rules.",
    detail: "100 is ϣⲉ. For 200+, use [unit] + ⲛϣⲉ. 1000 is ϣⲟ, 1,000,000 is ϣⲟⲛϣⲟ. Higher magnitudes prefix with the masculine unit followed by the magnitude particle. Remainders follow the same gender rules.",
    examples: [
      { label: "100", masc: "ϣⲉ", fem: "ϣⲉ (same)", note: "Neutral" },
      { label: "300", masc: "ϣⲟⲙⲧ ⲛϣⲉ", fem: "ϣⲟⲙⲧ ⲛϣⲉ (same)", note: "3 x 100" },
      { label: "1,000", masc: "ϣⲟ", fem: "ϣⲟ (same)", note: "Neutral" },
      { label: "1,000,000", masc: "ϣⲟⲛϣⲟ", fem: "ϣⲟⲛϣⲟ (same)", note: "Neutral" },
    ],
  },
];

export default function RulesSection() {
  const [expandedCard, setExpandedCard] = useState<number | null>(1);

  return (
    <section id="rules" className="relative scroll-mt-[100px] px-4 py-12 sm:scroll-mt-14 sm:py-24">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A97E] mb-4">The Codex</p>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Grammatical <span className="gold-gradient-text">Rules</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Master the structural elegance of the Coptic number system
          </p>
        </motion.div>

        {/* Rules Cards */}
        <div className="space-y-4">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div
                className="glass-panel rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-[#C8A97E]/30"
                onClick={() => setExpandedCard(expandedCard === rule.id ? null : rule.id)}
              >
                {/* Card Header */}
                <div className="flex items-start gap-3 p-4 sm:items-center sm:gap-4 sm:p-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${rule.accent}20`, color: rule.accent }}
                  >
                    {rule.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-medium text-white">{rule.title}</h3>
                    <p className="text-sm text-[#A0A0A0] mt-1">{rule.description}</p>
                  </div>
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 flex-shrink-0"
                    style={{
                      transform: expandedCard === rule.id ? 'rotate(90deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ArrowRight className="w-4 h-4 text-[#A0A0A0]" />
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedCard === rule.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.4 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-4 sm:p-6 sm:pt-4">
                      <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                        {rule.detail}
                      </p>

                      {/* Examples Table */}
                      <div role="region" aria-label={`${rule.title} examples`} tabIndex={0} className="overflow-x-auto -mx-2 px-2">
                        <table className="w-full min-w-[500px]">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-[#A0A0A0]">
                                Number
                              </th>
                              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-[#C8A97E]">
                                Masculine
                              </th>
                              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-[#C8A97E]">
                                Feminine
                              </th>
                              <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-[#A0A0A0]">
                                Note
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rule.examples.map((example, i) => (
                              <tr
                                key={i}
                                className="border-b border-white/5 hover:bg-white/5 transition-colors"
                              >
                                <td className="py-3 px-4 text-white font-medium text-sm">{example.label}</td>
                                <td className="py-3 px-4 coptic-font text-[#F0D9A0] text-sm">{example.masc}</td>
                                <td className="py-3 px-4 coptic-font text-[#F0D9A0] text-sm">{example.fem}</td>
                                <td className="py-3 px-4 text-sm text-[#A0A0A0]">{example.note}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Symbolic Numeral System Note */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 glass-panel rounded-2xl p-4 sm:p-6 md:p-8"
        >
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#C8A97E]/20 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-[#C8A97E]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium text-white mb-3">Symbolic Numeral System</h3>
              <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
              Coptic symbolic numerals use 24 Greek letters and 6 additional letters inherited from older Egyptian/Demotic writing traditions, with overline bars to indicate 
                magnitude. The number of bars above each letter indicates its place value:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-black/40 rounded-xl p-4 border border-white/10">
                  <div className="text-xs uppercase tracking-wider text-[#A0A0A0] mb-2">1 bar (1-999)</div>
                  <SymbolicExample bars={1} />
                  <div className="text-[10px] text-[#A0A0A0]">alphabet + 1 = alphabet with one bar on top</div>
                  <div className="text-xs text-[#A0A0A0] mt-1">Units position</div>
                </div>
                <div className="bg-black/40 rounded-xl p-4 border border-white/10">
                  <div className="text-xs uppercase tracking-wider text-[#A0A0A0] mb-2">2 bars (1,000-999,999)</div>
                  <SymbolicExample bars={2} />
                  <div className="text-[10px] text-[#A0A0A0]">alphabet + 2 = alphabet with two bars on top</div>
                  <div className="text-xs text-[#A0A0A0] mt-1">Thousands position</div>
                </div>
                <div className="bg-black/40 rounded-xl p-4 border border-white/10">
                  <div className="text-xs uppercase tracking-wider text-[#A0A0A0] mb-2">3 bars (1,000,000+)</div>
                  <SymbolicExample bars={3} />
                  <div className="text-[10px] text-[#A0A0A0]">alphabet + 3 = alphabet with three bars on top</div>
                  <div className="text-xs text-[#A0A0A0] mt-1">Millions position</div>
                </div>
              </div>
                <p className="text-[#A0A0A0] text-sm leading-relaxed mt-6 border-t border-white/10 pt-6">
                  The digit beside the letter shows how many overlines to draw in handwritten or typeset documents. LaTeX Output shows those bars stacked above the letter.
                </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
