import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface CountdownSectionProps {
  onCelebrateZero: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

function getTimeRemaining(): TimeRemaining {
  // 1 January 2027 00:00:00 in the visitor's local timezone
  const target = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
  const diff = target - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isReached: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSection({ onCelebrateZero }: CountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => getTimeRemaining());
  const celebratedRef = useRef(false);

  const timeZone = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    } catch {
      return 'Local Time';
    }
  })();

  useEffect(() => {
    if (timeLeft.isReached && !celebratedRef.current) {
      celebratedRef.current = true;
      onCelebrateZero();
    }
  }, [timeLeft.isReached, onCelebrateZero]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: padTwo(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="relative scroll-mt-20 py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#ffe399]">
          COUNTING DOWN TOGETHER
        </p>

        <h2
          id="countdown-heading"
          className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#f7f3e9] text-balance"
        >
          {timeLeft.isReached ? 'Happy New Year' : 'Midnight on 1 January 2027'}
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#b8bee0]">
          {timeLeft.isReached
            ? 'The wait is over — welcome to 2027! May your year shine brightly.'
            : `Synced to your local clock · ${timeZone}`}
        </p>

        {timeLeft.isReached ? (
          <div className="mt-10 mx-auto max-w-xl rounded-3xl border border-[#f5c451]/40 bg-gradient-to-br from-[#1d1c4b]/90 via-[#2d1e57]/80 to-[#4a2645]/75 px-8 py-10 shadow-[0_20px_60px_rgba(245,196,81,0.14)]">
            <p className="font-display text-4xl sm:text-5xl font-semibold text-[#ffe399]">
              Happy New Year 2027
            </p>
            <p className="mt-4 text-base text-[#e6e9f8] leading-relaxed">
              Here is to fresh chapters, warm laughter, and bright skies ahead.
            </p>
            <button
              type="button"
              onClick={onCelebrateZero}
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f5c451] px-6 py-2.5 text-sm font-semibold text-[#080b24] hover:bg-[#ffe399] transition-colors cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Celebrate with fireworks</span>
            </button>
          </div>
        ) : (
          <div
            role="timer"
            aria-live="polite"
            aria-atomic="false"
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#131942]/95 to-[#0c102e]/95 px-4 py-6 sm:py-8 shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5c451]/45 to-transparent"
                />
                <div className="font-display text-4xl sm:text-6xl font-semibold text-[#f7f3e9] tabular-nums leading-none">
                  {unit.value}
                </div>
                <div className="mt-3 text-xs sm:text-sm font-medium tracking-[0.14em] text-[#b8bee0]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
