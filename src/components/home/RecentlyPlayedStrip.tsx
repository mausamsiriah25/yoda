'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Play, Clock } from 'lucide-react';
import { useYodaStore } from '@/store/useYodaStore';
import { getGameBySlug } from '@/data/games';

export function RecentlyPlayedStrip() {
  const [mounted, setMounted] = useState(false);
  const recentlyPlayed = useYodaStore((s) => s.profile.recentlyPlayed);
  const personalBests = useYodaStore((s) => s.profile.personalBests);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || recentlyPlayed.length === 0) {
    return (
      <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6 text-center">
        <p className="text-sm text-[#9BA79D]">
          No local sessions recorded yet. Launch any game below to start tracking your personal
          bests and recently played titles.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {recentlyPlayed.slice(0, 3).map((slug) => {
        const game = getGameBySlug(slug);
        if (!game) return null;
        const best = personalBests[slug];
        return (
          <Link
            key={slug}
            href={`/games/${slug}`}
            className="flex items-center justify-between rounded-xl border border-[#26342A] bg-[#141C17] p-4 transition-colors hover:border-[#75E36A]/50"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-[#75E36A]">
                <Clock className="h-3.5 w-3.5" />
                <span>Recently Played</span>
              </div>
              <h3 className="mt-1 font-display text-base font-bold text-[#F2F5F2]">{game.title}</h3>
              <p className="text-xs text-[#9BA79D]">
                {best ? `Personal Best: ${best.label}` : game.category}
              </p>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#75E36A] text-[#080B09]">
              <Play className="h-4 w-4 fill-current" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
