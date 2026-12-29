'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trophy, Info } from 'lucide-react';
import { GAMES, type GameSlug } from '@/data/games';
import { useYodaStore } from '@/store/useYodaStore';

interface SampleRow {
  rank: number;
  player: string;
  game: GameSlug;
  mode: string;
  scoreLabel: string;
  isDemo: true;
}

const SAMPLE_DEMO_ROWS: SampleRow[] = [
  { rank: 1, player: 'Sample_Strategist', game: '2048', mode: 'Classic 4×4', scoreLabel: '24,860 pts', isDemo: true },
  { rank: 2, player: 'Sample_LogicPro', game: 'minesweeper', mode: 'Beginner 9×9', scoreLabel: '18s', isDemo: true },
  { rank: 3, player: 'Sample_Arcade', game: 'snake', mode: 'Normal', scoreLabel: '420 pts', isDemo: true },
  { rank: 4, player: 'Sample_Fighter', game: 'last-fighter', mode: 'Campaign', scoreLabel: 'Rank S · 14,200 pts', isDemo: true },
];

export default function LeaderboardsPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedGame, setSelectedGame] = useState<'all' | GameSlug>('all');
  const localScores = useYodaStore((s) => s.localScores);
  const profile = useYodaStore((s) => s.profile);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredLocal =
    selectedGame === 'all'
      ? localScores
      : localScores.filter((entry) => entry.game === selectedGame);

  const filteredDemo =
    selectedGame === 'all'
      ? SAMPLE_DEMO_ROWS
      : SAMPLE_DEMO_ROWS.filter((row) => row.game === selectedGame);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
          Rankings
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F2F5F2] sm:text-4xl">
          YODA Leaderboards
        </h1>
        <p className="text-sm text-[#9BA79D]">
          Mode-separated leaderboards combining your verified local runs with clearly labeled
          sample/demo benchmarks until global Supabase rankings are connected.
        </p>
      </header>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedGame('all')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-medium ${
            selectedGame === 'all'
              ? 'bg-[#75E36A] text-[#080B09]'
              : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D]'
          }`}
        >
          Global / All Games
        </button>
        {GAMES.map((g) => (
          <button
            key={g.slug}
            type="button"
            onClick={() => setSelectedGame(g.slug)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium ${
              selectedGame === g.slug
                ? 'bg-[#75E36A] text-[#080B09]'
                : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D]'
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      {/* Your Local Runs */}
      <section className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#75E36A]" />
            <h2 className="font-display text-lg font-bold text-[#F2F5F2]">
              Your Recorded Results ({mounted ? profile.displayName : 'Player'})
            </h2>
          </div>
          <Link href="/profile" className="text-xs text-[#75E36A] hover:underline">
            Profile &rarr;
          </Link>
        </div>

        {!mounted || filteredLocal.length === 0 ? (
          <p className="text-xs text-[#9BA79D]">
            No local scores recorded for this filter yet. Play a game to post your first score.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#26342A] text-[#9BA79D]">
                <tr>
                  <th className="py-2 pr-4">#</th>
                  <th className="py-2 pr-4">Player</th>
                  <th className="py-2 pr-4">Game</th>
                  <th className="py-2 pr-4">Mode</th>
                  <th className="py-2">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26342A]/60">
                {filteredLocal.slice(0, 15).map((entry, idx) => (
                  <tr key={entry.id}>
                    <td className="py-2.5 pr-4 font-mono text-[#75E36A]">{idx + 1}</td>
                    <td className="py-2.5 pr-4 font-medium text-[#F2F5F2]">
                      <Link href="/profile" className="hover:text-[#75E36A]">
                        @{profile.username}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-4 capitalize text-[#9BA79D]">{entry.game}</td>
                    <td className="py-2.5 pr-4 text-[#9BA79D]">{entry.mode}</td>
                    <td className="py-2.5 font-mono font-semibold text-[#F2F5F2]">
                      {entry.label}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Clearly Marked Sample/Demo Table */}
      <section className="rounded-2xl border border-[#26342A] bg-[#101612] p-6">
        <div className="mb-4 flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#75E36A]" />
          <div>
            <h2 className="font-display text-base font-bold text-[#F2F5F2]">
              Sample / Demo Leaderboard Preview
            </h2>
            <p className="text-xs text-[#9BA79D]">
              These rows are illustrative sample benchmarks—not real player statistics.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#26342A] text-[#9BA79D]">
              <tr>
                <th className="py-2 pr-4">Rank</th>
                <th className="py-2 pr-4">Player (Demo)</th>
                <th className="py-2 pr-4">Game</th>
                <th className="py-2 pr-4">Mode</th>
                <th className="py-2">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#26342A]/60">
              {filteredDemo.map((row) => (
                <tr key={`${row.game}-${row.rank}`}>
                  <td className="py-2.5 pr-4 font-mono text-[#9BA79D]">{row.rank}</td>
                  <td className="py-2.5 pr-4 text-[#F2F5F2]">
                    {row.player}{' '}
                    <span className="ml-1 rounded bg-[#26342A] px-1.5 py-0.5 text-[10px] text-[#9BA79D]">
                      DEMO
                    </span>
                  </td>
                  <td className="py-2.5 pr-4 capitalize text-[#9BA79D]">{row.game}</td>
                  <td className="py-2.5 pr-4 text-[#9BA79D]">{row.mode}</td>
                  <td className="py-2.5 font-mono text-[#75E36A]">{row.scoreLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
