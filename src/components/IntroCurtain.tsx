import {useEffect, useState} from 'react';

const SESSION_KEY = 'aa_garage_intro_seen';

interface IntroCurtainProps {
  onComplete: () => void;
}

export function IntroCurtain({onComplete}: IntroCurtainProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      setDone(true);
      onComplete();
    };

    const timer = window.setTimeout(finish, 1500);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        window.clearTimeout(timer);
        finish();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setDone(true);
    onComplete();
  };

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Auto Alchemy garage introduction"
    >
      {/* Asphalt veil that wipes away to the right */}
      <div className="animate-intro-curtain absolute inset-0 flex items-center justify-center bg-[#111214]">
        <div className="animate-intro-title flex flex-col items-start px-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1 w-12 bg-[#FF5A1F]" />
            <span className="h-1 w-5 bg-[#F4F1EA]" />
          </div>
          <span className="font-display text-6xl font-black italic leading-none tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-8xl md:text-9xl">
            Auto Alchemy
          </span>
        </div>
      </div>

      {/* Sweeping diagonal racing-orange stripe */}
      <div
        aria-hidden="true"
        className="animate-stripe-sweep pointer-events-none absolute inset-y-0 left-0 w-[44vw] min-w-[220px] bg-[#FF5A1F]"
      >
        <div className="absolute inset-y-0 right-5 w-2 bg-[#111214]" />
        <div className="absolute inset-y-0 right-10 w-1 bg-[#F4F1EA]" />
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-5 bottom-5 z-20 min-h-[44px] cursor-pointer bg-[#111214] px-5 py-2 text-xs font-bold tracking-[0.14em] text-[#F4F1EA] uppercase transition-colors hover:bg-[#FF5A1F] hover:text-[#111214] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
      >
        Skip
      </button>
    </div>
  );
}

export function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}
