'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { Menu, X, Trophy, BookOpen, MessageSquare, Gamepad2, User } from 'lucide-react';
import { YodaIcon } from '@/components/brand/YodaBrand';
import { Magnetic } from '@/components/ui/Magnetic';
import { cn } from '@/lib/utils';

const CENTER_LINKS = [
  { href: '/leaderboards', label: 'LeaderBoard', icon: Trophy },
  { href: '/blog', label: 'Blogs', icon: BookOpen },
  { href: '/feedback', label: 'Feedback', icon: MessageSquare },
];

function YodaGamesBrandMark() {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <YodaIcon className="h-10 w-10 shrink-0 drop-shadow-[0_0_12px_rgba(57,255,77,0.45)]" />
      <span className="flex flex-col leading-[0.82]">
        <span className="font-logo text-[28px] font-normal tracking-[0.02em] text-[#9bffab] drop-shadow-[0_0_12px_rgba(57,255,77,0.35)] sm:text-[32px]">
          Yoda
        </span>
        <span className="font-logo pl-3 text-[20px] font-normal tracking-[0.04em] text-[#7dff94] sm:text-[23px]">
          Games
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const activeHref = CENTER_LINKS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  )?.href;
  const pillTarget = hoveredHref ?? activeHref ?? null;

  return (
    <header className="sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between gap-4 rounded-xl border border-[#39ff4d]/55 bg-[#020803]/92 px-4 shadow-[0_0_28px_rgba(34,197,94,0.16),inset_0_1px_0_rgba(155,255,171,0.15)] backdrop-blur-xl sm:px-6">
        {/* LEFT: Original YODA Character + Stacked Wordmark */}
        <Link
          href="/"
          className="rounded-lg transition-transform hover:scale-[1.02]"
          aria-label="Yoda Games Home"
          onClick={() => setMobileOpen(false)}
        >
          <YodaGamesBrandMark />
        </Link>

        {/* CENTER: Console Monospace Navigation with Tap Pill Glide */}
        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="relative hidden items-center gap-2 md:flex"
        >
          {CENTER_LINKS.map((item) => {
            const isHighlighted = pillTarget === item.href;
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                onBlur={() => setHoveredHref(null)}
                className={cn(
                  'relative z-10 rounded-full px-4 py-1.5 font-mono text-sm font-medium tracking-wide transition-colors',
                  isActive || isHighlighted
                    ? 'text-[#39ff4d]'
                    : 'text-[#e5f5e8]/90 hover:text-[#39ff4d]'
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="yoda-station-nav-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#39ff4d]/45 bg-[#39ff4d]/10 shadow-[0_0_18px_rgba(57,255,77,0.22)]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: Outlined Sign In + Neon Solid Play now */}
        <div className="hidden items-center gap-3 md:flex">
          <Magnetic strength={0.2}>
            <Link
              href="/auth"
              className="inline-flex items-center justify-center rounded-full border border-[#39ff4d]/80 bg-black px-5 py-1.5 font-mono text-sm font-bold text-white transition-all hover:bg-[#39ff4d]/10 hover:shadow-[0_0_18px_rgba(57,255,77,0.3)]"
            >
              Sign In
            </Link>
          </Magnetic>
          <Magnetic strength={0.22}>
            <Link
              href="/games"
              className="inline-flex items-center justify-center rounded-full bg-[#39ff4d] px-5 py-1.5 font-mono text-sm font-extrabold text-black shadow-[0_0_24px_rgba(57,255,77,0.55)] transition-all hover:bg-[#5dff6e] hover:shadow-[0_0_32px_rgba(57,255,77,0.75)]"
            >
              Play now
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39ff4d]/45 bg-black text-[#39ff4d] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-[1380px] rounded-xl border border-[#39ff4d]/40 bg-[#020803]/98 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {CENTER_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-4 py-2.5 font-mono text-sm font-medium transition-colors',
                    active
                      ? 'border border-[#39ff4d]/45 bg-[#39ff4d]/12 text-[#39ff4d]'
                      : 'text-[#ebfff0]/85 hover:bg-[#39ff4d]/8 hover:text-[#39ff4d]'
                  )}
                >
                  <Icon className="h-4 w-4 text-[#39ff4d]" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/games"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-2.5 font-mono text-sm font-medium text-[#ebfff0]/85 hover:bg-[#39ff4d]/8 hover:text-[#39ff4d]"
            >
              <Gamepad2 className="h-4 w-4 text-[#39ff4d]" />
              All Games
            </Link>
            <Link
              href="/profile"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-2.5 font-mono text-sm font-medium text-[#ebfff0]/85 hover:bg-[#39ff4d]/8 hover:text-[#39ff4d]"
            >
              <User className="h-4 w-4 text-[#39ff4d]" />
              Profile
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#39ff4d]/20 pt-3">
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#39ff4d]/75 bg-black px-4 py-2 text-center font-mono text-sm font-bold text-white"
              >
                Sign In
              </Link>
              <Link
                href="/games"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#39ff4d] px-4 py-2 text-center font-mono text-sm font-extrabold text-black shadow-[0_0_16px_rgba(57,255,77,0.45)]"
              >
                Play now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
