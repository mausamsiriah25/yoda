'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Undo2, Volume2, VolumeX, Trophy } from 'lucide-react';
import {
  type BoardSize,
  type Direction,
  type Game2048Snapshot,
  hasValidMoves,
  initBoard,
  moveBoard,
  spawnRandomTile,
} from './engine';
import { useYodaStore } from '@/store/useYodaStore';
import { playSuccessChime, playTone } from '@/lib/sound';

const STORAGE_KEY = 'yoda-2048-state-v1';

const TILE_STYLES: Record<number, string> = {
  0: 'bg-[#101612] text-transparent border-[#26342A]/60',
  2: 'bg-[#18231B] text-[#F2F5F2] border-[#26342A]',
  4: 'bg-[#1E2E22] text-[#F2F5F2] border-[#314736]',
  8: 'bg-[#26422C] text-[#F2F5F2] border-[#39B54A]/40',
  16: 'bg-[#2E5736] text-[#F2F5F2] border-[#39B54A]/60',
  32: 'bg-[#367040] text-[#F2F5F2] border-[#75E36A]/60',
  64: 'bg-[#39B54A] text-[#080B09] border-[#75E36A]',
  128: 'bg-[#54CE5B] text-[#080B09] border-[#75E36A]',
  256: 'bg-[#75E36A] text-[#080B09] border-[#A7F3A0]',
  512: 'bg-[#8EF084] text-[#080B09] border-[#D0FAD0]',
  1024: 'bg-[#F59E0B] text-[#080B09] border-[#FCD34D]',
  2048: 'bg-[#FBBF24] text-[#080B09] border-[#FEF08A]',
};

export function Game2048() {
  const [size, setSize] = useState<BoardSize>(4);
  const [board, setBoard] = useState<number[][]>(() => initBoard(4));
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [history, setHistory] = useState<Game2048Snapshot[]>([]);
  const [won2048, setWon2048] = useState(false);
  const [continuedAfterWin, setContinuedAfterWin] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const muted = useYodaStore((s) => s.muted);
  const toggleMuted = useYodaStore((s) => s.toggleMuted);
  const recordGamePlay = useYodaStore((s) => s.recordGamePlay);
  const unlockAchievement = useYodaStore((s) => s.unlockAchievement);

  // Restore saved state
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.board && Array.isArray(parsed.board)) {
          setSize(parsed.size || 4);
          setBoard(parsed.board);
          setScore(parsed.score || 0);
          setBestScore(parsed.bestScore || 0);
          setWon2048(Boolean(parsed.won2048));
          setContinuedAfterWin(Boolean(parsed.continuedAfterWin));
          setGameOver(!hasValidMoves(parsed.board));
        }
      }
    } catch {
      // ignore corrupt local state
    }
  }, []);

  // Persist active board
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ size, board, score, bestScore, won2048, continuedAfterWin })
      );
    } catch {
      // ignore
    }
  }, [size, board, score, bestScore, won2048, continuedAfterWin]);

  const startNewGame = useCallback((nextSize: BoardSize = size) => {
    setSize(nextSize);
    setBoard(initBoard(nextSize));
    setScore(0);
    setHistory([]);
    setWon2048(false);
    setContinuedAfterWin(false);
    setGameOver(false);
    setConfirmReset(false);
  }, [size]);

  const handleMove = useCallback(
    (dir: Direction) => {
      if (gameOver || (won2048 && !continuedAfterWin)) return;

      const res = moveBoard(board, dir);
      if (!res.moved) return;

      const maxBefore = Math.max(...board.flat());
      setHistory((prev) => [...prev.slice(-19), { board, score, maxTile: maxBefore }]);

      const withSpawn = spawnRandomTile(res.board);
      const nextScore = score + res.scoreGained;
      const nextBest = Math.max(bestScore, nextScore);

      setBoard(withSpawn);
      setScore(nextScore);
      setBestScore(nextBest);

      if (res.mergedValues.length > 0) {
        playTone(320 + Math.min(res.mergedValues[0], 512) * 0.5, 0.07, 'triangle', 0.05);
      } else {
        playTone(210, 0.04, 'sine', 0.03);
      }

      // Achievements
      if (res.maxTile >= 128) unlockAchievement('2048: Reached 128');
      if (res.maxTile >= 512) unlockAchievement('2048: Reached 512');
      if (res.maxTile >= 1024) unlockAchievement('2048: Reached 1024');
      if (res.maxTile >= 2048 && !won2048) {
        setWon2048(true);
        unlockAchievement('2048: Mastered 2048');
        playSuccessChime();
        recordGamePlay('2048', nextScore, `${nextScore} pts (${size}×${size})`, `${size}×${size}`);
      }

      if (!hasValidMoves(withSpawn)) {
        setGameOver(true);
        recordGamePlay('2048', nextScore, `${nextScore} pts (${size}×${size})`, `${size}×${size}`);
      }
    },
    [board, score, bestScore, gameOver, won2048, continuedAfterWin, size, unlockAchievement, recordGamePlay]
  );

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setBoard(prev.board);
    setScore(prev.score);
    setHistory((h) => h.slice(0, -1));
    setGameOver(false);
  }, [history]);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const map: Record<string, Direction> = {
        ArrowUp: 'up',
        w: 'up',
        W: 'up',
        ArrowDown: 'down',
        s: 'down',
        S: 'down',
        ArrowLeft: 'left',
        a: 'left',
        A: 'left',
        ArrowRight: 'right',
        d: 'right',
        D: 'right',
      };
      const dir = map[e.key];
      if (dir) {
        e.preventDefault();
        handleMove(dir);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleMove]);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 select-none">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#26342A] bg-[#141C17] p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#080B09] px-3.5 py-2 text-center border border-[#26342A]">
            <p className="text-[10px] uppercase tracking-wider text-[#9BA79D]">Score</p>
            <p className="font-mono text-lg font-bold text-[#75E36A]">{score}</p>
          </div>
          <div className="rounded-xl bg-[#080B09] px-3.5 py-2 text-center border border-[#26342A]">
            <p className="text-[10px] uppercase tracking-wider text-[#9BA79D]">Best</p>
            <p className="font-mono text-lg font-bold text-[#F2F5F2]">{bestScore}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#26342A] bg-[#101612] px-3 py-2 text-xs font-medium text-[#F2F5F2] hover:border-[#75E36A]/50 disabled:opacity-40"
            title="Undo last move"
          >
            <Undo2 className="h-4 w-4" />
            Undo
          </button>
          <button
            type="button"
            onClick={() => {
              if (score > 0 && !gameOver && !confirmReset) {
                setConfirmReset(true);
              } else {
                startNewGame(size);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#75E36A] px-3 py-2 text-xs font-semibold text-[#080B09] hover:bg-[#5fd454]"
          >
            <RotateCcw className="h-4 w-4" />
            {confirmReset ? 'Confirm?' : 'New'}
          </button>
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="rounded-xl border border-[#26342A] bg-[#101612] p-2 text-[#9BA79D] hover:text-[#F2F5F2]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#9BA79D]">Board Mode:</span>
        <div className="flex gap-1.5">
          {([3, 4, 5] as BoardSize[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => startNewGame(s)}
              className={`rounded-lg px-3 py-1 font-medium ${
                size === s
                  ? 'bg-[#75E36A] text-[#080B09]'
                  : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D]'
              }`}
            >
              {s}×{s}
            </button>
          ))}
        </div>
      </div>

      {/* Board */}
      <div
        className="relative touch-none rounded-2xl border border-[#26342A] bg-[#0B100D] p-3 sm:p-4"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStart.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStart.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStart.current.x;
          const dy = t.clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
          if (Math.abs(dx) > Math.abs(dy)) {
            handleMove(dx > 0 ? 'right' : 'left');
          } else {
            handleMove(dy > 0 ? 'down' : 'up');
          }
        }}
      >
        <div
          className="grid gap-2.5"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        >
          {board.flat().map((val, idx) => {
            const style = TILE_STYLES[val] ?? 'bg-[#FDE047] text-[#080B09] border-white';
            return (
              <div
                key={idx}
                className={`flex aspect-square items-center justify-center rounded-xl border font-mono font-bold transition-transform duration-100 ${style} ${
                  size === 5 ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
                }`}
              >
                {val > 0 ? val : ''}
              </div>
            );
          })}
        </div>

        {/* 2048 Milestone Overlay */}
        {won2048 && !continuedAfterWin && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#080B09]/88 p-6 text-center backdrop-blur-sm">
            <Trophy className="h-10 w-10 text-[#75E36A]" />
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F2F5F2]">
              2048 Reached!
            </h3>
            <p className="mt-1 text-xs text-[#9BA79D]">
              Score: {score}. Keep playing to push your personal best!
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setContinuedAfterWin(true)}
                className="rounded-xl bg-[#75E36A] px-4 py-2 text-xs font-semibold text-[#080B09]"
              >
                Continue Playing
              </button>
              <button
                type="button"
                onClick={() => startNewGame(size)}
                className="rounded-xl border border-[#26342A] bg-[#141C17] px-4 py-2 text-xs font-medium text-[#F2F5F2]"
              >
                New Game
              </button>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#080B09]/90 p-6 text-center backdrop-blur-sm">
            <h3 className="font-display text-2xl font-bold text-[#F2F5F2]">No Moves Left</h3>
            <p className="mt-1 text-sm text-[#75E36A] font-mono">Final Score: {score}</p>
            <div className="mt-5 flex gap-3">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={handleUndo}
                  className="rounded-xl border border-[#26342A] bg-[#141C17] px-4 py-2 text-xs font-medium text-[#F2F5F2]"
                >
                  Undo Last Move
                </button>
              )}
              <button
                type="button"
                onClick={() => startNewGame(size)}
                className="rounded-xl bg-[#75E36A] px-5 py-2 text-xs font-semibold text-[#080B09]"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Accessible On-Screen Direction Controls */}
      <div className="grid grid-cols-4 gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => handleMove('left')}
          className="rounded-xl border border-[#26342A] bg-[#141C17] py-2.5 text-xs font-semibold text-[#F2F5F2]"
        >
          &larr; Left
        </button>
        <button
          type="button"
          onClick={() => handleMove('up')}
          className="rounded-xl border border-[#26342A] bg-[#141C17] py-2.5 text-xs font-semibold text-[#F2F5F2]"
        >
          &uarr; Up
        </button>
        <button
          type="button"
          onClick={() => handleMove('down')}
          className="rounded-xl border border-[#26342A] bg-[#141C17] py-2.5 text-xs font-semibold text-[#F2F5F2]"
        >
          &darr; Down
        </button>
        <button
          type="button"
          onClick={() => handleMove('right')}
          className="rounded-xl border border-[#26342A] bg-[#141C17] py-2.5 text-xs font-semibold text-[#F2F5F2]"
        >
          Right &rarr;
        </button>
      </div>
    </div>
  );
}
