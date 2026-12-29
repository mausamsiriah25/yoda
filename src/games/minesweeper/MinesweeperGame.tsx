'use client';

import React, { useEffect, useState } from 'react';
import { Flag, Pickaxe, RotateCcw, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  DIFFICULTIES,
  type MinesweeperDifficulty,
  type MineCell,
  checkVictory,
  createEmptyGrid,
  placeMinesSafely,
  revealCellBFS,
} from './engine';
import { useYodaStore } from '@/store/useYodaStore';
import { playErrorBump, playSuccessChime, playTone } from '@/lib/sound';

const STORAGE_KEY = 'yoda-minesweeper-best-v1';

const NUM_COLORS: Record<number, string> = {
  1: 'text-sky-400',
  2: 'text-[#75E36A]',
  3: 'text-amber-400',
  4: 'text-purple-400',
  5: 'text-red-400',
  6: 'text-teal-300',
  7: 'text-pink-400',
  8: 'text-[#F2F5F2]',
};

export function MinesweeperGame() {
  const [difficulty, setDifficulty] = useState<MinesweeperDifficulty>('beginner');
  const config = DIFFICULTIES[difficulty];

  const [grid, setGrid] = useState<MineCell[][]>(() => createEmptyGrid(config.rows, config.cols));
  const [minesPlaced, setMinesPlaced] = useState(false);
  const [flagMode, setFlagMode] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [seconds, setSeconds] = useState(0);
  const [bestTimes, setBestTimes] = useState<Partial<Record<MinesweeperDifficulty, number>>>({});

  const muted = useYodaStore((s) => s.muted);
  const toggleMuted = useYodaStore((s) => s.toggleMuted);
  const recordGamePlay = useYodaStore((s) => s.recordGamePlay);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setBestTimes(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!minesPlaced || paused || status !== 'playing') return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [minesPlaced, paused, status]);

  const resetGame = (diff: MinesweeperDifficulty = difficulty) => {
    const cfg = DIFFICULTIES[diff];
    setDifficulty(diff);
    setGrid(createEmptyGrid(cfg.rows, cfg.cols));
    setMinesPlaced(false);
    setPaused(false);
    setStatus('playing');
    setSeconds(0);
  };

  const toggleFlag = (r: number, c: number) => {
    if (status !== 'playing' || paused) return;
    const target = grid[r][c];
    if (target.isRevealed) return;
    const next = grid.map((row) => row.map((cell) => ({ ...cell })));
    next[r][c].isFlagged = !next[r][c].isFlagged;
    setGrid(next);
    playTone(380, 0.05, 'sine', 0.04);
  };

  const handleReveal = (r: number, c: number) => {
    if (status !== 'playing' || paused) return;
    if (flagMode) {
      toggleFlag(r, c);
      return;
    }

    let workingGrid = grid;
    if (!minesPlaced) {
      workingGrid = placeMinesSafely(grid, config.mines, r, c);
      setMinesPlaced(true);
    }

    if (workingGrid[r][c].isFlagged || workingGrid[r][c].isRevealed) return;

    const { grid: revealedGrid, hitMine } = revealCellBFS(workingGrid, r, c);
    setGrid(revealedGrid);

    if (hitMine) {
      setStatus('lost');
      playErrorBump();
      return;
    }

    playTone(500, 0.04, 'triangle', 0.03);

    if (checkVictory(revealedGrid, config.mines)) {
      setStatus('won');
      playSuccessChime();
      const prevBest = bestTimes[difficulty];
      const nextBest = prevBest === undefined ? seconds : Math.min(prevBest, seconds);
      const updated = { ...bestTimes, [difficulty]: nextBest };
      setBestTimes(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      const score = Math.max(100, 2000 - seconds * 10);
      recordGamePlay('minesweeper', score, `${seconds}s (${config.label})`, config.label);
    }
  };

  const flagsPlaced = grid.flat().filter((c) => c.isFlagged).length;
  const remainingMines = config.mines - flagsPlaced;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 select-none">
      {/* Difficulty Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#26342A] bg-[#141C17] p-3">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(DIFFICULTIES) as MinesweeperDifficulty[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => resetGame(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                difficulty === key
                  ? 'bg-[#75E36A] text-[#080B09]'
                  : 'border border-[#26342A] bg-[#101612] text-[#9BA79D]'
              }`}
            >
              {DIFFICULTIES[key].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-[#9BA79D]">
            Mines: <strong className="font-mono text-[#75E36A]">{remainingMines}</strong>
          </span>
          <span className="text-[#9BA79D]">
            Time: <strong className="font-mono text-[#F2F5F2]">{seconds}s</strong>
          </span>
          {bestTimes[difficulty] !== undefined && (
            <span className="text-[#9BA79D]">
              Best: <strong className="font-mono text-[#75E36A]">{bestTimes[difficulty]}s</strong>
            </span>
          )}
        </div>
      </div>

      {/* Mode & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFlagMode(false)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
              !flagMode
                ? 'bg-[#75E36A] text-[#080B09]'
                : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D]'
            }`}
          >
            <Pickaxe className="h-3.5 w-3.5" />
            Reveal Mode
          </button>
          <button
            type="button"
            onClick={() => setFlagMode(true)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
              flagMode
                ? 'bg-red-500 text-white'
                : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D]'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            Flag Mode
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            disabled={status !== 'playing' || !minesPlaced}
            className="inline-flex items-center gap-1 rounded-xl border border-[#26342A] bg-[#141C17] px-3 py-2 text-xs text-[#F2F5F2] disabled:opacity-40"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button
            type="button"
            onClick={() => resetGame(difficulty)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#26342A] bg-[#141C17] px-3 py-2 text-xs text-[#F2F5F2]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="rounded-xl border border-[#26342A] bg-[#141C17] p-2 text-[#9BA79D]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Board */}
      <div className="relative overflow-x-auto rounded-2xl border border-[#26342A] bg-[#0B100D] p-3">
        <div
          className="mx-auto grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${config.cols}, minmax(26px, 1fr))`,
            maxWidth: difficulty === 'beginner' ? '360px' : difficulty === 'intermediate' ? '560px' : '860px',
          }}
        >
          {grid.flat().map((cell) => {
            const showMine = status === 'lost' && cell.isMine;
            const wrongFlag = status === 'lost' && cell.isFlagged && !cell.isMine;
            const correctFlag = status === 'lost' && cell.isFlagged && cell.isMine;

            return (
              <button
                key={`${cell.row}-${cell.col}`}
                type="button"
                onClick={() => handleReveal(cell.row, cell.col)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  toggleFlag(cell.row, cell.col);
                }}
                aria-label={`Row ${cell.row + 1} Column ${cell.col + 1}`}
                className={`flex aspect-square items-center justify-center rounded-md border text-xs font-mono font-bold transition-colors ${
                  cell.isRevealed
                    ? cell.isMine
                      ? 'border-red-500 bg-red-600 text-white'
                      : 'border-[#26342A]/40 bg-[#0E1410]'
                    : wrongFlag
                    ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                    : showMine
                    ? 'border-red-500/50 bg-red-500/20 text-red-400'
                    : 'border-[#26342A] bg-[#18231B] hover:border-[#75E36A]/60'
                }`}
              >
                {paused ? (
                  ''
                ) : cell.isRevealed ? (
                  cell.isMine ? (
                    '✹'
                  ) : cell.adjacentMineCount > 0 ? (
                    <span className={NUM_COLORS[cell.adjacentMineCount]}>{cell.adjacentMineCount}</span>
                  ) : (
                    ''
                  )
                ) : wrongFlag ? (
                  '✕'
                ) : correctFlag || cell.isFlagged ? (
                  <Flag className="h-3.5 w-3.5 text-red-400 fill-current" />
                ) : showMine ? (
                  '✹'
                ) : (
                  ''
                )}
              </button>
            );
          })}
        </div>

        {(status === 'won' || status === 'lost') && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#26342A] bg-[#141C17] px-4 py-3">
            <div>
              <p className="font-display text-base font-bold text-[#F2F5F2]">
                {status === 'won' ? 'Board Cleared! Victory!' : 'Mine Triggered — Game Over'}
              </p>
              <p className="text-xs text-[#9BA79D]">
                Time: {seconds}s &bull; Mode: {config.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => resetGame(difficulty)}
              className="rounded-xl bg-[#75E36A] px-4 py-2 text-xs font-semibold text-[#080B09]"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
