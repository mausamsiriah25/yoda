import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { GamesLibraryClient } from '@/components/games/GamesLibraryClient';

export const metadata: Metadata = buildPageMetadata({
  title: 'Games Library — Play Free Browser Games',
  description:
    'Explore all six handcrafted browser games on YODA: 2048, Arrow Escape, Happy Glass, Last_Fighter, Minesweeper, and Snake.',
  path: '/games',
  keywords: [
    'free online games',
    'browser games',
    'puzzle games',
    'HTML5 games',
    '2048 online',
    'Last_Fighter',
  ],
});

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
          YODA Arcade Collection
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F2F5F2] sm:text-4xl">
          All Six Handcrafted Browser Games
        </h1>
        <p className="text-base leading-relaxed text-[#9BA79D]">
          Every game on YODA runs directly in your browser with keyboard, mouse, and mobile touch
          support—no downloads or plugins required.
        </p>
      </header>

      <GamesLibraryClient />
    </div>
  );
}
