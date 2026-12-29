import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';

interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const standalone = window.matchMedia('(display-mode: standalone)');
const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function isStandalone() {
  return standalone.matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

export default function InstallAppButton() {
  const prompt = useRef<InstallPromptEvent | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const savePrompt = (event: Event) => {
      event.preventDefault();
      prompt.current = event as InstallPromptEvent;
    };
    const markInstalled = () => {
      prompt.current = null;
      setShowInstructions(false);
      setInstalled(true);
    };
    const handleDisplayMode = () => setInstalled(isStandalone());

    window.addEventListener('beforeinstallprompt', savePrompt);
    window.addEventListener('appinstalled', markInstalled);
    standalone.addEventListener('change', handleDisplayMode);
    return () => {
      window.removeEventListener('beforeinstallprompt', savePrompt);
      window.removeEventListener('appinstalled', markInstalled);
      standalone.removeEventListener('change', handleDisplayMode);
    };
  }, []);

  async function install() {
    const event = prompt.current;
    if (!event) {
      setShowInstructions(true);
      return;
    }

    prompt.current = null;
    try {
      const { outcome } = await event.prompt();
      if (outcome === 'accepted') setInstalled(true);
    } catch {
      setShowInstructions(true);
    }
  }

  if (installed) return null;

  return (
    <Dialog open={showInstructions} onOpenChange={setShowInstructions}>
      <button
        ref={button}
        type="button"
        onClick={install}
        className="col-start-2 row-start-1 flex min-h-11 items-center gap-2 justify-self-end rounded-lg border border-[#C8A97E]/40 px-3 text-sm font-medium text-[#C8A97E] hover:bg-[#C8A97E]/10"
      >
        <Download aria-hidden="true" className="h-4 w-4" />
        Install
      </button>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] overflow-y-auto border-white/10 bg-[#111] text-white sm:max-w-sm"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          button.current?.focus();
        }}
      >
        <DialogTitle className="pr-10 text-[#C8A97E]">Install Coptic Numerals</DialogTitle>
        <DialogDescription>
          {appleMobile
            ? 'In Safari, open Share, choose Add to Home Screen, turn on Open as Web App if shown, then tap Add.'
            : 'Open your browser menu and look for Install app, Add to Home Screen, or Add to Dock.'}
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
