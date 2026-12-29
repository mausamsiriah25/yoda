import React from 'react';
import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';
import type { GameSpec } from '@/data/games';
import { GameThumbnail } from './GameThumbnail';

export function GameCard({ game }: { game: GameSpec }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#26342A] bg-[#141C17] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#75E36A]/55">
      <Link href={`/games/${game.slug}`} className="relative block overflow-hidden border-b border-[#26342A]">
        <GameThumbnail
          slug={game.slug}
          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-[#26342A] bg-[#080B09]/85 px-2.5 py-0.5 text-[11px] font-medium text-[#75E36A] backdrop-blur-sm">
          {game.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#F2F5F2]">{game.title}</h3>
          <span className="rounded bg-[#101612] px-2 py-0.5 text-[11px] text-[#9BA79D]">
            {game.mode.split(' ')[0]}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9BA79D]">
          {game.shortDescription}
        </p>

        <p className="mt-3 text-xs text-[#9BA79D]/85">{game.difficultySummary}</p>

        <div className="mt-4 flex items-center justify-between border-t border-[#26342A] pt-4">
          <Link
            href={`/games/${game.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#75E36A] px-3.5 py-2 text-xs font-semibold text-[#080B09] transition-colors hover:bg-[#5fd454]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Play Now
          </Link>
          <Link
            href={`/games/${game.slug}#rules`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#9BA79D] transition-colors hover:text-[#75E36A]"
          >
            Rules &amp; Controls
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
