'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Trophy, BookOpen, MessageSquare, Gamepad2, User, LogOut } from 'lucide-react';
import { YodaIcon } from '@/components/brand/YodaBrand';
import { Magnetic } from '@/components/ui/Magnetic';
import { useAuthSession } from '@/hooks/useAuthSession';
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

function getInitials(name: string): string {
  const parts = name.trim().split(/[\s._-]+/).filter(Boolean);
  if (parts.length === 0) return 'Y';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const { user, profile, loading, signOut } = useAuthSession();

  const activeHref = CENTER_LINKS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  )?.href;
  const pillTarget = hoveredHref ?? activeHref ?? null;

  const avatarUrl =
    (user?.user_metadata?.avatar_url as string | undefined) ||
    (user?.user_metadata?.picture as string | undefined) ||
    null;

  const displayName =
    profile?.display_name ||
    profile?.username ||
    (user?.user_metadata?.username as string | undefined) ||
    user?.email?.split('@')[0] ||
    'Player';

  const username =
    profile?.username ||
    (user?.user_metadata?.username as string | undefined) ||
    user?.email?.split('@')[0] ||
    'player';

  const useYodaAvatar = !avatarUrl && (!profile?.avatar_key || profile.avatar_key === 'yoda-default');

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleSignOut = async () => {
    setMenuOpen(false);
    setMobileOpen(false);
    await signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between gap-4 rounded-xl border border-[#39ff4d]/55 bg-[#020803]/92 px-4 shadow-[0_0_28px_rgba(34,197,94,0.16),inset_0_1px_0_rgba(155,255,171,0.15)] backdrop-blur-xl sm:px-6">
        {/* LEFT: Original YODA Character + Stacked Irish Grover Wordmark */}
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

        {/* RIGHT: Dynamic Auth Control (Loading skeleton -> Avatar dropdown OR Sign In) + Play now */}
        <div className="hidden items-center gap-3 md:flex">
          {loading ? (
            <div
              aria-hidden="true"
              className="h-9 w-[92px] rounded-full border border-[#39ff4d]/20 yoda-skeleton-shimmer"
            />
          ) : user ? (
            <div ref={dropdownRef} className="relative">
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={`Open profile menu for ${displayName}`}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border bg-[#061409] transition-all',
                    menuOpen
                      ? 'border-[#39ff4d] shadow-[0_0_20px_rgba(57,255,77,0.55)]'
                      : 'border-[#39ff4d]/65 hover:border-[#39ff4d] hover:shadow-[0_0_16px_rgba(57,255,77,0.38)]'
                  )}
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : useYodaAvatar ? (
                    <YodaIcon className="h-9 w-9" />
                  ) : (
                    <span className="font-mono text-xs font-extrabold text-[#39ff4d]">
                      {getInitials(displayName)}
                    </span>
                  )}
                </button>
              </Magnetic>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Account menu"
                    initial={{ opacity: 0, scale: 0.88, y: -6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -4 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 top-12 z-50 w-60 overflow-hidden rounded-2xl border border-[#39ff4d]/45 bg-[#040a05]/96 p-2 shadow-[0_20px_48px_rgba(0,0,0,0.92),0_0_24px_rgba(57,255,77,0.18)] backdrop-blur-xl"
                  >
                    <div className="mb-1.5 border-b border-[#39ff4d]/20 px-3 py-2.5">
                      <p className="truncate font-mono text-sm font-bold text-[#ebfff0]">
                        {displayName}
                      </p>
                      <p className="truncate font-mono text-[11px] text-[#78b383]">
                        @{username}
                      </p>
                      {user.email && (
                        <p className="mt-0.5 truncate text-[11px] text-[#9bffab]/75">
                          {user.email}
                        </p>
                      )}
                    </div>

                    <Link
                      href="/profile"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 font-mono text-xs font-medium text-[#ebfff0] transition-colors hover:bg-[#39ff4d]/15 hover:text-[#39ff4d]"
                    >
                      <User className="h-3.5 w-3.5 text-[#39ff4d]" />
                      My Profile
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="mt-0.5 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left font-mono text-xs font-medium text-red-300 transition-colors hover:bg-red-500/15 hover:text-red-200"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Magnetic strength={0.2}>
              <Link
                href="/auth"
                className="inline-flex items-center justify-center rounded-full border border-[#39ff4d]/80 bg-black px-5 py-1.5 font-mono text-sm font-bold text-white transition-all hover:bg-[#39ff4d]/10 hover:shadow-[0_0_18px_rgba(57,255,77,0.3)]"
              >
                Sign In
              </Link>
            </Magnetic>
          )}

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
            {user && (
              <div className="mb-2 flex items-center gap-3 rounded-xl border border-[#39ff4d]/25 bg-[#061409] p-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#39ff4d]/60 bg-black">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="h-full w-full object-cover" />
                  ) : useYodaAvatar ? (
                    <YodaIcon className="h-9 w-9" />
                  ) : (
                    <span className="font-mono text-xs font-extrabold text-[#39ff4d]">
                      {getInitials(displayName)}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-mono text-sm font-bold text-[#ebfff0]">{displayName}</p>
                  <p className="truncate font-mono text-[11px] text-[#78b383]">{user.email}</p>
                </div>
              </div>
            )}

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
              My Profile
            </Link>

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#39ff4d]/20 pt-3">
              {user ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-full border border-red-500/55 bg-black px-4 py-2 text-center font-mono text-sm font-bold text-red-300"
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-[#39ff4d]/75 bg-black px-4 py-2 text-center font-mono text-sm font-bold text-white"
                >
                  Sign In
                </Link>
              )}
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
