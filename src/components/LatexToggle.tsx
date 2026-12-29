export default function LatexToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={onToggle}
      className={`flex items-center gap-3 px-4 py-2 rounded-xl border transition-all duration-300 ${
        enabled
          ? 'bg-[#C8A97E]/20 border-[#C8A97E]/50 text-[#C8A97E]'
          : 'bg-white/5 border-white/10 text-[#A0A0A0] hover:text-white'
      }`}
    >
      <span className="text-sm font-medium">LaTeX Output</span>
      <span aria-hidden="true" className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${enabled ? 'bg-[#C8A97E]' : 'bg-white/20'}`}>
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
      </span>
    </button>
  );
}
