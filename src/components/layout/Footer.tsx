'use client';

import React from 'react';
import Link from 'next/link';
import { YodaIcon } from '@/components/brand/YodaBrand';
import { GAMES } from '@/data/games';
import { useYodaStore } from '@/store/useYodaStore';

export function Footer() {
  const setCookieModalOpen = useYodaStore((s) => s.setCookieModalOpen);

  return (
    <footer className="border-t border-[#39ff4d]/25 bg-black text-[#78b383]">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Yoda Games Home">
              <YodaIcon className="h-8 w-8" />
              <span className="flex flex-col leading-[0.82]">
                <span className="font-logo text-xl font-normal text-[#9bffab]">Yoda</span>
                <span className="font-logo pl-2 text-base font-normal tracking-[0.04em] text-[#39ff4d]">
                  Games
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#78b383]">
              YODA is an original browser gaming station built for players who love sharp puzzles,
              classic arcade precision, and fair competition.
            </p>
            <p className="text-xs text-[#78b383]/75">
              Contact: [Contact email placeholder — to be supplied by owner]
            </p>
          </div>

          {/* Games links */}
          <div>
            <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#9bffab]">
              Games
            </h3>
            <ul className="space-y-2 text-sm">
              {GAMES.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={`/games/${game.slug}`}
                    className="transition-colors hover:text-[#39ff4d]"
                  >
                    {game.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform links */}
          <div>
            <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#9bffab]">
              Station
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/games" className="transition-colors hover:text-[#39ff4d]">
                  All Games
                </Link>
              </li>
              <li>
                <Link href="/leaderboards" className="transition-colors hover:text-[#39ff4d]">
                  Leaderboards
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-[#39ff4d]">
                  Strategy Blog
                </Link>
              </li>
              <li>
                <Link href="/profile" className="transition-colors hover:text-[#39ff4d]">
                  Player Profile
                </Link>
              </li>
              <li>
                <Link href="/auth" className="transition-colors hover:text-[#39ff4d]">
                  Account Sign In
                </Link>
              </li>
              <li>
                <Link href="/feedback" className="transition-colors hover:text-[#39ff4d]">
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy */}
          <div>
            <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#9bffab]">
              Legal &amp; Privacy
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#39ff4d]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-[#39ff4d]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="transition-colors hover:text-[#39ff4d]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="text-left transition-colors hover:text-[#39ff4d]"
                >
                  Cookie Settings
                </button>
              </li>
              <li>
                <Link href="/feedback" className="transition-colors hover:text-[#39ff4d]">
                  Send Feedback
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#39ff4d]/20 pt-6 text-xs sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} YODA Gaming Platform. All rights reserved.</p>
          <p className="font-mono font-medium text-[#ebfff0]">
            Developed by <span className="text-[#39ff4d]">Mausam Siriah</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
