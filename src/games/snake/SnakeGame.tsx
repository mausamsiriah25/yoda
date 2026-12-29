'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useYodaStore } from '@/store/useYodaStore';
import { playErrorBump, playTone } from '@/lib/sound';

type SnakeDifficulty = 'beginner' | 'normal' | 'expert';
type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

interface Point {
  x: number;
  y: number;
}

const SNAKE_CONFIGS: Record<
  SnakeDifficulty,
  { label: string; gridSize: number; startTickMs: number; minTickMs: number }
> = {
  beginner: { label: 'Beginner', gridSize: 22, startTickMs: 165, minTickMs: 95 },
  normal: { label: 'Normal', gridSize: 20, startTickMs: 125, minTickMs: 70 },
  expert: { label: 'Expert', gridSize: 18, startTickMs: 92, minTickMs: 52 },
};

const STORAGE_KEY = 'yoda-snake-best-v1';

function spawnFood(snake: Point[], gridSize: number): Point {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  const free: Point[] = [];
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

function isOpposite(a: Dir, b: Dir): boolean {
  return (
    (a === 'UP' && b === 'DOWN') ||
    (a === 'DOWN' && b === 'UP') ||
    (a === 'LEFT' && b === 'RIGHT') ||
    (a === 'RIGHT' && b === 'LEFT')
  );
}

export function SnakeGame() {
  const [difficulty, setDifficulty] = useState<SnakeDifficulty>('normal');
  const cfg = SNAKE_CONFIGS[difficulty];

  const [phase, setPhase] = useState<'ready' | 'playing' | 'paused' | 'gameover'>('ready');
  const [score, setScore] = useState(0);
  const [bestByDiff, setBestByDiff] = useState<Partial<Record<SnakeDifficulty, number>>>({});
  const [longest, setLongest] = useState(3);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snakeRef = useRef<Point[]>([
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ]);
  const dirRef = useRef<Dir>('RIGHT');
  const dirQueueRef = useRef<Dir[]>([]);
  const foodRef = useRef<Point>({ x: 15, y: 10 });
  const scoreRef = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const muted = useYodaStore((s) => s.muted);
  const toggleMuted = useYodaStore((s) => s.toggleMuted);
  const recordGamePlay = useYodaStore((s) => s.recordGamePlay);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setBestByDiff(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const cell = size / cfg.gridSize;

    ctx.fillStyle = '#0B100D';
    ctx.fillRect(0, 0, size, size);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(38, 52, 42, 0.35)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= cfg.gridSize; i++) {
      const p = i * cell;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    // Food
    const food = foodRef.current;
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell * 0.36, 0, Math.PI * 2);
    ctx.fill();

    // Snake
    snakeRef.current.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? '#75E36A' : '#39B54A';
      const pad = idx === 0 ? 1.5 : 2.5;
      ctx.fillRect(seg.x * cell + pad, seg.y * cell + pad, cell - pad * 2, cell - pad * 2);

      // Head direction eyes
      if (idx === 0) {
        ctx.fillStyle = '#080B09';
        const cx = seg.x * cell + cell / 2;
        const cy = seg.y * cell + cell / 2;
        const d = dirRef.current;
        const off = cell * 0.18;
        if (d === 'RIGHT' || d === 'LEFT') {
          const ex = d === 'RIGHT' ? cx + off : cx - off;
          ctx.fillRect(ex - 1.5, cy - off - 1.5, 3, 3);
          ctx.fillRect(ex - 1.5, cy + off - 1.5, 3, 3);
        } else {
          const ey = d === 'DOWN' ? cy + off : cy - off;
          ctx.fillRect(cx - off - 1.5, ey - 1.5, 3, 3);
          ctx.fillRect(cx + off - 1.5, ey - 1.5, 3, 3);
        }
      }
    });
  }, [cfg.gridSize]);

  const startNewRun = useCallback(
    (diff: SnakeDifficulty = difficulty) => {
      const nextCfg = SNAKE_CONFIGS[diff];
      setDifficulty(diff);
      const mid = Math.floor(nextCfg.gridSize / 2);
      const initial = [
        { x: mid, y: mid },
        { x: mid - 1, y: mid },
        { x: mid - 2, y: mid },
      ];
      snakeRef.current = initial;
      dirRef.current = 'RIGHT';
      dirQueueRef.current = [];
      foodRef.current = spawnFood(initial, nextCfg.gridSize);
      scoreRef.current = 0;
      setScore(0);
      setLongest(3);
      setPhase('playing');
    },
    [difficulty]
  );

  const enqueueDir = useCallback((next: Dir) => {
    const queue = dirQueueRef.current;
    const lastPlanned = queue.length > 0 ? queue[queue.length - 1] : dirRef.current;
    if (next !== lastPlanned && !isOpposite(next, lastPlanned) && queue.length < 2) {
      queue.push(next);
    }
  }, []);

  // Fixed-tick game loop
  useEffect(() => {
    drawBoard();
    if (phase !== 'playing') return;

    const tickMs = Math.max(
      cfg.minTickMs,
      cfg.startTickMs - Math.floor(scoreRef.current / 30) * 4
    );

    const timer = setInterval(() => {
      if (dirQueueRef.current.length > 0) {
        dirRef.current = dirQueueRef.current.shift()!;
      }

      const head = snakeRef.current[0];
      const nextHead: Point = { ...head };
      if (dirRef.current === 'UP') nextHead.y -= 1;
      else if (dirRef.current === 'DOWN') nextHead.y += 1;
      else if (dirRef.current === 'LEFT') nextHead.x -= 1;
      else nextHead.x += 1;

      // Wall collision
      if (
        nextHead.x < 0 ||
        nextHead.x >= cfg.gridSize ||
        nextHead.y < 0 ||
        nextHead.y >= cfg.gridSize
      ) {
        playErrorBump();
        setPhase('gameover');
        recordGamePlay('snake', scoreRef.current, `${scoreRef.current} pts (${cfg.label})`, cfg.label);
        return;
      }

      // Self collision
      const ateFood = nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
      const bodyToCheck = ateFood ? snakeRef.current : snakeRef.current.slice(0, -1);
      if (bodyToCheck.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
        playErrorBump();
        setPhase('gameover');
        recordGamePlay('snake', scoreRef.current, `${scoreRef.current} pts (${cfg.label})`, cfg.label);
        return;
      }

      const nextSnake = [nextHead, ...snakeRef.current];
      if (!ateFood) {
        nextSnake.pop();
      } else {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        setLongest(nextSnake.length);
        playTone(620, 0.06, 'triangle', 0.05);
        foodRef.current = spawnFood(nextSnake, cfg.gridSize);

        setBestByDiff((prev) => {
          const best = Math.max(prev[difficulty] || 0, scoreRef.current);
          const updated = { ...prev, [difficulty]: best };
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch {
            // ignore
          }
          return updated;
        });
      }

      snakeRef.current = nextSnake;
      drawBoard();
    }, tickMs);

    return () => clearInterval(timer);
  }, [phase, cfg, difficulty, score, drawBoard, recordGamePlay]);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === ' ' && (phase === 'playing' || phase === 'paused')) {
        e.preventDefault();
        setPhase((p) => (p === 'playing' ? 'paused' : 'playing'));
        return;
      }
      if (e.key === 'Enter' && (phase === 'ready' || phase === 'gameover')) {
        e.preventDefault();
        startNewRun(difficulty);
        return;
      }

      const map: Record<string, Dir> = {
        ArrowUp: 'UP',
        w: 'UP',
        W: 'UP',
        ArrowDown: 'DOWN',
        s: 'DOWN',
        S: 'DOWN',
        ArrowLeft: 'LEFT',
        a: 'LEFT',
        A: 'LEFT',
        ArrowRight: 'RIGHT',
        d: 'RIGHT',
        D: 'RIGHT',
      };
      const d = map[e.key];
      if (d) {
        e.preventDefault();
        enqueueDir(d);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, difficulty, startNewRun, enqueueDir]);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 select-none">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#26342A] bg-[#141C17] p-3.5">
        <div className="flex items-center gap-4 text-xs">
          <div>
            <p className="text-[10px] uppercase text-[#9BA79D]">Score</p>
            <p className="font-mono text-lg font-bold text-[#75E36A]">{score}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-[#9BA79D]">Best ({cfg.label})</p>
            <p className="font-mono text-lg font-bold text-[#F2F5F2]">{bestByDiff[difficulty] || 0}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-[#9BA79D]">Length</p>
            <p className="font-mono text-lg font-bold text-[#F2F5F2]">{longest}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(phase === 'playing' || phase === 'paused') && (
            <button
              type="button"
              onClick={() => setPhase((p) => (p === 'playing' ? 'paused' : 'playing'))}
              className="inline-flex items-center gap-1 rounded-xl border border-[#26342A] bg-[#101612] px-3 py-2 text-xs text-[#F2F5F2]"
            >
              {phase === 'paused' ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {phase === 'paused' ? 'Resume' : 'Pause'}
            </button>
          )}
          <button
            type="button"
            onClick={() => startNewRun(difficulty)}
            className="inline-flex items-center gap-1 rounded-xl bg-[#75E36A] px-3 py-2 text-xs font-semibold text-[#080B09]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {phase === 'ready' ? 'Start' : 'Restart'}
          </button>
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="rounded-xl border border-[#26342A] bg-[#101612] p-2 text-[#9BA79D]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#9BA79D]">Difficulty:</span>
        <div className="flex gap-1.5">
          {(Object.keys(SNAKE_CONFIGS) as SnakeDifficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              disabled={phase === 'playing'}
              onClick={() => startNewRun(d)}
              className={`rounded-lg px-3 py-1 font-medium disabled:opacity-50 ${
                difficulty === d
                  ? 'bg-[#75E36A] text-[#080B09]'
                  : 'border border-[#26342A] bg-[#141C17] text-[#9BA79D]'
              }`}
            >
              {SNAKE_CONFIGS[d].label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div
        className="relative touch-none overflow-hidden rounded-2xl border border-[#26342A] bg-[#0B100D]"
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
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
          if (Math.abs(dx) > Math.abs(dy)) enqueueDir(dx > 0 ? 'RIGHT' : 'LEFT');
          else enqueueDir(dy > 0 ? 'DOWN' : 'UP');
        }}
      >
        <canvas ref={canvasRef} width={440} height={440} className="block h-auto w-full" />

        {phase !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080B09]/85 p-6 text-center backdrop-blur-sm">
            <h3 className="font-display text-2xl font-bold text-[#F2F5F2]">
              {phase === 'ready'
                ? 'Classic Snake'
                : phase === 'paused'
                ? 'Game Paused'
                : 'Game Over'}
            </h3>
            {phase === 'gameover' && (
              <p className="mt-1 font-mono text-sm text-[#75E36A]">
                Score: {score} &bull; Length: {longest}
              </p>
            )}
            <button
              type="button"
              onClick={() => (phase === 'paused' ? setPhase('playing') : startNewRun(difficulty))}
              className="mt-5 rounded-xl bg-[#75E36A] px-6 py-2.5 text-sm font-semibold text-[#080B09]"
            >
              {phase === 'paused' ? 'Resume' : phase === 'gameover' ? 'Play Again' : 'Start Game'}
            </button>
          </div>
        )}
      </div>

      {/* Mobile D-Pad */}
      <div className="mx-auto grid w-44 grid-cols-3 gap-2 sm:hidden">
        <div />
        <button
          type="button"
          onClick={() => enqueueDir('UP')}
          aria-label="Move Up"
          className="flex h-11 items-center justify-center rounded-xl border border-[#26342A] bg-[#141C17] text-[#F2F5F2]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => enqueueDir('LEFT')}
          aria-label="Move Left"
          className="flex h-11 items-center justify-center rounded-xl border border-[#26342A] bg-[#141C17] text-[#F2F5F2]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => enqueueDir('DOWN')}
          aria-label="Move Down"
          className="flex h-11 items-center justify-center rounded-xl border border-[#26342A] bg-[#141C17] text-[#F2F5F2]"
        >
          <ArrowDown className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => enqueueDir('RIGHT')}
          aria-label="Move Right"
          className="flex h-11 items-center justify-center rounded-xl border border-[#26342A] bg-[#141C17] text-[#F2F5F2]"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
