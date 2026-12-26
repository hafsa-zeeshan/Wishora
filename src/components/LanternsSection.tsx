import { useState, type CSSProperties } from 'react';
import { Check, Copy, RefreshCw } from 'lucide-react';
import { FORTUNES } from '../data/content';
import { copyTextSafely } from '../utils/wishEncoding';

interface LanternsSectionProps {
  onRevealFortune: () => void;
}

const LANTERN_LABELS = ['Hope', 'Growth', 'Joy', 'Courage', 'Wonder', 'Peace'];

export function LanternsSection({ onRevealFortune }: LanternsSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [fortuneIndex, setFortuneIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const pickRandomFortune = (exclude: number | null): number => {
    if (FORTUNES.length <= 1) return 0;
    let next = Math.floor(Math.random() * FORTUNES.length);
    if (next === exclude) {
      next = (next + 1) % FORTUNES.length;
    }
    return next;
  };

  const handleLanternClick = (index: number) => {
    setActiveIndex(index);
    setFortuneIndex((prev) => pickRandomFortune(prev));
    setCopied(false);
    onRevealFortune();
  };

  const handleDrawAnother = () => {
    setFortuneIndex((prev) => pickRandomFortune(prev));
    setCopied(false);
    onRevealFortune();
  };

  const currentFortune = fortuneIndex !== null ? FORTUNES[fortuneIndex] : null;

  const handleCopyFortune = async () => {
    if (!currentFortune) return;
    const ok = await copyTextSafely(`My 2027 lantern fortune: "${currentFortune}" — Wishora`);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="lanterns"
      aria-labelledby="lanterns-heading"
      className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/8"
    >
      {/* Subtle warm ambient sky glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 42%, rgba(245,196,81,0.09) 0%, rgba(109,67,168,0.08) 45%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#ffe399]">
          SKY OF PROMISES
        </p>
        <h2
          id="lanterns-heading"
          className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#f7f3e9] text-balance"
        >
          Release a fortune lantern
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#b8bee0]">
          Choose any glowing lantern drifting across the night sky to reveal a random fortune for 2027.
        </p>

        {/* 6 Interactive Floating Lanterns */}
        <div className="mt-12 grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-5 max-w-3xl mx-auto">
          {LANTERN_LABELS.map((label, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleLanternClick(idx)}
                aria-pressed={isSelected}
                aria-label={`Reveal fortune from the ${label} lantern`}
                className="group animate-lantern flex flex-col items-center focus-visible:rounded-2xl py-2 cursor-pointer"
                style={
                  {
                    '--lantern-duration': `${5.2 + (idx % 3) * 0.9}s`,
                    '--lantern-delay': `${idx * 0.35}s`,
                  } as CSSProperties
                }
              >
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className={`absolute -inset-3 rounded-full blur-xl transition-opacity duration-300 ${
                      isSelected
                        ? 'bg-[#ffe399]/55 opacity-100'
                        : 'bg-[#f5c451]/30 opacity-60 group-hover:opacity-100'
                    }`}
                  />
                  <svg
                    viewBox="0 0 64 84"
                    className={`relative h-20 w-16 sm:h-24 sm:w-[4.5rem] transition-transform duration-300 ${
                      isSelected ? 'scale-110' : 'group-hover:scale-105'
                    }`}
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id={`fortuneLanternGrad${idx}`} cx="50%" cy="56%" r="58%">
                        <stop offset="0%" stopColor={isSelected ? '#ffffff' : '#fff8dc'} />
                        <stop offset="50%" stopColor={isSelected ? '#ffd866' : '#f5c04e'} />
                        <stop offset="100%" stopColor={isSelected ? '#f27d6b' : '#c96f43'} />
                      </radialGradient>
                    </defs>
                    {/* Top rim */}
                    <ellipse cx="32" cy="14" rx="14" ry="4" fill="#8b422e" />
                    {/* Glowing paper body */}
                    <path
                      d="M16 18 C10 38, 12 56, 20 66 L44 66 C52 56, 54 38, 48 18 Z"
                      fill={`url(#fortuneLanternGrad${idx})`}
                    />
                    {/* Soft rib lines */}
                    <path
                      d="M25 17 C21 38, 22 55, 26 66"
                      stroke="rgba(139,66,46,0.28)"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <path
                      d="M39 17 C43 38, 42 55, 38 66"
                      stroke="rgba(139,66,46,0.28)"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    {/* Inner flame core */}
                    <circle cx="32" cy="46" r={isSelected ? '11' : '8'} fill="#fff9e3" opacity="0.88" />
                    {/* Bottom frame */}
                    <rect x="21" y="65" width="22" height="5" rx="2.5" fill="#6b3428" />
                    {/* Tassel */}
                    <line x1="32" y1="70" x2="32" y2="80" stroke="#f5c451" strokeWidth="2" />
                    <circle cx="32" cy="80" r="2.2" fill="#ffe399" />
                  </svg>
                </div>
                <span
                  className={`mt-2 text-xs sm:text-sm font-medium transition-colors ${
                    isSelected ? 'text-[#ffe399]' : 'text-[#c3c8e6] group-hover:text-[#f7f3e9]'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Fortune Display Panel */}
        <div
          aria-live="polite"
          className="mt-10 mx-auto max-w-2xl rounded-3xl border border-[#f5c451]/30 bg-gradient-to-b from-[#171d4a]/90 to-[#0e1233]/92 px-6 py-8 sm:px-10 sm:py-10 shadow-[0_18px_50px_rgba(0,0,0,0.32)]"
        >
          {currentFortune ? (
            <>
              <p className="text-xs font-medium tracking-[0.2em] text-[#ffe399]">
                {activeIndex !== null ? `${LANTERN_LABELS[activeIndex].toUpperCase()} LANTERN · ` : ''}
                YOUR 2027 FORTUNE
              </p>
              <blockquote className="mt-4 font-display text-xl sm:text-2xl leading-relaxed text-[#f7f3e9]">
                “{currentFortune}”
              </blockquote>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleDrawAnother}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f5c451] px-5 py-2.5 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Reveal another fortune</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyFortune}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/6 px-5 py-2.5 text-sm font-medium text-[#f7f3e9] hover:bg-white/14 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#49d3b8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy fortune</span>
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <p className="text-base text-[#c3c8e6]">
              Tap any glowing lantern above to drift a personalized 2027 fortune into view.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
