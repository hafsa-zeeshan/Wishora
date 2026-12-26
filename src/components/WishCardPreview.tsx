import { getThemeById, type CardThemeId } from '../data/content';
import { CharacterAvatar } from './Characters';

interface WishCardPreviewProps {
  recipient: string;
  sender: string;
  message: string;
  themeId: CardThemeId;
  className?: string;
}

export function WishCardPreview({
  recipient,
  sender,
  message,
  themeId,
  className = '',
}: WishCardPreviewProps) {
  const theme = getThemeById(themeId);
  const displayRecipient = recipient.trim() || 'Dear Friend';
  const displaySender = sender.trim() || 'Your Name';
  const displayMessage =
    message.trim() ||
    'Wishing you a magical, peaceful, and joyful 2027 filled with light and laughter! ✨';

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${theme.previewClass} p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.45)] min-h-[380px] sm:min-h-[420px] flex flex-col justify-between ${className}`}
    >
      {/* Aurora glow layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-12 h-56 w-72 rounded-full blur-3xl"
        style={{ background: theme.auroraOne }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 -right-8 h-52 w-64 rounded-full blur-3xl"
        style={{ background: theme.auroraTwo }}
      />

      {/* Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          { left: '12%', top: '16%', size: 2.5 },
          { left: '28%', top: '10%', size: 2 },
          { left: '62%', top: '14%', size: 2 },
          { left: '78%', top: '26%', size: 1.8 },
          { left: '18%', top: '44%', size: 1.8 },
          { left: '86%', top: '52%', size: 2.2 },
          { left: '44%', top: '8%', size: 2.4 },
        ].map((star, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#fff9e6]/75"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
          />
        ))}
      </div>

      {/* Moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-6 h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-[0_0_28px_rgba(255,240,190,0.45)]"
        style={{ backgroundColor: theme.moonColor }}
      />

      {/* Tiny skyline silhouette at bottom */}
      <svg
        viewBox="0 0 600 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-90"
      >
        <g fill={theme.cityColor}>
          <rect x="0" y="42" width="46" height="42" />
          <rect x="44" y="26" width="38" height="58" />
          <rect x="80" y="48" width="52" height="36" />
          <rect x="130" y="20" width="44" height="64" />
          <rect x="172" y="44" width="60" height="40" />
          <rect x="230" y="34" width="42" height="50" />
          <rect x="270" y="52" width="68" height="32" />
          <rect x="336" y="28" width="46" height="56" />
          <rect x="380" y="46" width="58" height="38" />
          <rect x="436" y="22" width="44" height="62" />
          <rect x="478" y="40" width="56" height="44" />
          <rect x="532" y="32" width="68" height="52" />
        </g>
        <g fill={theme.windowColor} opacity="0.55">
          <rect x="56" y="36" width="5" height="7" />
          <rect x="66" y="48" width="5" height="7" />
          <rect x="142" y="30" width="5" height="7" />
          <rect x="154" y="44" width="5" height="7" />
          <rect x="348" y="38" width="5" height="7" />
          <rect x="448" y="34" width="5" height="7" />
          <rect x="462" y="48" width="5" height="7" />
          <rect x="550" y="44" width="5" height="7" />
        </g>
      </svg>

      {/* Hairline inner celebration border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-2xl border"
        style={{ borderColor: theme.border }}
      />

      {/* Card content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-between text-center px-3 py-4">
        <div>
          <p
            className="text-[11px] font-semibold tracking-[0.24em]"
            style={{ color: theme.accent }}
          >
            WISHORA
          </p>
          <h3
            className="mt-2 font-display text-2xl sm:text-3xl font-semibold leading-tight"
            style={{ color: theme.textPrimary }}
          >
            Happy New Year 2027
          </h3>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-px w-20 opacity-55"
            style={{ backgroundColor: theme.accent }}
          />
          <p
            dir="auto"
            className="mt-4 font-display-urdu-safe text-base sm:text-lg font-semibold break-words max-w-full"
            style={{ color: theme.accent }}
          >
            For {displayRecipient}
          </p>
        </div>

        <p
          dir="auto"
          className="my-5 font-urdu-safe text-sm sm:text-base leading-loose whitespace-pre-wrap break-words max-w-md"
          style={{ color: theme.textPrimary }}
        >
          {displayMessage}
        </p>

        <div className="flex flex-col items-center gap-1 mb-5">
          <p
            dir="auto"
            className="font-urdu-safe text-xs sm:text-sm font-medium break-words max-w-full"
            style={{ color: theme.textMuted }}
          >
            With warm wishes, {displaySender}
          </p>
        </div>
      </div>

      {/* Cute themed mini mascot in bottom corner */}
      <div className="pointer-events-none absolute bottom-1 right-3 sm:right-5 z-10 opacity-95">
        <CharacterAvatar id={theme.character} size="sm" />
      </div>
    </div>
  );
}
