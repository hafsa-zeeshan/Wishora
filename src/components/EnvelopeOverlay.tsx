import { useEffect, useState } from 'react';
import { Mail, RotateCcw, Sparkles, X } from 'lucide-react';
import type { WishPayload } from '../utils/wishEncoding';
import { WishCardPreview } from './WishCardPreview';

interface EnvelopeOverlayProps {
  wish: WishPayload;
  onClose: () => void;
  onCreateOwn: () => void;
  onOpenedCelebration: () => void;
}

export function EnvelopeOverlay({
  wish,
  onClose,
  onCreateOwn,
  onOpenedCelebration,
}: EnvelopeOverlayProps) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'opened'>('sealed');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    onOpenedCelebration();
    if (reduced) {
      setStage('opened');
      return;
    }
    setStage('opening');
    window.setTimeout(() => {
      setStage('opened');
    }, 620);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="envelope-title"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-[#05071a]/94 backdrop-blur-md p-4 sm:p-6"
    >
      {/* Top close control */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close wish card overlay"
        className="fixed right-4 top-4 sm:right-6 sm:top-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-white/10 text-[#f7f3e9] hover:bg-white/20 transition-colors cursor-pointer"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Ambient aurora glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 35%, rgba(109,67,168,0.28) 0%, rgba(73,211,184,0.12) 45%, transparent 78%)',
        }}
      />

      <div className="relative z-10 w-full max-w-xl my-auto py-8 text-center">
        <p className="text-xs font-medium tracking-[0.22em] text-[#ffe399]">
          A 2027 WISH FOR YOU
        </p>
        <h2
          id="envelope-title"
          dir="auto"
          className="mt-2 font-display-urdu-safe text-2xl sm:text-3xl font-semibold text-[#f7f3e9]"
        >
          {stage === 'opened'
            ? `Happy New Year, ${wish.recipient}!`
            : `${wish.sender} sent you a New Year card`}
        </h2>

        {stage !== 'opened' ? (
          <div className="mt-10 flex flex-col items-center">
            {/* Animated wax-sealed envelope button */}
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="group relative mx-auto w-full max-w-[380px] aspect-[16/11] cursor-pointer [perspective:900px]"
              aria-label="Open your New Year wish card envelope"
            >
              {/* Inner rising card peeking out during opening */}
              <div
                aria-hidden="true"
                className={`absolute left-5 right-5 top-4 bottom-4 rounded-xl border border-[#f5c451]/55 bg-gradient-to-br from-[#17204d] to-[#2e1e54] shadow-xl transition-transform duration-500 ease-out flex items-center justify-center ${
                  stage === 'opening' ? '-translate-y-24 opacity-100' : 'translate-y-0 opacity-0'
                }`}
              >
                <span className="font-display text-lg font-semibold text-[#ffe399]">
                  Happy New Year 2027
                </span>
              </div>

              {/* Envelope base body */}
              <div className="relative h-full w-full rounded-2xl border border-[#f5c451]/45 bg-gradient-to-br from-[#231d54] via-[#1b1745] to-[#121033] shadow-[0_28px_80px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1.5 overflow-hidden">
                <svg
                  viewBox="0 0 380 260"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <polygon points="0,260 190,126 380,260" fill="#17133a" />
                  <polygon points="0,0 190,136 0,260" fill="#1d1847" opacity="0.92" />
                  <polygon points="380,0 190,136 380,260" fill="#1d1847" opacity="0.92" />
                </svg>

                {/* Wax seal */}
                <div
                  className={`relative z-20 flex h-full flex-col items-center justify-center pt-5 transition-all duration-300 ${
                    stage === 'opening' ? 'scale-75 opacity-0' : 'opacity-100'
                  }`}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#ffe399]/75 bg-gradient-to-br from-[#f27d6b] to-[#c94a3d] shadow-[0_8px_28px_rgba(242,125,107,0.45)] transition-transform duration-300 group-hover:scale-110">
                    <Sparkles className="h-7 w-7 text-[#fff5dd]" aria-hidden="true" />
                  </div>
                  <span
                    dir="auto"
                    className="mt-5 font-display-urdu-safe text-sm font-medium text-[#ffe399] px-4 truncate max-w-full"
                  >
                    To: {wish.recipient}
                  </span>
                </div>
              </div>

              {/* Animated top flap swinging open in 3D */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-500 ease-out"
                style={{
                  transform: stage === 'opening' ? 'rotateX(165deg)' : 'rotateX(0deg)',
                }}
              >
                <svg viewBox="0 0 380 150" preserveAspectRatio="none" className="h-full w-full">
                  <polygon points="0,0 380,0 190,148" fill="#2c2463" />
                  <polyline
                    points="0,0 190,148 380,0"
                    fill="none"
                    stroke="rgba(245,196,81,0.55)"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </button>

            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage === 'opening'}
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f5c451] px-8 py-3 text-sm sm:text-base font-semibold text-[#080b24] shadow-[0_8px_28px_rgba(245,196,81,0.35)] hover:bg-[#ffe399] transition-colors cursor-pointer disabled:opacity-75"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{stage === 'opening' ? 'Opening…' : 'Open your card'}</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 animate-modal-rise">
            <WishCardPreview
              recipient={wish.recipient}
              sender={wish.sender}
              message={wish.message}
              themeId={wish.theme}
            />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onCreateOwn}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f5c451] px-6 py-2.5 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Send your own wish</span>
              </button>

              <button
                type="button"
                onClick={() => setStage('sealed')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-sm font-medium text-[#f7f3e9] hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Replay envelope</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#c3c8e6] hover:text-[#f7f3e9] transition-colors cursor-pointer"
              >
                Explore celebration
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
