'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GAMES } from '@/data/games';
import { GameCard } from './GameCard';

export function GamesLibraryClient() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(GAMES.map((g) => g.category)));
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMES.filter((game) => {
      const matchesCat = selectedCategory === 'All' || game.category === selectedCategory;
      const matchesQuery =
        !q ||
        game.title.toLowerCase().includes(q) ||
        game.shortDescription.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filter */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#26342A] bg-[#101612] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9BA79D]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search games (e.g., 2048, puzzle, fighter)..."
            aria-label="Search YODA games"
            className="w-full rounded-xl border border-[#26342A] bg-[#080B09] py-2.5 pl-10 pr-4 text-sm text-[#F2F5F2] placeholder:text-[#9BA79D]/60 focus:border-[#75E36A] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by game category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#75E36A] text-[#080B09]'
                    : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D] hover:text-[#F2F5F2]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-10 text-center">
          <p className="text-sm text-[#9BA79D]">No games matched your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 rounded-lg bg-[#75E36A] px-4 py-2 text-xs font-semibold text-[#080B09]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
