import React from 'react';
import { cn } from '@/lib/utils';

interface BrandProps {
  className?: string;
}

/**
 * Original YODA secondary icon / emblem:
 * A geometric alien-mentor silhouette with upward cybernetic crests and glowing visor eyes.
 * Designed as an original futuristic gaming brand mark.
 */
export function YodaIcon({ className }: BrandProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-9 w-9', className)}
      aria-hidden="true"
    >
      {/* Outer dark badge */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0E1410" stroke="#26342A" strokeWidth="2" />
      {/* Upward geometric crests (distinctive futuristic silhouette) */}
      <path
        d="M16 24L11 11L24 18"
        fill="#39B54A"
        stroke="#75E36A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M48 24L53 11L40 18"
        fill="#39B54A"
        stroke="#75E36A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Geometric dome head */}
      <path
        d="M16 28C16 19.1634 23.1634 13 32 13C40.8366 13 48 19.1634 48 28V35C48 43.8366 40.8366 49 32 49C23.1634 49 16 43.8366 16 35V28Z"
        fill="#162119"
        stroke="#75E36A"
        strokeWidth="2"
      />
      {/* Visor band */}
      <rect x="20" y="25" width="24" height="11" rx="5.5" fill="#080B09" stroke="#26342A" strokeWidth="1.2" />
      {/* Expressive mentor eyes */}
      <circle cx="26.5" cy="30.5" r="3" fill="#75E36A" />
      <circle cx="37.5" cy="30.5" r="3" fill="#75E36A" />
      <circle cx="27.4" cy="29.6" r="1" fill="#F2F5F2" />
      <circle cx="38.4" cy="29.6" r="1" fill="#F2F5F2" />
      {/* Wise playful smile */}
      <path
        d="M27.5 41.5C29 43 35 43 36.5 41.5"
        stroke="#75E36A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Crown node */}
      <circle cx="32" cy="18" r="2" fill="#75E36A" />
    </svg>
  );
}

/**
 * Primary YODA horizontal logo with emblem and wordmark.
 */
export function YodaLogo({ className }: BrandProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <YodaIcon className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-[0.14em] text-[#F2F5F2]">
          YODA
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#75E36A]">
          Play &bull; Compete
        </span>
      </span>
    </span>
  );
}

/**
 * Full-body / bust original YODA alien mentor mascot illustration for Hero & empty states.
 */
export function YodaMascot({ className }: BrandProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-56 w-56', className)}
      role="img"
      aria-label="YODA original alien mentor mascot"
    >
      <defs>
        <radialGradient id="yodaGlow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#75E36A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#080B09" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cloakGrad" x1="120" y1="138" x2="120" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B281F" />
          <stop offset="100%" stopColor="#0E1410" />
        </linearGradient>
      </defs>

      {/* Ambient radial aura */}
      <circle cx="120" cy="116" r="102" fill="url(#yodaGlow)" />

      {/* Orbiting geometric game ring */}
      <ellipse
        cx="120"
        cy="126"
        rx="94"
        ry="30"
        transform="rotate(-12 120 126)"
        stroke="#26342A"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle cx="206" cy="108" r="4" fill="#75E36A" />
      <circle cx="34" cy="145" r="3" fill="#39B54A" />

      {/* Futuristic mentor collar & cloak */}
      <path
        d="M58 212C62 168 85 148 120 148C155 148 178 168 182 212H58Z"
        fill="url(#cloakGrad)"
        stroke="#26342A"
        strokeWidth="2.5"
      />
      {/* Tech collar trim */}
      <path
        d="M78 156L120 176L162 156"
        stroke="#75E36A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Chest power glyph */}
      <polygon
        points="120,180 129,192 120,204 111,192"
        fill="#080B09"
        stroke="#75E36A"
        strokeWidth="2"
      />
      <circle cx="120" cy="192" r="2.5" fill="#75E36A" />

      {/* Upward cybernetic mentor crests */}
      <path
        d="M66 94L42 48L86 72"
        fill="#1B281F"
        stroke="#75E36A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M64 85L51 60L78 74"
        fill="#39B54A"
        fillOpacity="0.4"
      />
      <path
        d="M174 94L198 48L154 72"
        fill="#1B281F"
        stroke="#75E36A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M176 85L189 60L162 74"
        fill="#39B54A"
        fillOpacity="0.4"
      />

      {/* Head dome */}
      <rect
        x="66"
        y="54"
        width="108"
        height="98"
        rx="46"
        fill="#141C17"
        stroke="#75E36A"
        strokeWidth="2.5"
      />

      {/* Forehead mentor crest node */}
      <path d="M120 62L126 70L120 78L114 70Z" fill="#75E36A" />

      {/* Dark visor */}
      <rect
        x="79"
        y="86"
        width="82"
        height="34"
        rx="17"
        fill="#080B09"
        stroke="#26342A"
        strokeWidth="2"
      />

      {/* Glowing expressive eyes */}
      <circle cx="101" cy="103" r="9" fill="#75E36A" />
      <circle cx="139" cy="103" r="9" fill="#75E36A" />
      <circle cx="103.5" cy="100.5" r="3" fill="#F2F5F2" />
      <circle cx="141.5" cy="100.5" r="3" fill="#F2F5F2" />

      {/* Friendly intelligent smile */}
      <path
        d="M107 132C113 137 127 137 133 132"
        stroke="#75E36A"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Floating controller/orb in hand */}
      <circle cx="188" cy="168" r="14" fill="#101612" stroke="#75E36A" strokeWidth="2" />
      <path d="M183 168H193M188 163V173" stroke="#75E36A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
