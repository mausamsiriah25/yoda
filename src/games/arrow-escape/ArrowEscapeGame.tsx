'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Lightbulb, RotateCcw, Undo2, Star, Volume2, VolumeX } from 'lucide-react';
import { ARROW_LEVELS } from './levels';
import { findValidHint, isPathClear, type ArrowTile } from './engine';
import { useYodaStore } from '@/store/useYodaStore';
import { playErrorBump, playSuccessChime, playTone } from '@/lib/sound';

const STORAGE_KEY = 'yoda-arrow-escape-progress-v1';

export function ArrowEscapeGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = ARROW_LEVELS[levelIdx];

  const [arrows, setArrows] = useState<ArrowTile[]>(() => level.arrows);
  const [history, setHistory] = useState<ArrowTile[][]>([]);
  const [moves, setMoves] = useState(0);
  const [blockedId, setBlockedId] = useState<string | null>(null);
  const [hintId, setHintId] = useState<string | null>(null);
  const [starsByLevel, setStarsByLevel] = useState<Record<number, number>>({});
  const [unlockedUpTo, setUnlockedUpTo] = useState(1);

  const muted = useYodaStore((s) => s.muted);
  const toggleMuted = useYodaStore((s) => s.toggleMuted);
  const recordGamePlay = useYodaStore((s) => s.recordGamePlay);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.starsByLevel) setStarsByLevel(parsed.starsByLevel);
        if (parsed.unlockedUpTo) setUnlockedUpTo(parsed.unlockedUpTo);
      }
    } catch {
      // ignore
    }
  }, []);

  const loadLevel = (idx: number) => {
    const target = ARROW_LEVELS[idx];
    setLevelIdx(idx);
    setArrows(target.arrows);
    setHistory([]);
    setMoves(0);
    setBlockedId(null);
    setHintId(null);
  };

  const handleSelectArrow = (arrow: ArrowTile) => {
    setHintId(null);
    if (!isPathClear(arrow, arrows, level.rows, level.cols)) {
      setBlockedId(arrow.id);
      playErrorBump();
      setTimeout(() => setBlockedId(null), 350);
      return;
    }

    playTone(460, 0.08, 'triangle', 0.06);
    setHistory((h) => [...h, arrows]);
    const nextArrows = arrows.filter((a) => a.id !== arrow.id);
    const nextMoves = moves + 1;
    setArrows(nextArrows);
    setMoves(nextMoves);

    if (nextArrows.length === 0) {
      playSuccessChime();
      const earnedStars = nextMoves <= level.targetMoves ? 3 : nextMoves <= level.targetMoves + 3 ? 2 : 1;
      const nextStars = {
        ...starsByLevel,
        [level.id]: Math.max(starsByLevel[level.id] || 0, earnedStars),
      };
      const nextUnlocked = Math.max(unlockedUpTo, Math.min(ARROW_LEVELS.length, level.id + 1));
      setStarsByLevel(nextStars);
      setUnlockedUpTo(nextUnlocked);
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ starsByLevel: nextStars, unlockedUpTo: nextUnlocked })
        );
      } catch {
        // ignore
      }
      recordGamePlay('arrow-escape', level.id * 100 + earnedStars * 20, `Level ${level.id} (${earnedStars}★)`, `Level ${level.id}`);
    }
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    setArrows(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    setHintId(null);
  };

  const handleHint = () => {
    const valid = findValidHint(arrows, level.rows, level.cols);
    if (valid) {
      setHintId(valid.id);
      playTone(580, 0.06, 'sine', 0.04);
    }
  };

  const isComplete = arrows.length === 0;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 select-none">
      {/* Level Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#26342A] bg-[#141C17] p-3">
        <div>
          <p className="text-[11px] font-medium text-[#75E36A]">{level.worldName}</p>
          <h3 className="font-display text-base font-bold text-[#F2F5F2]">
            Level {level.id}: {level.name}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ARROW_LEVELS.map((lvl, idx) => {
            const locked = lvl.id > unlockedUpTo;
            const active = idx === levelIdx;
            return (
              <button
                key={lvl.id}
                type="button"
                disabled={locked}
                onClick={() => loadLevel(idx)}
                className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#75E36A] text-[#080B09]'
                    : locked
                    ? 'cursor-not-allowed border border-[#26342A]/50 bg-[#080B09] text-[#9BA79D]/30'
                    : 'border border-[#26342A] bg-[#101612] text-[#F2F5F2] hover:border-[#75E36A]/50'
                }`}
                title={locked ? 'Locked' : `Level ${lvl.id}: ${lvl.name}`}
              >
                {lvl.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 text-[#9BA79D]">
          <span>
            Remaining: <strong className="font-mono text-[#75E36A]">{arrows.length}</strong>
          </span>
          <span>
            Moves: <strong className="font-mono text-[#F2F5F2]">{moves}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            disabled={isComplete}
            className="inline-flex items-center gap-1 rounded-lg border border-[#26342A] bg-[#141C17] px-3 py-1.5 text-[#F2F5F2] hover:border-[#75E36A]/50 disabled:opacity-40"
          >
            <Lightbulb className="h-3.5 w-3.5 text-[#75E36A]" />
            Hint
          </button>
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0 || isComplete}
            className="inline-flex items-center gap-1 rounded-lg border border-[#26342A] bg-[#141C17] px-3 py-1.5 text-[#F2F5F2] disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>
          <button
            type="button"
            onClick={() => loadLevel(levelIdx)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#26342A] bg-[#141C17] px-3 py-1.5 text-[#F2F5F2]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="rounded-lg border border-[#26342A] bg-[#141C17] p-1.5 text-[#9BA79D]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Puzzle Board */}
      <div className="relative rounded-2xl border border-[#26342A] bg-[#0B100D] p-4 sm:p-6">
        <div
          className="mx-auto grid max-w-md gap-2"
          style={{ gridTemplateColumns: `repeat(${level.cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: level.rows * level.cols }).map((_, idx) => {
            const r = Math.floor(idx / level.cols);
            const c = idx % level.cols;
            const arrow = arrows.find((a) => a.row === r && a.col === c);

            if (!arrow) {
              return (
                <div
                  key={idx}
                  className="aspect-square rounded-xl border border-[#26342A]/35 bg-[#101612]/40"
                />
              );
            }

            const isBlocked = blockedId === arrow.id;
            const isHint = hintId === arrow.id;
            const DirIcon =
              arrow.dir === 'up'
                ? ArrowUp
                : arrow.dir === 'down'
                ? ArrowDown
                : arrow.dir === 'left'
                ? ArrowLeft
                : ArrowRight;

            return (
              <button
                key={arrow.id}
                type="button"
                onClick={() => handleSelectArrow(arrow)}
                aria-label={`Arrow pointing ${arrow.dir} at row ${r + 1} column ${c + 1}`}
                className={`flex aspect-square items-center justify-center rounded-xl border transition-all ${
                  isBlocked
                    ? 'border-red-500 bg-red-500/20 text-red-300 scale-95'
                    : isHint
                    ? 'border-[#75E36A] bg-[#75E36A]/25 text-[#75E36A] ring-2 ring-[#75E36A]'
                    : 'border-[#26342A] bg-[#141C17] text-[#75E36A] hover:border-[#75E36A] hover:bg-[#1C2A20]'
                }`}
              >
                <DirIcon className="h-6 w-6 stroke-[2.5]" />
              </button>
            );
          })}
        </div>

        {/* Completion Overlay */}
        {isComplete && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#080B09]/90 p-6 text-center backdrop-blur-sm">
            <div className="flex gap-1 text-[#75E36A]">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`h-7 w-7 ${
                    (starsByLevel[level.id] || 1) >= s ? 'fill-current' : 'opacity-25'
                  }`}
                />
              ))}
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F2F5F2]">
              Level {level.id} Cleared!
            </h3>
            <p className="mt-1 text-xs text-[#9BA79D]">Completed in {moves} moves.</p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => loadLevel(levelIdx)}
                className="rounded-xl border border-[#26342A] bg-[#141C17] px-4 py-2 text-xs font-medium text-[#F2F5F2]"
              >
                Replay
              </button>
              {levelIdx + 1 < ARROW_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => loadLevel(levelIdx + 1)}
                  className="rounded-xl bg-[#75E36A] px-5 py-2 text-xs font-semibold text-[#080B09]"
                >
                  Next Level &rarr;
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
