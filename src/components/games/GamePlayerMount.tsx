'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { GameSlug } from '@/data/games';

const Game2048 = dynamic(() => import('@/games/2048/Game2048').then((m) => m.Game2048), {
  ssr: false,
  loading: () => <GameLoadingSkeleton title="2048" />,
});

const ArrowEscapeGame = dynamic(
  () => import('@/games/arrow-escape/ArrowEscapeGame').then((m) => m.ArrowEscapeGame),
  { ssr: false, loading: () => <GameLoadingSkeleton title="Arrow Escape" /> }
);

const HappyGlassGame = dynamic(
  () => import('@/games/happy-glass/HappyGlassGame').then((m) => m.HappyGlassGame),
  { ssr: false, loading: () => <GameLoadingSkeleton title="Happy Glass" /> }
);

const LastFighterGame = dynamic(
  () => import('@/games/last-fighter/LastFighterGame').then((m) => m.LastFighterGame),
  { ssr: false, loading: () => <GameLoadingSkeleton title="Last_Fighter" /> }
);

const MinesweeperGame = dynamic(
  () => import('@/games/minesweeper/MinesweeperGame').then((m) => m.MinesweeperGame),
  { ssr: false, loading: () => <GameLoadingSkeleton title="Minesweeper" /> }
);

const SnakeGame = dynamic(() => import('@/games/snake/SnakeGame').then((m) => m.SnakeGame), {
  ssr: false,
  loading: () => <GameLoadingSkeleton title="Snake" />,
});

function GameLoadingSkeleton({ title }: { title: string }) {
  return (
    <div className="flex h-80 items-center justify-center rounded-2xl border border-[#26342A] bg-[#0B100D] text-sm text-[#9BA79D]">
      Loading {title}...
    </div>
  );
}

export function GamePlayerMount({ slug }: { slug: GameSlug }) {
  switch (slug) {
    case '2048':
      return <Game2048 />;
    case 'arrow-escape':
      return <ArrowEscapeGame />;
    case 'happy-glass':
      return <HappyGlassGame />;
    case 'last-fighter':
      return <LastFighterGame />;
    case 'minesweeper':
      return <MinesweeperGame />;
    case 'snake':
      return <SnakeGame />;
  }
}
