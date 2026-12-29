'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Trophy, Gamepad2, BookOpen, MessageSquare, User } from 'lucide-react';
import { YodaLogo } from '@/components/brand/YodaBrand';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/games', label: 'Games', icon: Gamepad2 },
  { href: '/leaderboards', label: 'Leaderboards', icon: Trophy },
  { href: '/blog', label: 'Blog', icon: BookOpen },
  { href: '/feedback', label: 'Feedback', icon: MessageSquare },
  { href: '/profile', label: 'Profile', icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26342A] bg-[#080B09]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none"
          aria-label="YODA Home"
          onClick={() => setMobileOpen(false)}
        >
          <YodaLogo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-[#141C17] text-[#75E36A]'
                    : 'text-[#9BA79D] hover:bg-[#101612] hover:text-[#F2F5F2]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/auth"
            className="rounded-lg border border-[#26342A] bg-[#101612] px-4 py-2 text-sm font-medium text-[#F2F5F2] transition-colors hover:border-[#75E36A]/60 hover:text-[#75E36A]"
          >
            Sign In
          </Link>
          <Link
            href="/games"
            className="rounded-lg bg-[#75E36A] px-4 py-2 text-sm font-semibold text-[#080B09] transition-colors hover:bg-[#5fd454]"
          >
            Play Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26342A] bg-[#101612] text-[#F2F5F2] md:hidden"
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
          className="border-t border-[#26342A] bg-[#080B09] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-[#141C17] text-[#75E36A]'
                      : 'text-[#9BA79D] hover:bg-[#101612] hover:text-[#F2F5F2]'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#26342A] pt-3">
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-[#26342A] bg-[#101612] px-3 py-2.5 text-center text-sm font-medium text-[#F2F5F2]"
              >
                Sign In
              </Link>
              <Link
                href="/games"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#75E36A] px-3 py-2.5 text-center text-sm font-semibold text-[#080B09]"
              >
                Play Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
