import { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ParticleBackground from '@/components/ParticleBackground';
import {
  setMode,
  resetCopticNumberMessage,
  transliterateSentence,
  getKeyMapping,
  getMultiCharMapping,
  getDictionaryEntries,
  getCustomDictionaryEntries,
  addDictionaryEntry,
  removeDictionaryEntry,
  loadCustomDictionary
} from './lib/transliterator';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
  Copy,
  Bookmark,
  ArrowLeft,
  Trash2,
  BookOpen,
  X,
  Check,
  History,
  Sparkles,
  Plus,
  Home,
  Type,
  AlignLeft,
  Keyboard,
  ScrollText
} from 'lucide-react';
import { toast } from 'sonner';

// Types
interface HistoryItem {
  id: string;
  mode: string;
  input: string;
  output: string;
  timestamp: number;
}

// Section Navigation Component
const SectionNav = ({ activeSection, onNavigate }: { activeSection: string; onNavigate: (section: string) => void }) => {
  const sections = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'input', label: 'Input', icon: Type },
    { id: 'output', label: 'Output', icon: AlignLeft },
    { id: 'history', label: 'History', icon: History },
    { id: 'dictionary', label: 'Dictionary', icon: BookOpen },
  ];

  return (
    <nav aria-label="Transliterator navigation" className="col-span-2 row-start-2">
      <div className="grid grid-cols-5 gap-1 lg:flex">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              type="button"
              aria-current={activeSection === section.id ? 'location' : undefined}
              onClick={() => onNavigate(section.id)}
              className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg border border-transparent px-0.5 py-1 text-[10px] font-medium transition-colors sm:flex-row sm:gap-2 sm:px-2 sm:text-sm lg:min-h-9 lg:px-3 ${
                activeSection === section.id
                  ? 'border-[#C8A97E]/30 bg-[#C8A97E]/10 text-[#C8A97E]'
                  : 'text-[#A0A0A0] hover:text-[#F0D9A0] hover:bg-[#C8A97E]/10'
              }`}
            >
              <Icon aria-hidden="true" className="w-4 h-4" />
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

function App() {
  const reduceMotion = useReducedMotion();
  // State
  const [mode, setModeState] = useState<'high' | 'low'>('high');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [showNumberMessage, setShowNumberMessage] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('mrcs-history') ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Dictionary state
  const [customDict, setCustomDict] = useState<Record<string, string>>({});
  const [newDictKey, setNewDictKey] = useState('');
  const [newDictValue, setNewDictValue] = useState('');
  const [showAddDict, setShowAddDict] = useState(false);

  // Refs for animations and navigation
  const heroRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const historySectionRef = useRef<HTMLDivElement>(null);
  const dictSectionRef = useRef<HTMLDivElement>(null);
  const outputScrollRef = useRef<HTMLDivElement>(null);

  // Load the custom dictionary from localStorage on mount.
  useEffect(() => {
    loadCustomDictionary();
    setCustomDict(getCustomDictionaryEntries());
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('mrcs-history', JSON.stringify(history));
  }, [history]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      const sections: Array<{ id: string; ref: React.RefObject<HTMLDivElement | null> }> = [
        { id: 'hero', ref: heroRef },
        { id: 'input', ref: inputRef },
        { id: 'output', ref: outputRef },
        { id: 'history', ref: historySectionRef },
        { id: 'dictionary', ref: dictSectionRef },
      ];

      for (const section of sections) {
        const el = section.ref.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= windowHeight / 2 && rect.bottom >= windowHeight / 2) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation handler
  const handleNavigate = (sectionId: string) => {
    const sectionMap: Record<string, React.RefObject<HTMLDivElement | null>> = {
      hero: heroRef,
      input: inputRef,
      output: outputRef,
      history: historySectionRef,
      dictionary: dictSectionRef,
    };

    const ref = sectionMap[sectionId];
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
    }
  };

  // Handle mode change
  const handleModeChange = (newMode: 'high' | 'low') => {
    setModeState(newMode);
    setMode(newMode === 'high');
  };

  // Handle transliteration
  const handleTransliterate = () => {
    if (!input.trim()) {
      toast.error('Please enter some text to transliterate');
      return;
    }

    resetCopticNumberMessage();
    const { result, showNumberMessage: showMsg } = transliterateSentence(input);
    setOutput(result);
    setShowNumberMessage(showMsg);

    // Scroll to output section
    handleNavigate('output');
  };

  // Handle copy
  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  // Handle save to history
  const handleSaveToHistory = () => {
    if (!output || !input) return;
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      mode: mode === 'high' ? 'High-Class Coptic' : 'Low-Class Coptic',
      input: input.slice(0, 100) + (input.length > 100 ? '...' : ''),
      output: output.slice(0, 100) + (output.length > 100 ? '...' : ''),
      timestamp: Date.now()
    };
    setHistory((prev) => [newItem, ...prev.slice(0, 19)]);
    toast.success('Saved to history!');
  };

  // Handle clear history
  const handleClearHistory = () => {
    setHistory([]);
    toast.success('History cleared!');
  };

  // Handle delete history item
  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  // Handle copy from history
  const handleCopyFromHistory = (outputText: string) => {
    navigator.clipboard.writeText(outputText);
    toast.success('Copied to clipboard!');
  };

  // Handle add dictionary entry
  const handleAddDictEntry = () => {
    const result = addDictionaryEntry(newDictKey, newDictValue);
    if (result.success) {
      toast.success(result.message);
      setNewDictKey('');
      setNewDictValue('');
      setShowAddDict(false);
      setCustomDict(getCustomDictionaryEntries());
    } else {
      toast.error(result.message);
    }
  };

  // Handle delete dictionary entry
  const handleDeleteDictEntry = (key: string) => {
    removeDictionaryEntry(key);
    setCustomDict(getCustomDictionaryEntries());
    toast.success(`Entry "${key}" removed`);
  };

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        handleTransliterate();
      }
      if (e.key === 'Escape') {
        setShowAddDict(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input]);

  const keyMapping = getKeyMapping();
  const multiCharMapping = getMultiCharMapping();
  const allDictEntries = getDictionaryEntries();
  const modeLabel = mode === 'high' ? 'High-Class Coptic' : 'Low-Class Coptic';

  return (
    <Sheet>
      <div className="relative min-h-screen overflow-x-hidden bg-black text-white [&_:focus-visible]:outline-[#C8A97E]">
        {!reduceMotion && <ParticleBackground />}

        {/* Persistent Header */}
        <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/60 backdrop-blur-xl">
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] grid-rows-[3.5rem_2.75rem] items-center gap-x-3 px-4 lg:flex lg:h-14 lg:justify-between">
            <a href="/" className="flex items-center gap-2 justify-self-start text-sm font-medium text-[#C8A97E] hover:text-[#F0D9A0]">
              <ArrowLeft aria-hidden="true" className="w-4 h-4" />
              Coptic Numerals
            </a>
            <SectionNav activeSection={activeSection} onNavigate={handleNavigate} />
            <SheetTrigger asChild>
              <button type="button" className="col-start-2 row-start-1 flex min-h-11 items-center gap-2 rounded-lg border border-[#C8A97E]/40 px-3 text-sm font-medium text-[#C8A97E] hover:bg-[#C8A97E]/10">
                <Keyboard aria-hidden="true" className="w-4 h-4" />
                Key Map
              </button>
            </SheetTrigger>
          </div>
        </header>

        <main>
          {/* Section 1: Hero + Mode Switch */}
          <section
            ref={heroRef}
            id="hero"
            className="relative flex min-h-[100svh] w-full items-center justify-center px-4 pb-12 pt-[8.75rem] lg:pt-24"
          >
            <motion.div
              className="w-full max-w-4xl text-center"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 aria-label="MRCS Coptic Transliterator" className="mb-6 text-[clamp(1.75rem,8vw,3rem)] font-light uppercase leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="gold-gradient-text neon-glow">MRCS Coptic</span>
                <br />
                Transliterator
              </h1>
              <p className="hero-subtitle text-lg md:text-xl text-[#A0A0A0] max-w-xl mx-auto mb-12">
                Transliterate Malay text into Coptic script.
              </p>

              {/* Mode Switch Card */}
              <div className="glass-panel mx-auto max-w-md rounded-2xl p-4 sm:p-6">
                <p className="text-sm text-[#A0A0A0] mb-4">Choose transliteration mode</p>
                <div className="flex gap-1 rounded-xl border border-white/10 bg-black/40 p-1">
                  <button
                    onClick={() => handleModeChange('low')}
                    aria-pressed={mode === 'low'}
                    className={`flex-1 rounded-lg px-2 py-3 text-xs font-medium transition-colors sm:text-sm ${
                      mode === 'low'
                        ? 'bg-[#C8A97E] text-[#000]'
                        : 'text-[#A0A0A0] hover:text-[#F0D9A0]'
                    }`}
                  >
                    Low-Class Coptic
                  </button>
                  <button
                    onClick={() => handleModeChange('high')}
                    aria-pressed={mode === 'high'}
                    className={`flex-1 rounded-lg px-2 py-3 text-xs font-medium transition-colors sm:text-sm ${
                      mode === 'high'
                        ? 'bg-[#C8A97E] text-[#000]'
                        : 'text-[#A0A0A0] hover:text-[#F0D9A0]'
                    }`}
                  >
                    High-Class Coptic
                  </button>
                </div>
              </div>
              <button type="button" onClick={() => handleNavigate('input')} className="mt-8 rounded-full border border-[#C8A97E] px-8 py-3 text-sm font-medium text-[#C8A97E] transition-colors hover:bg-[#C8A97E] hover:text-black">
                Start transliterating
              </button>
            </motion.div>
          </section>

          {/* Section 2: Transliterator Input */}
          <section
            ref={inputRef}
            id="input"
            className="relative scroll-mt-[100px] px-4 py-12 lg:scroll-mt-14 lg:py-20"
          >
            <div className="mx-auto max-w-5xl">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-3xl font-light md:text-4xl">Malay <span className="gold-gradient-text">input</span></h2>
                <span className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-[#C8A97E]">{modeLabel}</span>
              </div>

              {/* Prompt */}
              <div className="glass-panel rounded-2xl p-3 sm:p-5">
                <Textarea
                  aria-label="Malay input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Selamat pagi. Apa khabar?"
                  className="input-terminal min-h-44 resize-y rounded-xl px-4 py-3 text-base text-white placeholder:text-[#888] sm:min-h-52 sm:text-lg"
                />
              </div>

              {/* CTA */}
              <div className="mt-6 flex flex-col items-start gap-3">
                <Button
                  onClick={handleTransliterate}
                  className="min-h-11 rounded-full bg-[#C8A97E] px-6 text-sm font-medium text-black hover:bg-[#F0D9A0]"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Transliterate
                </Button>
                <p className="text-sm text-[#A0A0A0]">
                  Numbers 1–1,000,000 are converted to Coptic numerals.
                </p>
                <p className="text-xs text-[#A0A0A0]">Press Ctrl+Enter to transliterate</p>
              </div>
            </div>
          </section>

          {/* Section 3: Result + Copy */}
          <section
            ref={outputRef}
            id="output"
            className="relative scroll-mt-[100px] px-4 py-12 lg:scroll-mt-14 lg:py-20"
          >
            <div className="mx-auto max-w-5xl">
              <h2 className="mb-6 text-3xl font-light md:text-4xl">Coptic <span className="gold-gradient-text">output</span></h2>

              {/* Result Card - Now with scroll */}
              <div className="glass-panel-strong overflow-hidden rounded-2xl">
                <div
                  ref={outputScrollRef}
                  className="max-h-[50vh] min-h-44 w-full overflow-y-auto p-4 sm:min-h-52 sm:p-6"
                >
                  {output ? (
                    <>
                      <p
                        className="coptic-font whitespace-pre-wrap break-words text-xl leading-relaxed text-[#F0D9A0]"
                      >
                        {output}
                      </p>
                      {showNumberMessage && (
                        <p className="mt-4 text-sm text-[#A0A0A0] italic border-t border-[#C8A97E]/20 pt-3">
                          Note: The number of bars above each Coptic letter is indicated by the numbers
                          next to the letter (e.g., 1 indicates 1 bar, i.e., ⲁ̅, and so on).
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-[#888] text-lg italic">
                      Your transliteration will appear here.
                    </p>
                  )}
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
                <Button
                  onClick={handleCopy}
                  disabled={!output}
                  variant="outline"
                  className="min-h-11 rounded-xl border-white/10 bg-white/5 px-4 text-[#C8A97E] hover:border-[#C8A97E]/50 hover:bg-[#C8A97E]/10"
                >
                  {copied ? <Check className="w-4 h-4 mr-2 text-[#C8A97E]" /> : <Copy className="w-4 h-4 mr-2 text-[#C8A97E]" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
                <Button
                  onClick={handleSaveToHistory}
                  disabled={!output}
                  variant="outline"
                  className="min-h-11 rounded-xl border-white/10 bg-white/5 px-4 text-[#C8A97E] hover:border-[#C8A97E]/50 hover:bg-[#C8A97E]/10"
                >
                  <Bookmark className="w-4 h-4 mr-2 text-[#C8A97E]" />
                  Save to History
                </Button>
                <Button
                  onClick={() => handleNavigate('input')}
                  variant="outline"
                  className="min-h-11 rounded-xl border-white/10 bg-white/5 px-4 text-[#C8A97E] hover:border-[#C8A97E]/50 hover:bg-[#C8A97E]/10"
                >
                  <ArrowLeft className="w-4 h-4 mr-2 text-[#C8A97E]" />
                  Back to Edit
                </Button>
              </div>
            </div>
          </section>

          {/* Section 4: History */}
          <section
            ref={historySectionRef}
            id="history"
            className="relative scroll-mt-[100px] px-4 py-12 lg:scroll-mt-14 lg:py-20"
          >
            <div className="max-w-5xl mx-auto">
              <div className="history-header flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <History className="w-8 h-8 text-[#C8A97E]" />
                  <div>
                    <h2 className="text-3xl font-light md:text-4xl">
                      Recent conversions
                    </h2>
                  </div>
                </div>
                {history.length > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className="flex items-center gap-2 text-sm text-[#A0A0A0] hover:text-[#C8A97E] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear history
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="glass-panel rounded-2xl px-4 py-12 text-center">
                  <History className="w-12 h-12 mx-auto text-[#C8A97E]/30 mb-4" />
                  <p className="text-[#A0A0A0]">No history yet. Try transliterating a sentence.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="glass-panel rounded-2xl p-4 sm:p-5"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-1 bg-[#000] rounded text-xs text-[#C8A97E] border border-[#C8A97E]/30">
                          {item.mode}
                        </span>
                        <span className="text-xs text-[#A0A0A0]">
                          {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4 items-center">
                        <div>
                          <p className="text-sm text-[#A0A0A0] mb-1">Input:</p>
                          <p className="break-words text-white">{item.input}</p>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm text-[#A0A0A0] mb-1">Output:</p>
                            <p
                              className="coptic-font break-words text-lg text-[#F0D9A0]"
                            >
                              {item.output}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleCopyFromHistory(item.output)}
                              className="p-2 hover:bg-[#C8A97E]/10 rounded-md transition-colors"
                              title="Copy output"
                            >
                              <Copy className="w-4 h-4 text-[#C8A97E]" />
                            </button>
                            <button
                              onClick={() => handleDeleteHistoryItem(item.id)}
                              className="p-2 hover:bg-red-500/10 rounded-md transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4 text-[#A0A0A0] hover:text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Section 5: Dictionary */}
          <section
            ref={dictSectionRef}
            id="dictionary"
            className="relative min-h-[70vh] scroll-mt-[100px] px-4 py-12 lg:scroll-mt-14 lg:py-20"
          >
            <div className="max-w-5xl mx-auto">
              <div className="dict-header flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <ScrollText className="w-8 h-8 text-[#C8A97E]" />
                  <div>
                    <h2 className="text-3xl font-light md:text-4xl">
                      Dictionary
                    </h2>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddDict(true)}
                  className="flex w-fit items-center gap-2 rounded-full bg-[#C8A97E] px-4 py-2 text-sm font-medium text-black hover:bg-[#F0D9A0]"
                >
                  <Plus className="w-4 h-4" />
                  Add Entry
                </button>
              </div>

              {/* Add Entry Form */}
              {showAddDict && (
                <div className="glass-panel mb-8 rounded-2xl p-4 sm:p-6">
                  <h3 className="text-lg font-medium text-[#C8A97E] mb-4">Add New Dictionary Entry</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="dictionary-word" className="text-sm text-[#A0A0A0] mb-2 block">Malay Word</label>
                      <Input
                        id="dictionary-word"
                        value={newDictKey}
                        onChange={(e) => setNewDictKey(e.target.value)}
                        placeholder="e.g., selamat"
                        className="bg-[#000] border-[#C8A97E]/30 text-[#F0D9A0] placeholder:text-[#888]"
                      />
                    </div>
                    <div>
                      <label htmlFor="dictionary-transliteration" className="text-sm text-[#A0A0A0] mb-2 block">Coptic Transliteration</label>
                      <Input
                        id="dictionary-transliteration"
                        value={newDictValue}
                        onChange={(e) => setNewDictValue(e.target.value)}
                        placeholder="e.g., ⲥⲉⲗⲁⲙⲁⲧ"
                        className="bg-[#000] border-[#C8A97E]/30 text-[#C8A97E] placeholder:text-[#C8A97E]/30"
                        style={{ fontFamily: "'Noto Sans Coptic', sans-serif" }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      onClick={handleAddDictEntry}
                      className="bg-[#C8A97E] text-[#000] hover:bg-[#F0D9A0]"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Save Entry
                    </Button>
                    <Button
                      onClick={() => {
                        setShowAddDict(false);
                        setNewDictKey('');
                        setNewDictValue('');
                      }}
                      variant="outline"
                      className="border-[#C8A97E]/40 text-[#F0D9A0] hover:bg-[#C8A97E]/10"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Dictionary Entries */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allDictEntries.map(({ key, value }) => {
                  const isCustom = key in customDict;
                  return (
                    <div
                      key={key}
                      className={`glass-panel rounded-xl p-4 ${
                        isCustom ? 'gold-border-glow' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#A0A0A0]">
                          {isCustom ? 'Custom' : 'Built-in'}
                        </span>
                        {isCustom && (
                          <button
                            onClick={() => handleDeleteDictEntry(key)}
                            className="p-1 hover:bg-red-500/10 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-[#A0A0A0] hover:text-red-400" />
                          </button>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg text-[#F0D9A0] font-medium">{key}</span>
                        <span
                          className="text-xl text-[#C8A97E]"
                          style={{ fontFamily: "'Noto Sans Coptic', sans-serif" }}
                        >
                          {value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Key Map Slide-out Panel */}
      <SheetContent aria-describedby={undefined} className="w-full gap-0 overflow-y-auto border-white/10 bg-[#111] sm:max-w-lg">
        <SheetTitle className="sticky top-0 border-b border-white/10 bg-[#111] px-4 py-4 text-xl font-light text-[#C8A97E] sm:px-6">
          Key Map
        </SheetTitle>
        <div className="p-4 sm:p-6">
          {/* Single character mappings */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-[#C8A97E] mb-3 uppercase tracking-wider">
              Single Characters
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {keyMapping.map(({ key, value }) => (
                <div
                  key={key}
                  className="flex flex-col items-center p-3 bg-[#111] rounded-md border border-[#C8A97E]/20"
                >
                  <span className="text-lg font-medium text-[#F0D9A0]">{key}</span>
                  <span
                    className="text-2xl text-[#C8A97E]"
                    style={{ fontFamily: "'Noto Sans Coptic', sans-serif" }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Multi-character mappings */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-[#C8A97E] mb-3 uppercase tracking-wider">
              Multi-Character (High-Class only)
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {multiCharMapping.map(({ key, value }) => (
                <div
                  key={key}
                  className="flex flex-col items-center p-3 bg-[#111] rounded-md border border-[#C8A97E]/20"
                >
                  <span className="text-lg font-medium text-[#F0D9A0]">{key}</span>
                  <span
                    className="text-2xl text-[#C8A97E]"
                    style={{ fontFamily: "'Noto Sans Coptic', sans-serif" }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Dictionary entries */}
          <div>
            <h3 className="text-sm font-medium text-[#C8A97E] mb-3 uppercase tracking-wider">
              Special Dictionary Entries
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {allDictEntries.slice(0, 6).map(({ key, value }) => (
                <div
                  key={key}
                  className="flex items-center justify-between p-3 bg-[#111] rounded-md border border-[#C8A97E]/20"
                >
                  <span className="text-lg font-medium text-[#F0D9A0]">{key}</span>
                  <span
                    className="text-2xl text-[#C8A97E]"
                    style={{ fontFamily: "'Noto Sans Coptic', sans-serif" }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default App;
