'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, Calendar, Gamepad2, Heart, Trophy, Edit3, Check } from 'lucide-react';
import { YodaIcon } from '@/components/brand/YodaBrand';
import { useYodaStore } from '@/store/useYodaStore';
import { GAMES, getGameBySlug } from '@/data/games';

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const { profile, updateProfileIdentity, toggleFavorite } = useYodaStore();
  const [editing, setEditing] = useState(false);
  const [usernameInput, setUsernameInput] = useState(profile.username);
  const [displayInput, setDisplayInput] = useState(profile.displayName);

  useEffect(() => {
    setMounted(true);
    setUsernameInput(profile.username);
    setDisplayInput(profile.displayName);
  }, [profile.username, profile.displayName]);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-[#9BA79D]">
        Loading player profile...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Card */}
      <section className="flex flex-col justify-between gap-6 rounded-2xl border border-[#26342A] bg-[#141C17] p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#75E36A]/40 bg-[#080B09]">
            <YodaIcon className="h-12 w-12" />
          </div>
          <div>
            {editing ? (
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={displayInput}
                  onChange={(e) => setDisplayInput(e.target.value)}
                  aria-label="Display name"
                  className="rounded-lg border border-[#26342A] bg-[#080B09] px-2.5 py-1 text-sm text-[#F2F5F2]"
                />
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  aria-label="Username"
                  className="rounded-lg border border-[#26342A] bg-[#080B09] px-2.5 py-1 text-xs text-[#9BA79D]"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateProfileIdentity(usernameInput, displayInput);
                    setEditing(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#75E36A] px-3 py-1 text-xs font-semibold text-[#080B09]"
                >
                  <Check className="h-3.5 w-3.5" /> Save
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-2xl font-bold text-[#F2F5F2]">
                    {profile.displayName}
                  </h1>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="rounded-md p-1 text-[#9BA79D] hover:bg-[#101612] hover:text-[#75E36A]"
                    aria-label="Edit display name and username"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-[#9BA79D]">
                  @{profile.username} &bull; ID: <span className="font-mono">{profile.playerId}</span>
                </p>
              </>
            )}
            <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#9BA79D]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#75E36A]" />
                Joined {profile.registeredAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Gamepad2 className="h-3.5 w-3.5 text-[#75E36A]" />
                {profile.totalGamesPlayed} Games Played
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/leaderboards"
          className="inline-flex items-center gap-2 rounded-xl border border-[#26342A] bg-[#101612] px-4 py-2.5 text-xs font-semibold text-[#F2F5F2] hover:border-[#75E36A]/50"
        >
          <Trophy className="h-4 w-4 text-[#75E36A]" />
          View Leaderboards
        </Link>
      </section>

      {/* Personal Bests */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#F2F5F2]">Personal Bests</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => {
            const best = profile.personalBests[game.slug];
            const isFav = profile.favorites.includes(game.slug);
            return (
              <div
                key={game.slug}
                className="flex flex-col justify-between rounded-xl border border-[#26342A] bg-[#141C17] p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <Link
                      href={`/games/${game.slug}`}
                      className="font-display text-base font-bold text-[#F2F5F2] hover:text-[#75E36A]"
                    >
                      {game.title}
                    </Link>
                    <p className="text-xs text-[#9BA79D]">{game.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(game.slug)}
                    aria-label={isFav ? `Unfavorite ${game.title}` : `Favorite ${game.title}`}
                    className={`rounded-lg p-1.5 ${
                      isFav ? 'text-[#75E36A]' : 'text-[#9BA79D]/50 hover:text-[#9BA79D]'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <p className="mt-4 font-mono text-sm font-semibold text-[#75E36A]">
                  {best ? best.label : 'No record yet'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements & Recently Played */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#75E36A]" />
            <h2 className="font-display text-lg font-bold text-[#F2F5F2]">Achievements</h2>
          </div>
          {profile.achievements.length === 0 ? (
            <p className="mt-3 text-xs text-[#9BA79D]">
              Play games to unlock milestones like reaching 128/512/1024/2048 or clearing campaign
              levels.
            </p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.achievements.map((ach) => (
                <li
                  key={ach}
                  className="rounded-full border border-[#75E36A]/40 bg-[#75E36A]/10 px-3 py-1 text-xs font-medium text-[#75E36A]"
                >
                  {ach}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
          <h2 className="font-display text-lg font-bold text-[#F2F5F2]">Recently Played</h2>
          {profile.recentlyPlayed.length === 0 ? (
            <p className="mt-3 text-xs text-[#9BA79D]">No games played yet in this browser.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {profile.recentlyPlayed.map((slug) => {
                const g = getGameBySlug(slug);
                if (!g) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/games/${slug}`}
                      className="flex items-center justify-between rounded-lg border border-[#26342A] bg-[#101612] px-3 py-2 text-xs hover:border-[#75E36A]/50"
                    >
                      <span className="font-medium text-[#F2F5F2]">{g.title}</span>
                      <span className="text-[#75E36A]">Play &rarr;</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
