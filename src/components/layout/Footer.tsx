'use client';

import React from 'react';
import Link from 'next/link';
import { YodaLogo } from '@/components/brand/YodaBrand';
import { GAMES } from '@/data/games';
import { useYodaStore } from '@/store/useYodaStore';

export function Footer() {
  const setCookieModalOpen = useYodaStore((s) => s.setCookieModalOpen);

  return (
    <footer className="border-t border-[#26342A] bg-[#080B09] text-[#9BA79D]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block" aria-label="YODA Home">
              <YodaLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#9BA79D]">
              YODA is an original browser gaming platform built for players who love sharp puzzles,
              classic arcade precision, and fair competition.
            </p>
            <p className="text-xs text-[#9BA79D]/80">
              Contact: [Contact email placeholder — to be supplied by owner]
            </p>
          </div>

          {/* Games links */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#F2F5F2]">
              Games
            </h3>
            <ul className="space-y-2 text-sm">
              {GAMES.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={`/games/${game.slug}`}
                    className="transition-colors hover:text-[#75E36A]"
                  >
                    {game.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform links */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#F2F5F2]">
              Platform
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/games" className="transition-colors hover:text-[#75E36A]">
                  All Games
                </Link>
              </li>
              <li>
                <Link href="/leaderboards" className="transition-colors hover:text-[#75E36A]">
                  Leaderboards
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-[#75E36A]">
                  Strategy Blog
                </Link>
              </li>
              <li>
                <Link href="/profile" className="transition-colors hover:text-[#75E36A]">
                  Player Profile
                </Link>
              </li>
              <li>
                <Link href="/auth" className="transition-colors hover:text-[#75E36A]">
                  Account Sign In
                </Link>
              </li>
              <li>
                <Link href="/feedback" className="transition-colors hover:text-[#75E36A]">
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#F2F5F2]">
              Legal &amp; Privacy
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#75E36A]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-[#75E36A]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="transition-colors hover:text-[#75E36A]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="text-left transition-colors hover:text-[#75E36A]"
                >
                  Cookie Settings
                </button>
              </li>
              <li>
                <Link href="/feedback" className="transition-colors hover:text-[#75E36A]">
                  Send Feedback
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#26342A] pt-6 text-xs sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} YODA Gaming Platform. All rights reserved.</p>
          <p className="font-medium text-[#F2F5F2]">
            Developed by <span className="text-[#75E36A]">Mausam Siriah</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
