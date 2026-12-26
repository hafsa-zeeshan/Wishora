import type { CSSProperties } from 'react';
import { Sparkles } from 'lucide-react';
import {
  BunnyCharacter,
  FoxCharacter,
  PandaCharacter,
  PenguinCharacter,
} from './Characters';

interface HeroSceneProps {
  onLaunchFireworks: () => void;
}

const STARS = Array.from({ length: 46 }, (_, i) => ({
  id: i,
  left: `${(i * 23.7 + 3) % 98}%`,
  top: `${(i * 13.3 + 4) % 62}%`,
  size: i % 6 === 0 ? 3 : i % 3 === 0 ? 2 : 1.3,
  duration: `${2.8 + (i % 5) * 0.7}s`,
  delay: `${(i % 7) * 0.45}s`,
  desktopOnly: i > 20,
}));

const HERO_LANTERNS = [
  { left: '9%', top: '34%', size: 'w-7 h-9 sm:w-9 sm:h-12', duration: '6.2s', delay: '0s' },
  { left: '19%', top: '24%', size: 'w-5 h-7 sm:w-6 sm:h-8', duration: '7.4s', delay: '1.1s' },
  { left: '78%', top: '39%', size: 'w-6 h-8 sm:w-8 sm:h-11', duration: '6.8s', delay: '0.5s' },
  { left: '90%', top: '29%', size: 'w-5 h-6 sm:w-6 sm:h-8', duration: '5.9s', delay: '1.8s' },
];

export function HeroScene({ onLaunchFireworks }: HeroSceneProps) {
  const scrollToWishCard = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('wish-card');
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      aria-label="Welcome to 2027"
      className="relative flex min-h-[88svh] sm:min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#080b24]"
    >
      {/* Layered night sky gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% 10%, #1c2860 0%, #0d1238 48%, #070a21 100%)',
        }}
      />

      {/* Drifting Aurora Borealis ribbons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora-ribbon-1 absolute -top-24 -left-[15%] h-[62%] w-[130%] rounded-full blur-3xl"
          style={{
            background:
              'linear-gradient(108deg, rgba(73,211,184,0) 8%, rgba(73,211,184,0.34) 30%, rgba(112,89,224,0.38) 56%, rgba(242,125,107,0.18) 78%, rgba(112,89,224,0) 95%)',
          }}
        />
        <div
          className="aurora-ribbon-2 absolute top-2 -left-[10%] h-[48%] w-[120%] rounded-full blur-3xl"
          style={{
            background:
              'linear-gradient(84deg, rgba(158,117,255,0) 12%, rgba(158,117,255,0.32) 38%, rgba(73,211,184,0.30) 64%, rgba(245,196,81,0.12) 82%, rgba(73,211,184,0) 96%)',
          }}
        />
      </div>

      {/* Twinkling starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star) => (
          <span
            key={star.id}
            className={`star-twinkle absolute rounded-full bg-[#fff8e6] ${
              star.desktopOnly ? 'desktop-only-star' : ''
            }`}
            style={
              {
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--twinkle-duration': star.duration,
                '--twinkle-delay': star.delay,
              } as CSSProperties
            }
          />
        ))}

        {/* Shooting stars (hidden on small screens & reduced motion) */}
        <span
          className="shooting-star absolute top-[18%] right-[24%] h-[2px] w-28 rounded-full bg-gradient-to-l from-white via-[#ffe399] to-transparent"
          style={{ '--shoot-duration': '9.5s', '--shoot-delay': '1.5s' } as CSSProperties}
        />
        <span
          className="shooting-star absolute top-[32%] right-[52%] h-[1.5px] w-24 rounded-full bg-gradient-to-l from-white via-[#92ebda] to-transparent"
          style={{ '--shoot-duration': '12s', '--shoot-delay': '5.8s' } as CSSProperties}
        />
      </div>

      {/* Glowing textured full moon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-[9%] sm:right-[10%] sm:top-[12%]"
      >
        <div className="animate-glow-pulse h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 rounded-full bg-[#ffeebb]/18 blur-2xl" />
        <div className="absolute inset-3 sm:inset-4 rounded-full bg-gradient-to-br from-[#fff9e6] via-[#f7e7ba] to-[#dfca92] shadow-[0_0_50px_rgba(255,235,175,0.45)] overflow-hidden">
          <div className="absolute left-[18%] top-[24%] h-4 w-4 sm:h-6 sm:w-6 rounded-full bg-[#d4bc84]/45" />
          <div className="absolute left-[54%] top-[48%] h-5 w-5 sm:h-7 sm:w-7 rounded-full bg-[#ccb278]/40" />
          <div className="absolute left-[34%] top-[62%] h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-[#d4bc84]/40" />
        </div>
      </div>

      {/* Floating sky lanterns */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {HERO_LANTERNS.map((lantern, i) => (
          <div
            key={i}
            className={`animate-lantern absolute ${lantern.size}`}
            style={
              {
                left: lantern.left,
                top: lantern.top,
                '--lantern-duration': lantern.duration,
                '--lantern-delay': lantern.delay,
              } as CSSProperties
            }
          >
            <div className="absolute -inset-3 rounded-full bg-[#f5c451]/25 blur-lg" />
            <svg viewBox="0 0 36 48" className="relative h-full w-full">
              <defs>
                <radialGradient id={`heroLantern${i}`} cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#fff7d6" />
                  <stop offset="55%" stopColor="#f8c85a" />
                  <stop offset="100%" stopColor="#d97a4a" />
                </radialGradient>
              </defs>
              <rect x="6" y="6" width="24" height="32" rx="10" fill={`url(#heroLantern${i})`} />
              <ellipse cx="18" cy="38" rx="8" ry="2.6" fill="#6b3428" />
              <circle cx="18" cy="24" r="5" fill="#fff9e2" opacity="0.82" />
            </svg>
          </div>
        ))}
      </div>

      {/* Main centered headline block */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 text-center">
        <p className="mb-4 text-xs sm:text-sm font-medium tracking-[0.22em] text-[#ffe399]">
          A NIGHT OF WISHES &amp; LIGHT
        </p>

        <h1
          className="font-display text-[#f7f3e9] font-semibold tracking-tight leading-[1.05] text-balance drop-shadow-[0_4px_24px_rgba(6,8,26,0.65)]"
          style={{ fontSize: 'clamp(2.65rem, 6.2vw, 5.2rem)' }}
        >
          Welcome to 2027
        </h1>

        <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#d7dcf4]">
          Gather under the aurora sky to count down to midnight, unwrap surprise gifts,
          reveal a fortune lantern, and send a wish card to someone you care about.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onLaunchFireworks}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#f5c451] px-7 py-3 text-sm sm:text-base font-semibold text-[#080b24] shadow-[0_8px_28px_rgba(245,196,81,0.35)] transition-all hover:bg-[#ffe399] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Launch fireworks</span>
          </button>

          <a
            href="#wish-card"
            onClick={scrollToWishCard}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/25 bg-white/6 px-6 py-3 text-sm sm:text-base font-medium text-[#f7f3e9] backdrop-blur-sm transition-colors hover:bg-white/14 whitespace-nowrap"
          >
            Create a wish card
          </a>
        </div>
      </div>

      {/* Scenic bottom layer: mountains, city skyline, reflection ridge & cute party-hat characters */}
      <div className="relative z-10 w-full mt-auto pt-4">
        {/* Characters perched on the moonlit ridge */}
        <div className="relative z-20 mx-auto -mb-5 sm:-mb-7 flex max-w-5xl items-end justify-center gap-1 sm:gap-6 md:gap-12 px-2 sm:px-6">
          <PandaCharacter size="lg" delay="0s" />
          <PenguinCharacter size="lg" delay="0.35s" />
          <BunnyCharacter size="lg" delay="0.7s" />
          <FoxCharacter size="lg" delay="1.05s" />
        </div>

        {/* Distant mountain & illuminated city skyline SVG */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="relative z-10 block h-32 sm:h-44 lg:h-52 w-full"
        >
          {/* Soft violet mountain horizon */}
          <path
            d="M0 150 Q160 72 340 120 Q520 55 720 112 Q940 60 1160 118 Q1310 78 1440 116 L1440 220 L0 220 Z"
            fill="#191b47"
            opacity="0.72"
          />
          {/* Closer indigo hill */}
          <path
            d="M0 164 Q220 118 460 156 Q720 108 980 152 Q1220 116 1440 156 L1440 220 L0 220 Z"
            fill="#111538"
          />

          {/* City skyline buildings */}
          <g fill="#0a0e29">
            <rect x="0" y="138" width="66" height="82" />
            <rect x="64" y="114" width="52" height="106" />
            <rect x="114" y="142" width="76" height="78" />
            <rect x="188" y="96" width="54" height="124" />
            <rect x="208" y="72" width="14" height="24" />
            <rect x="240" y="128" width="68" height="92" />
            <rect x="306" y="106" width="58" height="114" />
            <rect x="362" y="146" width="84" height="74" />
            <rect x="444" y="122" width="60" height="98" />
            <rect x="502" y="136" width="90" height="84" />
            <rect x="590" y="112" width="58" height="108" />
            <rect x="646" y="138" width="76" height="82" />
            <rect x="720" y="126" width="68" height="94" />
            <rect x="786" y="142" width="92" height="78" />
            <rect x="876" y="110" width="62" height="110" />
            <rect x="936" y="134" width="74" height="86" />
            <rect x="1008" y="92" width="58" height="128" />
            <rect x="1032" y="66" width="10" height="26" />
            <rect x="1064" y="124" width="70" height="96" />
            <rect x="1132" y="102" width="66" height="118" />
            <rect x="1196" y="132" width="78" height="88" />
            <rect x="1272" y="112" width="64" height="108" />
            <rect x="1334" y="134" width="106" height="86" />
          </g>

          {/* Warm illuminated windows */}
          <g fill="#f5c451" opacity="0.68">
            <rect x="78" y="126" width="6" height="8" rx="1" />
            <rect x="94" y="126" width="6" height="8" rx="1" />
            <rect x="78" y="142" width="6" height="8" rx="1" />
            <rect x="200" y="110" width="6" height="9" rx="1" />
            <rect x="218" y="110" width="6" height="9" rx="1" />
            <rect x="200" y="128" width="6" height="9" rx="1" />
            <rect x="218" y="146" width="6" height="9" rx="1" />
            <rect x="318" y="120" width="6" height="8" rx="1" />
            <rect x="336" y="120" width="6" height="8" rx="1" />
            <rect x="458" y="136" width="6" height="8" rx="1" />
            <rect x="604" y="126" width="6" height="9" rx="1" />
            <rect x="622" y="126" width="6" height="9" rx="1" />
            <rect x="890" y="124" width="6" height="9" rx="1" />
            <rect x="908" y="124" width="6" height="9" rx="1" />
            <rect x="1020" y="108" width="6" height="9" rx="1" />
            <rect x="1038" y="108" width="6" height="9" rx="1" />
            <rect x="1020" y="128" width="6" height="9" rx="1" />
            <rect x="1148" y="118" width="6" height="9" rx="1" />
            <rect x="1166" y="134" width="6" height="9" rx="1" />
            <rect x="1288" y="126" width="6" height="8" rx="1" />
            <rect x="1306" y="142" width="6" height="8" rx="1" />
          </g>

          {/* Coral & teal accent windows */}
          <g opacity="0.55">
            <rect x="128" y="156" width="6" height="8" rx="1" fill="#f27d6b" />
            <rect x="256" y="144" width="6" height="8" rx="1" fill="#49d3b8" />
            <rect x="520" y="150" width="6" height="8" rx="1" fill="#f27d6b" />
            <rect x="954" y="148" width="6" height="8" rx="1" fill="#49d3b8" />
            <rect x="1214" y="148" width="6" height="8" rx="1" fill="#f27d6b" />
          </g>

          {/* Foreground hill fading smoothly into page canvas */}
          <path
            d="M0 184 Q360 162 720 180 Q1080 160 1440 182 L1440 220 L0 220 Z"
            fill="#06081a"
          />
        </svg>
      </div>
    </section>
  );
}
