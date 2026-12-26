import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { GIFT_BOXES, type GiftBoxItem } from '../data/content';
import { CharacterAvatar } from './Characters';

interface GiftsSectionProps {
  onOpenGift: () => void;
}

export function GiftsSection({ onOpenGift }: GiftsSectionProps) {
  const [selectedGift, setSelectedGift] = useState<GiftBoxItem | null>(null);
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectGift = (gift: GiftBoxItem, el: HTMLButtonElement) => {
    lastTriggerRef.current = el;
    setSelectedGift(gift);
    setOpenedIds((prev) => (prev.includes(gift.id) ? prev : [...prev, gift.id]));
    onOpenGift();
  };

  const handleClose = () => {
    setSelectedGift(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!selectedGift) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedGift]);

  return (
    <section
      id="gifts"
      aria-labelledby="gifts-heading"
      className="relative scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8 bg-[#080c27]/70"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#ffac99]">
            SURPRISE PARCELS
          </p>
          <h2
            id="gifts-heading"
            className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#f7f3e9] text-balance"
          >
            Unwrap a gift for 2027
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#b8bee0]">
            Each box holds a warm New Year note from the Wishora crew. Click any parcel to open it.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7">
          {GIFT_BOXES.map((gift, index) => {
            const isOpened = openedIds.includes(gift.id);
            return (
              <button
                key={gift.id}
                type="button"
                onClick={(e) => handleSelectGift(gift, e.currentTarget)}
                className="group relative flex flex-col items-center rounded-2xl border border-white/10 bg-[#10163b]/80 px-4 py-7 sm:py-8 text-center transition-all duration-200 hover:-translate-y-1.5 hover:border-[#f5c451]/45 hover:bg-[#161e4d]/90 cursor-pointer"
              >
                <svg
                  viewBox="0 0 120 112"
                  className="h-24 w-24 sm:h-28 sm:w-28 transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  {/* Soft glow beneath box */}
                  <ellipse cx="60" cy="98" rx="38" ry="8" fill="rgba(0,0,0,0.4)" />

                  {/* Box body */}
                  <rect x="20" y="44" width="80" height="52" rx="6" fill={gift.boxColor} />
                  {/* Vertical ribbon */}
                  <rect x="53" y="44" width="14" height="52" fill={gift.ribbonColor} />
                  {/* Horizontal ribbon */}
                  <rect x="20" y="64" width="80" height="10" fill={gift.ribbonColor} opacity="0.92" />

                  {/* Lid (pops gently when hovered or opened) */}
                  <g
                    className={`transition-transform duration-300 ${
                      isOpened
                        ? '-translate-y-3 -rotate-6 origin-[25px_36px]'
                        : 'group-hover:-translate-y-1.5'
                    }`}
                  >
                    <rect x="14" y="29" width="92" height="18" rx="5" fill={gift.lidColor} />
                    <rect x="53" y="29" width="14" height="18" fill={gift.ribbonColor} />
                    {/* Bow loops */}
                    <path
                      d="M60 29 C46 10, 26 18, 38 29 Z"
                      fill={gift.ribbonColor}
                    />
                    <path
                      d="M60 29 C74 10, 94 18, 82 29 Z"
                      fill={gift.ribbonColor}
                    />
                    <circle cx="60" cy="27" r="6" fill={gift.ribbonColor} />
                    <circle cx="60" cy="27" r="2.6" fill="#fff7dd" opacity="0.7" />
                  </g>
                </svg>

                <span className="mt-4 font-display text-base sm:text-lg font-semibold text-[#f7f3e9]">
                  Gift {index + 1}
                </span>
                <span className="mt-1 text-xs text-[#b8bee0]">
                  {isOpened ? 'Opened · Click to read again' : 'Tap to unwrap'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Gift Message Modal */}
      {selectedGift && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040616]/80 backdrop-blur-sm p-4"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-modal-title"
        >
          <div
            className="animate-modal-rise relative w-full max-w-md rounded-3xl border border-[#f5c451]/35 bg-gradient-to-b from-[#171e4f] to-[#0e1233] p-6 sm:p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close gift message"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#f7f3e9] hover:bg-white/18 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mx-auto flex justify-center">
              <CharacterAvatar id={selectedGift.character} size="md" />
            </div>

            <p className="mt-3 text-xs font-medium tracking-[0.2em] text-[#ffe399]">
              SURPRISE GIFT {selectedGift.id}
            </p>
            <h3
              id="gift-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#f7f3e9]"
            >
              {selectedGift.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#e6e9f8]">
              {selectedGift.wish}
            </p>

            <p className="mt-5 text-sm italic text-[#c3c8e6]">
              — {selectedGift.senderNote}
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#f5c451] px-7 py-2.5 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer"
            >
              Close gift
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
