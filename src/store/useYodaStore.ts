'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameSlug } from '@/data/games';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  decidedAt: string | null;
}

export interface LocalScoreEntry {
  id: string;
  game: GameSlug;
  mode: string;
  score: number;
  label: string;
  achievedAt: string;
}

export interface PlayerProfileLocal {
  playerId: string;
  username: string;
  displayName: string;
  registeredAt: string;
  totalGamesPlayed: number;
  favorites: GameSlug[];
  recentlyPlayed: GameSlug[];
  achievements: string[];
  personalBests: Partial<Record<GameSlug, { score: number; label: string; updatedAt: string }>>;
}

interface YodaState {
  muted: boolean;
  reducedMotion: boolean;
  cookieModalOpen: boolean;
  cookiePreferences: CookiePreferences;
  profile: PlayerProfileLocal;
  localScores: LocalScoreEntry[];

  setMuted: (muted: boolean) => void;
  toggleMuted: () => void;
  setReducedMotion: (reduced: boolean) => void;
  setCookieModalOpen: (open: boolean) => void;
  saveCookiePreferences: (prefs: Omit<CookiePreferences, 'necessary' | 'decidedAt'>) => void;
  acceptAllCookies: () => void;
  rejectNonEssentialCookies: () => void;

  recordGamePlay: (game: GameSlug, score: number, label: string, mode?: string) => void;
  unlockAchievement: (achievement: string) => void;
  toggleFavorite: (game: GameSlug) => void;
  updateProfileIdentity: (username: string, displayName: string) => void;
}

const DEFAULT_COOKIES: CookiePreferences = {
  necessary: true,
  analytics: false,
  functional: false,
  marketing: false,
  decidedAt: null,
};

const DEFAULT_PROFILE: PlayerProfileLocal = {
  playerId: 'YODA-GUEST-01',
  username: 'guest_player',
  displayName: 'Guest Player',
  registeredAt: new Date().toISOString().slice(0, 10),
  totalGamesPlayed: 0,
  favorites: [],
  recentlyPlayed: [],
  achievements: [],
  personalBests: {},
};

export const useYodaStore = create<YodaState>()(
  persist(
    (set) => ({
      muted: false,
      reducedMotion: false,
      cookieModalOpen: false,
      cookiePreferences: DEFAULT_COOKIES,
      profile: DEFAULT_PROFILE,
      localScores: [],

      setMuted: (muted) => set({ muted }),
      toggleMuted: () => set((s) => ({ muted: !s.muted })),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setCookieModalOpen: (cookieModalOpen) => set({ cookieModalOpen }),

      saveCookiePreferences: (prefs) =>
        set({
          cookiePreferences: {
            necessary: true,
            analytics: prefs.analytics,
            functional: prefs.functional,
            marketing: prefs.marketing,
            decidedAt: new Date().toISOString(),
          },
          cookieModalOpen: false,
        }),

      acceptAllCookies: () =>
        set({
          cookiePreferences: {
            necessary: true,
            analytics: true,
            functional: true,
            marketing: true,
            decidedAt: new Date().toISOString(),
          },
          cookieModalOpen: false,
        }),

      rejectNonEssentialCookies: () =>
        set({
          cookiePreferences: {
            necessary: true,
            analytics: false,
            functional: false,
            marketing: false,
            decidedAt: new Date().toISOString(),
          },
          cookieModalOpen: false,
        }),

      recordGamePlay: (game, score, label, mode = 'Standard') =>
        set((s) => {
          const now = new Date().toISOString();
          const prevBest = s.profile.personalBests[game];
          const isNewBest = !prevBest || score > prevBest.score;
          const nextRecent = [game, ...s.profile.recentlyPlayed.filter((g) => g !== game)].slice(0, 6);

          const entry: LocalScoreEntry = {
            id: `${game}-${Date.now()}`,
            game,
            mode,
            score,
            label,
            achievedAt: now,
          };

          return {
            profile: {
              ...s.profile,
              totalGamesPlayed: s.profile.totalGamesPlayed + 1,
              recentlyPlayed: nextRecent,
              personalBests: {
                ...s.profile.personalBests,
                [game]: isNewBest ? { score, label, updatedAt: now } : prevBest,
              },
            },
            localScores: [entry, ...s.localScores].slice(0, 50),
          };
        }),

      unlockAchievement: (achievement) =>
        set((s) => {
          if (s.profile.achievements.includes(achievement)) return s;
          return {
            profile: {
              ...s.profile,
              achievements: [...s.profile.achievements, achievement],
            },
          };
        }),

      toggleFavorite: (game) =>
        set((s) => {
          const exists = s.profile.favorites.includes(game);
          return {
            profile: {
              ...s.profile,
              favorites: exists
                ? s.profile.favorites.filter((g) => g !== game)
                : [...s.profile.favorites, game],
            },
          };
        }),

      updateProfileIdentity: (username, displayName) =>
        set((s) => ({
          profile: {
            ...s.profile,
            username: username.trim() || s.profile.username,
            displayName: displayName.trim() || s.profile.displayName,
          },
        })),
    }),
    {
      name: 'yoda-platform-storage',
      partialize: (state) => ({
        muted: state.muted,
        reducedMotion: state.reducedMotion,
        cookiePreferences: state.cookiePreferences,
        profile: state.profile,
        localScores: state.localScores,
      }),
    }
  )
);
