import type { CSSProperties } from 'react';
import type { CharacterId } from '../data/content';

interface CharacterProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  delay?: string;
}

const SIZE_MAP = {
  sm: 'w-16 h-20',
  md: 'w-24 h-28 sm:w-28 sm:h-32',
  lg: 'w-28 h-32 sm:w-32 sm:h-36 lg:w-36 lg:h-40',
};

export function PandaCharacter({ className = '', size = 'lg', delay = '0s' }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 140 160"
      className={`${SIZE_MAP[size]} animate-char-bob select-none ${className}`}
      style={{ '--char-delay': delay, '--char-duration': '3.6s' } as CSSProperties}
      role="img"
      aria-label="Cute panda wearing a gold and coral party hat"
    >
      {/* Contact shadow */}
      <ellipse cx="70" cy="148" rx="34" ry="7" fill="rgba(4,6,18,0.48)" />
      {/* Feet */}
      <ellipse cx="52" cy="140" rx="12" ry="9" fill="#1e2238" />
      <ellipse cx="88" cy="140" rx="12" ry="9" fill="#1e2238" />
      <ellipse cx="52" cy="141" rx="6" ry="4" fill="#3a3f63" />
      <ellipse cx="88" cy="141" rx="6" ry="4" fill="#3a3f63" />

      {/* Waving left arm */}
      <g className="animate-wave-arm">
        <ellipse cx="34" cy="108" rx="10" ry="18" transform="rotate(28 34 108)" fill="#1e2238" />
        {/* Tiny golden sparkler */}
        <line x1="22" y1="92" x2="16" y2="70" stroke="#ffe399" strokeWidth="2.5" strokeLinecap="round" />
        <g transform="translate(16, 68)">
          <circle r="5" fill="#fff3cc" />
          <path d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z" fill="#f5c451" />
        </g>
      </g>

      {/* Right arm */}
      <ellipse cx="106" cy="112" rx="10" ry="17" transform="rotate(-24 106 112)" fill="#1e2238" />

      {/* Body */}
      <ellipse cx="70" cy="116" rx="32" ry="30" fill="#f7f3eb" />
      {/* Cozy coral scarf */}
      <path d="M44 96 Q70 107 96 96 Q98 106 94 109 Q70 118 46 109 Q42 106 44 96 Z" fill="#f27d6b" />
      <path d="M78 105 L86 126 L75 128 L71 108 Z" fill="#dd5d4c" />
      <line x1="78" y1="127" x2="86" y2="126" stroke="#ffe399" strokeWidth="2.5" strokeLinecap="round" />

      {/* Head ears */}
      <circle cx="43" cy="51" r="13" fill="#1e2238" />
      <circle cx="97" cy="51" r="13" fill="#1e2238" />
      <circle cx="43" cy="51" r="6" fill="#3a3f63" />
      <circle cx="97" cy="51" r="6" fill="#3a3f63" />

      {/* Head */}
      <ellipse cx="70" cy="72" rx="35" ry="30" fill="#f7f3eb" />

      {/* Eye patches */}
      <ellipse cx="55" cy="71" rx="11" ry="9" transform="rotate(-12 55 71)" fill="#1e2238" />
      <ellipse cx="85" cy="71" rx="11" ry="9" transform="rotate(12 85 71)" fill="#1e2238" />
      {/* Bright eyes */}
      <circle cx="56" cy="70" r="4.2" fill="#0d0f1d" />
      <circle cx="84" cy="70" r="4.2" fill="#0d0f1d" />
      <circle cx="57.5" cy="68.5" r="1.7" fill="#ffffff" />
      <circle cx="85.5" cy="68.5" r="1.7" fill="#ffffff" />

      {/* Rosy cheeks */}
      <ellipse cx="44" cy="81" rx="5.5" ry="3.2" fill="#ff9e99" opacity="0.65" />
      <ellipse cx="96" cy="81" rx="5.5" ry="3.2" fill="#ff9e99" opacity="0.65" />

      {/* Nose & smile */}
      <ellipse cx="70" cy="79" rx="5" ry="3.6" fill="#1e2238" />
      <path d="M64 85 Q70 90 76 85" stroke="#1e2238" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Party hat */}
      <g transform="rotate(-6 70 46)">
        <polygon points="52,48 70,12 88,48" fill="#f5c451" />
        <path d="M58 37 L82 37" stroke="#f27d6b" strokeWidth="4" strokeLinecap="round" />
        <path d="M63 26 L77 26" stroke="#6d43a8" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="70" cy="48" rx="19" ry="4" fill="#ffe399" />
        <circle cx="70" cy="10" r="6" fill="#f27d6b" />
        <circle cx="68" cy="8" r="2" fill="#ffcfb8" />
      </g>
    </svg>
  );
}

export function PenguinCharacter({ className = '', size = 'lg', delay = '0.4s' }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 140 160"
      className={`${SIZE_MAP[size]} animate-char-bob select-none ${className}`}
      style={{ '--char-delay': delay, '--char-duration': '3.3s' } as CSSProperties}
      role="img"
      aria-label="Cute penguin wearing a violet party hat and coral scarf"
    >
      <ellipse cx="70" cy="148" rx="30" ry="6.5" fill="rgba(4,6,18,0.48)" />
      {/* Feet */}
      <ellipse cx="55" cy="142" rx="11" ry="5.5" fill="#f5a642" />
      <ellipse cx="85" cy="142" rx="11" ry="5.5" fill="#f5a642" />

      {/* Left flipper waving */}
      <g className="animate-wave-arm">
        <ellipse cx="32" cy="100" rx="9" ry="22" transform="rotate(38 32 100)" fill="#202a52" />
      </g>
      {/* Right flipper */}
      <ellipse cx="108" cy="108" rx="9" ry="20" transform="rotate(-30 108 108)" fill="#202a52" />

      {/* Body */}
      <ellipse cx="70" cy="96" rx="34" ry="46" fill="#202a52" />
      {/* White belly */}
      <ellipse cx="70" cy="106" rx="24" ry="32" fill="#f7f5f0" />
      {/* Face mask */}
      <ellipse cx="58" cy="70" rx="13" ry="14" fill="#f7f5f0" />
      <ellipse cx="82" cy="70" rx="13" ry="14" fill="#f7f5f0" />

      {/* Eyes */}
      <circle cx="57" cy="69" r="5" fill="#0d1124" />
      <circle cx="83" cy="69" r="5" fill="#0d1124" />
      <circle cx="58.8" cy="67.2" r="2" fill="#ffffff" />
      <circle cx="84.8" cy="67.2" r="2" fill="#ffffff" />

      {/* Rosy cheeks */}
      <ellipse cx="47" cy="77" rx="5" ry="2.8" fill="#ff9e99" opacity="0.65" />
      <ellipse cx="93" cy="77" rx="5" ry="2.8" fill="#ff9e99" opacity="0.65" />

      {/* Beak */}
      <path d="M63 75 Q70 72 77 75 L70 84 Z" fill="#f5a642" />

      {/* Scarf */}
      <path d="M41 88 Q70 98 99 88 Q100 97 96 100 Q70 109 44 100 Q40 97 41 88 Z" fill="#f27d6b" />
      <path d="M52 97 L46 118 L57 119 L61 99 Z" fill="#dd5d4c" />
      <line x1="47" y1="117" x2="56" y2="118" stroke="#ffe399" strokeWidth="2.5" strokeLinecap="round" />

      {/* Party hat */}
      <g transform="rotate(8 70 50)">
        <polygon points="54,50 70,15 86,50" fill="#6d43a8" />
        <circle cx="64" cy="40" r="2.6" fill="#ffe399" />
        <circle cx="75" cy="34" r="2.4" fill="#49d3b8" />
        <circle cx="68" cy="26" r="2" fill="#f27d6b" />
        <ellipse cx="70" cy="50" rx="17" ry="3.8" fill="#9e75ff" />
        <circle cx="70" cy="13" r="5.5" fill="#f5c451" />
        <circle cx="68" cy="11" r="2" fill="#fff5cc" />
      </g>
    </svg>
  );
}

export function BunnyCharacter({ className = '', size = 'lg', delay = '0.8s' }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 140 160"
      className={`${SIZE_MAP[size]} animate-char-bob select-none ${className}`}
      style={{ '--char-delay': delay, '--char-duration': '4s' } as CSSProperties}
      role="img"
      aria-label="Cute bunny wearing a coral starry party hat"
    >
      <ellipse cx="70" cy="148" rx="28" ry="6.5" fill="rgba(4,6,18,0.48)" />

      {/* Ears */}
      <g className="animate-ear-wiggle">
        <ellipse cx="52" cy="39" rx="9" ry="26" transform="rotate(-12 52 39)" fill="#f5eef8" />
        <ellipse cx="52" cy="41" rx="4.5" ry="18" transform="rotate(-12 52 41)" fill="#f6b5c4" />
      </g>
      <ellipse cx="89" cy="40" rx="9" ry="25" transform="rotate(14 89 40)" fill="#f5eef8" />
      <ellipse cx="89" cy="42" rx="4.5" ry="17" transform="rotate(14 89 42)" fill="#f6b5c4" />

      {/* Feet */}
      <ellipse cx="56" cy="141" rx="11" ry="6.5" fill="#e8ddec" />
      <ellipse cx="84" cy="141" rx="11" ry="6.5" fill="#e8ddec" />

      {/* Arms holding mini gold star */}
      <ellipse cx="44" cy="112" rx="9" ry="15" transform="rotate(25 44 112)" fill="#f5eef8" />
      <ellipse cx="96" cy="112" rx="9" ry="15" transform="rotate(-25 96 112)" fill="#f5eef8" />

      {/* Body */}
      <ellipse cx="70" cy="116" rx="28" ry="27" fill="#f5eef8" />
      <ellipse cx="70" cy="119" rx="17" ry="18" fill="#ffffff" />

      {/* Bowtie */}
      <path d="M58 96 L70 101 L58 106 Z" fill="#49d3b8" />
      <path d="M82 96 L70 101 L82 106 Z" fill="#49d3b8" />
      <circle cx="70" cy="101" r="3.2" fill="#f5c451" />

      {/* Tiny star badge on belly */}
      <path
        d="M70 112 L72.6 118.4 L79.5 119 L74.2 123.5 L75.9 130.2 L70 126.5 L64.1 130.2 L65.8 123.5 L60.5 119 L67.4 118.4 Z"
        fill="#f5c451"
      />

      {/* Head */}
      <ellipse cx="70" cy="76" rx="31" ry="26" fill="#f5eef8" />

      {/* Eyes */}
      <circle cx="57" cy="74" r="4.5" fill="#231c38" />
      <circle cx="83" cy="74" r="4.5" fill="#231c38" />
      <circle cx="58.6" cy="72.3" r="1.8" fill="#ffffff" />
      <circle cx="84.6" cy="72.3" r="1.8" fill="#ffffff" />

      {/* Cheeks */}
      <ellipse cx="47" cy="82" rx="5.5" ry="3.2" fill="#f6a0b3" opacity="0.7" />
      <ellipse cx="93" cy="82" rx="5.5" ry="3.2" fill="#f6a0b3" opacity="0.7" />

      {/* Cute nose & mouth */}
      <polygon points="66.5,80 73.5,80 70,84.5" fill="#f27d6b" />
      <path d="M64.5 87 Q67.5 90.5 70 87 Q72.5 90.5 75.5 87" stroke="#231c38" strokeWidth="1.9" fill="none" strokeLinecap="round" />

      {/* Party hat tucked cleanly between ears */}
      <polygon points="59,53 70,18 81,53" fill="#f27d6b" />
      <path d="M62 43 L78 43" stroke="#ffe399" strokeWidth="3" strokeLinecap="round" />
      <circle cx="70" cy="31" r="2.2" fill="#ffffff" />
      <ellipse cx="70" cy="53" rx="12" ry="3" fill="#ffac99" />
      <circle cx="70" cy="16" r="5" fill="#ffe399" />
    </svg>
  );
}

export function FoxCharacter({ className = '', size = 'lg', delay = '1.1s' }: CharacterProps) {
  return (
    <svg
      viewBox="0 0 140 160"
      className={`${SIZE_MAP[size]} animate-char-bob select-none ${className}`}
      style={{ '--char-delay': delay, '--char-duration': '3.5s' } as CSSProperties}
      role="img"
      aria-label="Cute fox wearing a teal and gold party hat"
    >
      <ellipse cx="70" cy="148" rx="32" ry="6.5" fill="rgba(4,6,18,0.48)" />

      {/* Fluffy swaying tail */}
      <g className="animate-tail-wag">
        <path
          d="M84 128 Q116 124 122 100 Q114 96 102 106 Q92 114 82 118 Z"
          fill="#e26e45"
        />
        <path
          d="M111 108 Q119 102 122 100 Q115 97 109 102 Z"
          fill="#fff5e6"
        />
      </g>

      {/* Feet */}
      <ellipse cx="56" cy="141" rx="9" ry="6" fill="#2d2038" />
      <ellipse cx="84" cy="141" rx="9" ry="6" fill="#2d2038" />

      {/* Body */}
      <ellipse cx="70" cy="116" rx="26" ry="27" fill="#e26e45" />
      <ellipse cx="70" cy="119" rx="16" ry="20" fill="#fff5e6" />

      {/* Arms */}
      <ellipse cx="44" cy="112" rx="8" ry="15" transform="rotate(24 44 112)" fill="#e26e45" />
      <g className="animate-wave-arm">
        <ellipse cx="96" cy="108" rx="8" ry="16" transform="rotate(-34 96 108)" fill="#e26e45" />
      </g>

      {/* Cozy gold scarf */}
      <path d="M46 95 Q70 105 94 95 Q95 103 92 106 Q70 114 48 106 Q45 103 46 95 Z" fill="#f5c451" />
      <path d="M76 104 L83 123 L73 125 L69 106 Z" fill="#dda22e" />

      {/* Ears */}
      <polygon points="41,65 44,34 62,56" fill="#e26e45" />
      <polygon points="46,60 47,42 58,56" fill="#fff5e6" />
      <polygon points="99,65 96,34 78,56" fill="#e26e45" />
      <polygon points="94,60 93,42 82,56" fill="#fff5e6" />

      {/* Head */}
      <ellipse cx="70" cy="74" rx="32" ry="26" fill="#e26e45" />
      {/* White cheek fur */}
      <path d="M40 76 Q55 78 70 86 Q85 78 100 76 Q96 98 70 98 Q44 98 40 76 Z" fill="#fff5e6" />

      {/* Eyes */}
      <circle cx="56" cy="72" r="4.3" fill="#231c38" />
      <circle cx="84" cy="72" r="4.3" fill="#231c38" />
      <circle cx="57.5" cy="70.5" r="1.7" fill="#ffffff" />
      <circle cx="85.5" cy="70.5" r="1.7" fill="#ffffff" />

      {/* Cheeks */}
      <ellipse cx="46" cy="82" rx="5" ry="2.8" fill="#ff9d94" opacity="0.65" />
      <ellipse cx="94" cy="82" rx="5" ry="2.8" fill="#ff9d94" opacity="0.65" />

      {/* Nose & smile */}
      <ellipse cx="70" cy="81" rx="4.6" ry="3.2" fill="#231c38" />
      <path d="M64 86.5 Q70 90.5 76 86.5" stroke="#231c38" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Party hat */}
      <g transform="rotate(6 70 50)">
        <polygon points="55,51 70,17 85,51" fill="#49d3b8" />
        <path d="M59 41 L81 41" stroke="#f5c451" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M63 30 L77 30" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        <ellipse cx="70" cy="51" rx="16" ry="3.5" fill="#92ebda" />
        <circle cx="70" cy="15" r="5" fill="#f5c451" />
      </g>
    </svg>
  );
}

export function CharacterAvatar({
  id,
  size = 'sm',
  className = '',
}: {
  id: CharacterId;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  switch (id) {
    case 'panda':
      return <PandaCharacter size={size} className={className} />;
    case 'penguin':
      return <PenguinCharacter size={size} className={className} />;
    case 'bunny':
      return <BunnyCharacter size={size} className={className} />;
    case 'fox':
      return <FoxCharacter size={size} className={className} />;
  }
}
