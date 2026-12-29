import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookMarked } from 'lucide-react';
import LatexToggle from '@/components/LatexToggle';
import {
  generateReferenceData,
  generateMilestoneData,
  toHtmlSymbolic,
} from '@/lib/copticConverter';

const ITEMS_PER_PAGE = 20;

function ReferenceSymbol({ symbol, latexMode }: { symbol: string; latexMode: boolean }) {
  return latexMode
    ? <span dangerouslySetInnerHTML={{ __html: toHtmlSymbolic(symbol) }} />
    : symbol;
}

export default function ReferenceSection() {
  const [currentPage, setCurrentPage] = useState(0);
  const [activeTab, setActiveTab] = useState<'full' | 'milestones'>('full');
  const [latexMode, setLatexMode] = useState(false);

  const fullData = useMemo(() => generateReferenceData(), []);
  const milestoneData = useMemo(() => generateMilestoneData(), []);

  const displayData = activeTab === 'full' ? fullData : milestoneData;
  const totalPages = Math.ceil(displayData.length / ITEMS_PER_PAGE);
  const paginatedData = displayData.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );

  const handleTabChange = (tab: 'full' | 'milestones') => {
    setActiveTab(tab);
    setCurrentPage(0);
  };

  return (
    <section id="reference" className="relative scroll-mt-[100px] px-4 py-12 sm:scroll-mt-14 sm:py-24">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A97E] mb-4">The Scroll</p>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Complete <span className="gold-gradient-text">Reference</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Lookup any number and its Coptic representations from 1 to 900,000,000
          </p>
        </motion.div>

        {/* Tab Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="flex bg-black/40 rounded-xl p-1 border border-white/10">
            <button
              onClick={() => handleTabChange('full')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'full'
                  ? 'bg-[#C8A97E] text-black'
                  : 'text-[#A0A0A0] hover:text-white'
              }`}
            >
              1-100
            </button>
            <button
              onClick={() => handleTabChange('milestones')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'milestones'
                  ? 'bg-[#C8A97E] text-black'
                  : 'text-[#A0A0A0] hover:text-white'
              }`}
            >
              Milestones
            </button>
          </div>
          <LatexToggle enabled={latexMode} onToggle={() => setLatexMode(!latexMode)} />
        </motion.div>

        {/* Table - 1-100 View */}
        {activeTab === 'full' && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-panel rounded-2xl overflow-hidden"
          >
            <p className="px-4 py-2 text-xs text-[#A0A0A0] border-b border-white/10 md:hidden">
              Swipe to see all columns
            </p>
            <div role="region" aria-label="Coptic numeral reference" tabIndex={0} className="overflow-x-auto">
              <div className="min-w-[42rem]">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-0 border-b border-white/10 bg-white/5">
                  <div className="col-span-2 px-4 py-4 text-xs uppercase tracking-wider text-[#A0A0A0] font-medium text-center">
                    NUMBER
                  </div>
                  <div className="col-span-3 px-4 py-4 text-xs uppercase tracking-wider text-[#C8A97E] font-medium text-center">
                    Symbol (Masc)
                  </div>
                  <div className="col-span-2 px-4 py-4 text-xs uppercase tracking-wider text-[#C8A97E] font-medium text-center">
                    Symbol (Fem)
                  </div>
                  <div className="col-span-3 px-4 py-4 text-xs uppercase tracking-wider text-[#A0A0A0] font-medium text-center">
                    Name (Masc)
                  </div>
                  <div className="col-span-2 px-4 py-4 text-xs uppercase tracking-wider text-[#A0A0A0] font-medium text-center">
                    Name (Fem)
                  </div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-white/5">
                  {paginatedData.map((item, index) => (
                    <motion.div
                      key={item.number}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      className={`grid grid-cols-12 gap-0 hover:bg-white/5 transition-colors ${
                        index % 2 === 0 ? 'bg-white/[0.02]' : ''
                      }`}
                    >
                      <div className="col-span-2 px-4 py-3 text-white font-medium text-sm text-center">
                        {item.number.toLocaleString()}
                      </div>
                      <div className="col-span-3 px-4 py-3 coptic-font text-[#F0D9A0] text-sm text-center overflow-hidden text-ellipsis">
                        <ReferenceSymbol symbol={item.mascSymbol} latexMode={latexMode} />
                      </div>
                      <div className="col-span-2 px-4 py-3 coptic-font text-[#F0D9A0] text-sm text-center overflow-hidden text-ellipsis">
                        <ReferenceSymbol symbol={item.femSymbol} latexMode={latexMode} />
                      </div>
                      <div className="col-span-3 px-4 py-3 coptic-font text-white/80 text-sm text-center overflow-hidden text-ellipsis">
                        {item.mascName}
                      </div>
                      <div className="col-span-2 px-4 py-3 coptic-font text-white/80 text-sm text-center overflow-hidden text-ellipsis">
                        {item.femName}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Table - Milestones View (no masc/fem, neutral only) */}
        {activeTab === 'milestones' && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-panel rounded-2xl overflow-hidden"
          >
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-0 border-b border-white/10 bg-white/5">
              <div className="col-span-4 sm:col-span-3 px-2 sm:px-4 py-4 text-xs uppercase tracking-wider text-[#A0A0A0] font-medium text-center">
                NUMBER
              </div>
              <div className="col-span-4 sm:col-span-6 px-2 sm:px-4 py-4 text-xs uppercase tracking-wider text-[#C8A97E] font-medium text-center">
                Symbol
              </div>
              <div className="col-span-4 sm:col-span-3 px-2 sm:px-4 py-4 text-xs uppercase tracking-wider text-[#A0A0A0] font-medium text-center">
                Name
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-white/5">
              {paginatedData.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className={`grid grid-cols-12 gap-0 hover:bg-white/5 transition-colors ${
                    index % 2 === 0 ? 'bg-white/[0.02]' : ''
                  }`}
                >
                  <div className="col-span-4 sm:col-span-3 px-1 sm:px-4 py-3 text-white font-medium text-xs sm:text-sm text-center">
                    {item.number.toLocaleString()}
                  </div>
                  <div className="col-span-4 sm:col-span-6 px-2 sm:px-4 py-3 coptic-font text-[#F0D9A0] text-sm text-center overflow-hidden text-ellipsis">
                    <ReferenceSymbol symbol={item.mascSymbol} latexMode={latexMode} />
                  </div>
                  <div className="col-span-4 sm:col-span-3 px-2 sm:px-4 py-3 coptic-font text-white/80 text-sm text-center overflow-hidden text-ellipsis">
                    {item.mascName}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 mt-6 sm:gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              aria-label="Previous page"
              className="p-2 rounded-lg border border-white/10 text-[#A0A0A0] hover:text-white hover:border-[#C8A97E]/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i;
                } else if (currentPage < 3) {
                  pageNum = i;
                } else if (currentPage > totalPages - 3) {
                  pageNum = totalPages - 5 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    aria-current={currentPage === pageNum ? 'page' : undefined}
                    className={`w-8 h-10 rounded-lg text-sm font-medium transition-all sm:w-10 ${
                      currentPage === pageNum
                        ? 'bg-[#C8A97E] text-black'
                        : 'text-[#A0A0A0] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
              aria-label="Next page"
              className="p-2 rounded-lg border border-white/10 text-[#A0A0A0] hover:text-white hover:border-[#C8A97E]/50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Info Bar */}
        <div className="flex items-center justify-center mt-6 text-sm text-[#A0A0A0]">
          <div className="flex items-center gap-2">
            <BookMarked className="w-4 h-4" />
            <span>
              {activeTab === 'full'
                ? `Showing ${fullData.length} numbers`
                : `${milestoneData.length} milestone numbers (200 - 900,000,000)`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
