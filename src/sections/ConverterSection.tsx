import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, RotateCcw, ChevronDown } from 'lucide-react';
import LatexToggle from '@/components/LatexToggle';
import { copySymbolImage } from '@/lib/copySymbolImage';
import {
  convertNumber,
  renderSymbolicDisplay,
  toLatexSymbolic,
  toHtmlSymbolic,
  type Gender,
  type OutputFormat,
  type ConversionResults,
} from '@/lib/copticConverter';

const outputFormatOptions: { value: OutputFormat; label: string }[] = [
  { value: 'all', label: 'All Outputs' },
  { value: 'symbols', label: 'Symbolic Cardinal' },
  { value: 'symbols_ordinal', label: 'Symbolic Ordinal' },
  { value: 'symbols_all', label: 'All Symbolic' },
  { value: 'cardinal', label: 'Cardinal Names' },
  { value: 'ordinal', label: 'Ordinal Names' },
  { value: 'names_all', label: 'All Names' },
];

const genderOptions: { value: Gender; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'masc', label: 'Masculine' },
  { value: 'fem', label: 'Feminine' },
];

export default function ConverterSection() {
  const [number, setNumber] = useState<string>('45');
  const [gender, setGender] = useState<Gender>('all');
  const [format, setFormat] = useState<OutputFormat>('all');
  const [results, setResults] = useState<ConversionResults | string | null>(null);
  const [copyStatus, setCopyStatus] = useState<{ key: string; message: string } | null>(null);
  const copyTimeout = useRef<number | undefined>(undefined);
  const symbolOutputs = useRef<Record<string, HTMLDivElement | null>>({});
  const [showFormatDropdown, setShowFormatDropdown] = useState(false);
  const [latexMode, setLatexMode] = useState(true);

  const performConversion = useCallback(() => {
    const num = parseInt(number.replace(/,/g, ''));
    if (isNaN(num) || num < 1 || num > 999999999) {
      setResults('Please enter a valid number between 1 and 999,999,999');
      return;
    }
    const res = convertNumber(num, format, gender);
    setResults(res);
  }, [number, gender, format]);

  useEffect(() => {
    performConversion();
  }, [performConversion]);

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  const handleCopy = async (text: string, key: string, copyImage: boolean) => {
    let message: string;
    try {
      if (copyImage) {
        const output = symbolOutputs.current[key];
        if (!output) throw new Error('Output is no longer visible.');
        const name = key.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
        message = await copySymbolImage(output, `coptic-${number}-${name}.png`);
      } else {
        await navigator.clipboard.writeText(text);
        message = 'Text copied';
      }
    } catch {
      message = 'Copy failed';
    }
    window.clearTimeout(copyTimeout.current);
    setCopyStatus({ key, message });
    copyTimeout.current = window.setTimeout(() => setCopyStatus(null), 2500);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    if (val.length <= 9) setNumber(val);
  };

  const selectedFormatLabel = outputFormatOptions.find(o => o.value === format)?.label || 'All Outputs';

  return (
    <section id="converter" className="relative scroll-mt-[100px] px-4 py-12 sm:scroll-mt-14 sm:py-24">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A97E] mb-4">The Engine</p>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Interactive <span className="gold-gradient-text">Converter</span>
          </h2>
          <p className="text-[#A0A0A0] max-w-xl mx-auto">
            Enter any number from 1 to 999,999,999 and explore its Coptic representations
          </p>
        </motion.div>

        {/* Main Converter Panel */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-panel rounded-3xl p-4 sm:p-6 md:p-10"
        >
          {/* Input Row */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            {/* Number Input */}
            <div className="flex-1">
              <label htmlFor="converter-number" className="block text-sm text-[#A0A0A0] mb-2 uppercase tracking-wider">
                Enter Number
              </label>
              <div className="relative">
                <input
                  id="converter-number"
                  type="text"
                  inputMode="numeric"
                  value={number}
                  onChange={handleNumberChange}
                  placeholder="1 - 999,999,999"
                  className={`w-full input-terminal rounded-xl px-3 py-4 text-xl text-white placeholder:text-[#555] outline-none coptic-font sm:px-5 sm:text-2xl md:text-3xl ${number ? 'pr-24 sm:pr-28' : ''}`}
                />
                <div aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#555] text-xs sm:right-4 sm:text-sm">
                  {number ? parseInt(number).toLocaleString() : ''}
                </div>
              </div>
            </div>

            {/* Gender Toggle - 3 options */}
            <div className="lg:w-64">
              <label className="block text-sm text-[#A0A0A0] mb-2 uppercase tracking-wider">
                Gender Form
              </label>
              <div className="flex bg-black/40 rounded-xl p-1 border border-white/10">
                {genderOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setGender(option.value)}
                    className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      gender === option.value
                        ? 'bg-[#C8A97E] text-black'
                        : 'text-[#A0A0A0] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Format Selector */}
            <div className="lg:w-56">
              <label className="block text-sm text-[#A0A0A0] mb-2 uppercase tracking-wider">
                Output Format
              </label>
              <div className="relative">
                <button
                  onClick={() => setShowFormatDropdown(!showFormatDropdown)}
                  className="w-full flex items-center justify-between input-terminal rounded-xl px-4 py-3.5 text-white text-sm outline-none"
                >
                  <span>{selectedFormatLabel}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showFormatDropdown ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {showFormatDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-[#111] border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl"
                    >
                      {outputFormatOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setFormat(option.value);
                            setShowFormatDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                            format === option.value
                              ? 'bg-[#C8A97E]/20 text-[#C8A97E]'
                              : 'text-[#A0A0A0] hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div className="mb-6 flex justify-end">
            <LatexToggle enabled={latexMode} onToggle={() => setLatexMode(!latexMode)} />
          </div>

          {/* Results Display */}
          <AnimatePresence mode="wait">
            {typeof results === 'string' ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-6 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-center"
              >
                {results}
              </motion.div>
            ) : results && typeof results === 'object' ? (
              <motion.div
                key={`results-${gender}-${format}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {Object.entries(results).map(([key, value], index) => {
                  const isSymbolic = key.startsWith('Symbolic');
                  const displayValue =
                    latexMode && isSymbolic
                      ? toLatexSymbolic(value as string)
                      : renderSymbolicDisplay(value as string);
                  const copyAsImage = latexMode && isSymbolic;
                  const status = copyStatus?.key === key ? copyStatus.message : '';

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-panel-strong min-w-0 rounded-2xl p-4 sm:p-5 group hover:border-[#C8A97E]/40 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-[#A0A0A0]">{key}</div>
                          <div role="status" className="text-xs text-[#C8A97E]">{status}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(displayValue, key, copyAsImage)}
                          aria-label={`Copy ${key} as ${copyAsImage ? 'image' : 'text'}`}
                          title={copyAsImage ? 'Copy as PNG image' : 'Copy as text'}
                          className="flex w-11 shrink-0 items-center justify-center p-2 rounded-lg hover:bg-white/10 transition-colors text-[#A0A0A0] hover:text-[#C8A97E] sm:w-auto"
                        >
                          {status && status !== 'Copy failed' ? (
                            <Check className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {latexMode && isSymbolic ? (
                        <div
                          ref={(element) => { symbolOutputs.current[key] = element; }}
                          className="coptic-font text-2xl md:text-3xl text-[#F0D9A0] leading-normal break-all overflow-x-auto"
                          dangerouslySetInnerHTML={{ __html: toHtmlSymbolic(value as string) }}
                        />
                      ) : (
                        <div className="coptic-font text-2xl md:text-3xl text-[#F0D9A0] leading-relaxed break-all">
                          {displayValue}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Action Bar - simplified */}
          <div className="flex items-center justify-center mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 text-sm text-[#A0A0A0]">
              <RotateCcw className="w-4 h-4" />
              <span>Converting in real-time</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
