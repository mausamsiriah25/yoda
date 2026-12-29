import React from 'react';
import type { GameSlug } from '@/data/games';

export function GameThumbnail({ slug, className }: { slug: GameSlug; className?: string }) {
  switch (slug) {
    case '2048':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <rect width="320" height="180" fill="#0B100D" />
          <rect x="86" y="18" width="148" height="144" rx="14" fill="#141C17" stroke="#26342A" strokeWidth="2" />
          <rect x="98" y="30" width="58" height="58" rx="8" fill="#1D2B21" />
          <text x="127" y="67" textAnchor="middle" fill="#9BA79D" fontSize="22" fontWeight="700" fontFamily="monospace">512</text>
          <rect x="164" y="30" width="58" height="58" rx="8" fill="#2A4A31" />
          <text x="193" y="67" textAnchor="middle" fill="#F2F5F2" fontSize="20" fontWeight="700" fontFamily="monospace">1024</text>
          <rect x="98" y="96" width="58" height="58" rx="8" fill="#17221A" />
          <text x="127" y="133" textAnchor="middle" fill="#75E36A" fontSize="22" fontWeight="700" fontFamily="monospace">256</text>
          <rect x="164" y="96" width="58" height="58" rx="8" fill="#75E36A" />
          <text x="193" y="133" textAnchor="middle" fill="#080B09" fontSize="20" fontWeight="800" fontFamily="monospace">2048</text>
        </svg>
      );
    case 'arrow-escape':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <rect width="320" height="180" fill="#0B100D" />
          <rect x="64" y="22" width="192" height="136" rx="14" fill="#141C17" stroke="#26342A" strokeWidth="2" />
          {/* Arrows */}
          <path d="M100 62H144M144 62L132 50M144 62L132 74" stroke="#75E36A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M180 124V76M180 76L168 88M180 76L192 88" stroke="#39B54A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M222 118H178M178 118L190 106M178 118L190 130" stroke="#9BA79D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M114 96V138M114 138L102 126M114 138L126 126" stroke="#75E36A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'happy-glass':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <rect width="320" height="180" fill="#0B100D" />
          {/* Tap */}
          <rect x="64" y="18" width="44" height="16" rx="4" fill="#26342A" />
          <rect x="92" y="34" width="12" height="14" rx="2" fill="#39B54A" />
          {/* Drawn ramp */}
          <path d="M84 74C118 82 146 98 184 102" stroke="#75E36A" strokeWidth="5" strokeLinecap="round" />
          {/* Water droplets */}
          <circle cx="98" cy="58" r="5" fill="#60A5FA" />
          <circle cx="122" cy="78" r="5" fill="#60A5FA" />
          <circle cx="158" cy="94" r="5" fill="#60A5FA" />
          {/* Glass */}
          <path d="M180 96L190 156H244L254 96" stroke="#F2F5F2" strokeWidth="3" strokeLinejoin="round" />
          <path d="M186 124L191 154H243L248 124Z" fill="#60A5FA" fillOpacity="0.65" />
          <circle cx="206" cy="128" r="3" fill="#080B09" />
          <circle cx="228" cy="128" r="3" fill="#080B09" />
          <path d="M210 138C214 142 220 142 224 138" stroke="#080B09" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'last-fighter':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="lfBg" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1A090B" />
              <stop offset="100%" stopColor="#090809" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill="url(#lfBg)" />
          {/* Floor */}
          <line x1="20" y1="146" x2="300" y2="146" stroke="#7F1D1D" strokeWidth="2" />
          {/* HERO (Crimson Red) */}
          <circle cx="105" cy="68" r="12" fill="#EF4444" />
          <path d="M105 80V114M105 90L138 82M105 92L86 102M105 114L88 144M105 114L126 144" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          {/* Strike spark */}
          <path d="M148 76L164 82L152 92" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" />
          {/* NVP (Black with dark edge light) */}
          <circle cx="215" cy="70" r="12" fill="#18181B" stroke="#52525B" strokeWidth="2" />
          <path d="M215 82V116M215 92L186 96M215 92L234 106M215 116L198 144M215 116L234 144" stroke="#27272A" strokeWidth="6" strokeLinecap="round" />
          <circle cx="210" cy="69" r="2" fill="#EF4444" />
          <text x="160" y="32" textAnchor="middle" fill="#EF4444" fontSize="13" fontWeight="800" letterSpacing="3">HERO VS NVP</text>
        </svg>
      );
    case 'minesweeper':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <rect width="320" height="180" fill="#0B100D" />
          <rect x="78" y="22" width="164" height="136" rx="12" fill="#141C17" stroke="#26342A" strokeWidth="2" />
          {/* Grid cells */}
          <rect x="92" y="36" width="38" height="38" rx="6" fill="#101612" stroke="#26342A" />
          <text x="111" y="62" textAnchor="middle" fill="#60A5FA" fontSize="20" fontWeight="700" fontFamily="monospace">1</text>
          <rect x="140" y="36" width="38" height="38" rx="6" fill="#101612" stroke="#26342A" />
          <text x="159" y="62" textAnchor="middle" fill="#75E36A" fontSize="20" fontWeight="700" fontFamily="monospace">2</text>
          <rect x="188" y="36" width="38" height="38" rx="6" fill="#1C2820" stroke="#39B54A" />
          {/* Flag */}
          <path d="M203 66V44M203 44L217 50L203 56" stroke="#EF4444" strokeWidth="2.5" fill="#EF4444" />
          <rect x="92" y="84" width="38" height="38" rx="6" fill="#1C2820" stroke="#26342A" />
          <rect x="140" y="84" width="38" height="38" rx="6" fill="#101612" stroke="#26342A" />
          <text x="159" y="110" textAnchor="middle" fill="#F59E0B" fontSize="20" fontWeight="700" fontFamily="monospace">3</text>
          <rect x="188" y="84" width="38" height="38" rx="6" fill="#1C2820" stroke="#26342A" />
        </svg>
      );
    case 'snake':
      return (
        <svg viewBox="0 0 320 180" fill="none" className={className} aria-hidden="true">
          <rect width="320" height="180" fill="#0B100D" />
          <rect x="52" y="20" width="216" height="140" rx="12" fill="#101612" stroke="#26342A" strokeWidth="2" />
          {/* Snake body */}
          <path d="M84 118H156V78H206" stroke="#39B54A" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          {/* Snake head */}
          <rect x="196" y="68" width="22" height="20" rx="6" fill="#75E36A" />
          <circle cx="211" cy="74" r="2" fill="#080B09" />
          <circle cx="211" cy="82" r="2" fill="#080B09" />
          {/* Food */}
          <circle cx="242" cy="78" r="7" fill="#EF4444" />
        </svg>
      );
  }
}
