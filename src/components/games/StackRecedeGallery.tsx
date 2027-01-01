'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, VolumeX, Trophy, Heart, Gamepad2, Sparkles } from 'lucide-react';
import { GAMES } from '@/data/games';
import { YodaMascot } from '@/components/brand/YodaBrand';
import { Magnetic } from '@/components/ui/Magnetic';
import { useYodaStore } from '@/store/useYodaStore';
import { ArcadeGameCard } from './ArcadeGameCard';
import { GameThumbnail } from './GameThumbnail';

function SkeletonGameCard() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center">
      <div className="h-44 w-full rounded-[28px] border border-[#39ff4d]/15 yoda-skeleton-shimmer sm:h-48" />
      <div className="mt-3 h-6 w-32 rounded-lg yoda-skeleton-shimmer" />
    </div>
  );
}

export function StackRecedeGallery() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [activeIndex, setActiveIndex] = useState(3); // Start focused on Last_Fighter like reference

  const muted = useYodaStore((s) => s.muted);
  const toggleMuted = useYodaStore((s) => s.toggleMuted);
  const totalGamesPlayed = useYodaStore((s) => s.profile.totalGamesPlayed);
  const favorites = useYodaStore((s) => s.profile.favorites);
  const personalBests = useYodaStore((s) => s.profile.personalBests);

  const activeGame = GAMES[activeIndex] ?? GAMES[0];
  const activeBest = personalBests[activeGame.slug];

  useEffect(() => {
    const id = requestAnimationFrame(() => setHydrated(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Smart console keyboard navigation (← → ↑ ↓ + Enter)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % GAMES.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + GAMES.length) % GAMES.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (i + 3) % GAMES.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (i - 3 + GAMES.length) % GAMES.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        router.push(`/games/${GAMES[activeIndex].slug}`);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, router]);

  return (
    <div className="space-y-10">
      {/* SMART GAMING STATION SPOTLIGHT & YODA CHARACTER */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl border border-[#39ff4d]/35 bg-[#030904]/90 p-5 shadow-[0_0_50px_rgba(34,197,94,0.14),inset_0_1px_0_rgba(155,255,171,0.12)] sm:p-7"
      >
        {/* Subtle animated scan grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 yoda-station-grid opacity-70"
        />
        {/* Intense ambient emerald aura behind focused spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full blur-3xl yoda-halo-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(57, 255, 77, 0.34) 0%, rgba(25, 195, 52, 0.08) 55%, transparent 75%)',
          }}
        />

        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
          {/* LEFT: Animated YODA Mentor Character */}
          <div className="flex flex-col items-center gap-3 sm:flex-row lg:col-span-5">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#39ff4d]/20 blur-2xl"
              />
              <YodaMascot className="relative h-32 w-32 sm:h-40 sm:w-40 yoda-mascot-float drop-shadow-[0_0_24px_rgba(57,255,77,0.38)]" />
            </div>

            <div className="space-y-2.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff4d]/40 bg-[#39ff4d]/10 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#39ff4d]">
                <Sparkles className="h-3 w-3" />
                <span>YODA Station</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGame.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="font-mono text-2xl font-extrabold tracking-wide yoda-neon-text sm:text-3xl">
                    {activeGame.title}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-[#9bffab]/80">
                    {activeGame.category} &bull; {activeGame.difficultySummary}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
                <Magnetic strength={0.2}>
                  <Link
                    href={`/games/${activeGame.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#39ff4d] px-5 py-2 font-mono text-xs font-extrabold text-black shadow-[0_0_24px_rgba(57,255,77,0.55)] transition-all hover:bg-[#5dff6e]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    LAUNCH GAME
                  </Link>
                </Magnetic>
                <button
                  type="button"
                  onClick={toggleMuted}
                  aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#39ff4d]/40 bg-black/70 text-[#39ff4d] transition-colors hover:bg-[#39ff4d]/15"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Spotlight Game Card + Station Readout */}
          <div className="grid items-center gap-4 sm:grid-cols-12 lg:col-span-7">
            <Link
              href={`/games/${activeGame.slug}`}
              className="group relative block overflow-hidden rounded-[26px] border border-[#39ff4d]/75 bg-black shadow-[0_0_40px_rgba(57,255,77,0.32)] sm:col-span-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGame.slug}
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                >
                  <GameThumbnail
                    slug={activeGame.slug}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-48"
                  />
                </motion.div>
              </AnimatePresence>
            </Link>

            {/* Compact Live Station Stats (Real local data only) */}
            <div className="grid grid-cols-3 gap-2 sm:col-span-4 sm:grid-cols-1">
              <div className="rounded-xl border border-[#39ff4d]/25 bg-black/75 px-3 py-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#78b383]">
                  <Gamepad2 className="h-3 w-3 text-[#39ff4d]" />
                  <span>Runs</span>
                </div>
                <p className="mt-0.5 font-mono text-base font-bold text-[#ebfff0]">
                  {totalGamesPlayed}
                </p>
              </div>

              <div className="rounded-xl border border-[#39ff4d]/25 bg-black/75 px-3 py-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#78b383]">
                  <Heart className="h-3 w-3 text-[#39ff4d]" />
                  <span>Liked</span>
                </div>
                <p className="mt-0.5 font-mono text-base font-bold text-[#ebfff0]">
                  {favorites.length}
                </p>
              </div>

              <div className="rounded-xl border border-[#39ff4d]/25 bg-black/75 px-3 py-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-[#78b383]">
                  <Trophy className="h-3 w-3 text-[#39ff4d]" />
                  <span>Best</span>
                </div>
                <p className="mt-0.5 truncate font-mono text-xs font-bold text-[#39ff4d]">
                  {activeBest ? activeBest.label : 'Unset'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* GAMING STATION LAUNCHER GRID (All 6 games with intense radial green halos) */}
      {!hydrated ? (
        <div className="grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {GAMES.map((game) => (
            <SkeletonGameCard key={game.slug} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28 }}
          className="grid grid-cols-1 gap-9 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12"
        >
          {GAMES.map((game, idx) => (
            <ArcadeGameCard
              key={game.slug}
              game={game}
              isActive={activeIndex === idx}
              onFocusGame={() => setActiveIndex(idx)}
            />
          ))}
        </motion.div>
      )}

      {/* Subtle Keyboard Station Hint */}
      <p className="hidden text-center font-mono text-[11px] tracking-wider text-[#78b383]/65 lg:block">
        Use <span className="rounded border border-[#39ff4d]/30 px-1.5 py-0.5 text-[#39ff4d]">&larr;</span>{' '}
        <span className="rounded border border-[#39ff4d]/30 px-1.5 py-0.5 text-[#39ff4d]">&rarr;</span>{' '}
        <span className="rounded border border-[#39ff4d]/30 px-1.5 py-0.5 text-[#39ff4d]">&uarr;</span>{' '}
        <span className="rounded border border-[#39ff4d]/30 px-1.5 py-0.5 text-[#39ff4d]">&darr;</span>{' '}
        to switch games &bull;{' '}
        <span className="rounded border border-[#39ff4d]/30 px-1.5 py-0.5 text-[#39ff4d]">Enter</span>{' '}
        to launch
      </p>
    </div>
  );
}
