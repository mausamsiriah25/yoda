'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { RotateCcw, Trash2, Star, Volume2, VolumeX, Droplets } from 'lucide-react';
import { HAPPY_GLASS_LEVELS } from './levels';
import { useYodaStore } from '@/store/useYodaStore';
import { playSuccessChime, playTone } from '@/lib/sound';

const WIDTH = 640;
const HEIGHT = 400;
const GLASS_W = 76;
const GLASS_H = 82;
const STORAGE_KEY = 'yoda-happy-glass-v1';

interface StrokePoint {
  x: number;
  y: number;
}

export function HappyGlassGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const level = HAPPY_GLASS_LEVELS[levelIdx];

  const [inkUsed, setInkUsed] = useState(0);
  const [fillPct, setFillPct] = useState(0);
  const [flowing, setFlowing] = useState(false);
  const [won, setWon] = useState(false);
  const [starsByLevel, setStarsByLevel] = useState<Record<number, number>>({});
  const [unlockedUpTo, setUnlockedUpTo] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const drawnBodiesRef = useRef<Matter.Body[]>([]);
  const waterBodiesRef = useRef<Matter.Body[]>([]);
  const movingObsRef = useRef<Array<{ body: Matter.Body; baseX: number; baseY: number; axis: 'x' | 'y'; range: number; speed: number }>>([]);
  const currentStrokeRef = useRef<StrokePoint[]>([]);
  const isDrawingRef = useRef(false);
  const inkUsedRef = useRef(0);
  const flowingRef = useRef(false);
  const wonRef = useRef(false);
  const confirmFramesRef = useRef(0);
  const spawnCountRef = useRef(0);
  const tickRef = useRef(0);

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

  const setupLevel = useCallback((idx: number) => {
    const lvl = HAPPY_GLASS_LEVELS[idx];
    const engine = Matter.Engine.create({ gravity: { x: 0, y: 1.05 } });
    engineRef.current = engine;
    drawnBodiesRef.current = [];
    waterBodiesRef.current = [];
    movingObsRef.current = [];
    currentStrokeRef.current = [];
    isDrawingRef.current = false;
    inkUsedRef.current = 0;
    flowingRef.current = false;
    wonRef.current = false;
    confirmFramesRef.current = 0;
    spawnCountRef.current = 0;
    tickRef.current = 0;

    setLevelIdx(idx);
    setInkUsed(0);
    setFillPct(0);
    setFlowing(false);
    setWon(false);

    // Glass U-shape walls
    const gx = lvl.glassX;
    const gy = lvl.glassY;
    const wallOpts = { isStatic: true, friction: 0.05, restitution: 0.1, label: 'glass' };
    const leftWall = Matter.Bodies.rectangle(gx - GLASS_W / 2, gy, 8, GLASS_H, wallOpts);
    const rightWall = Matter.Bodies.rectangle(gx + GLASS_W / 2, gy, 8, GLASS_H, wallOpts);
    const bottomWall = Matter.Bodies.rectangle(gx, gy + GLASS_H / 2, GLASS_W + 8, 10, wallOpts);
    Matter.Composite.add(engine.world, [leftWall, rightWall, bottomWall]);

    // Level obstacles
    lvl.obstacles.forEach((obs) => {
      const body = Matter.Bodies.rectangle(obs.x, obs.y, obs.w, obs.h, {
        isStatic: true,
        angle: obs.angle || 0,
        friction: 0.04,
        label: 'obstacle',
      });
      Matter.Composite.add(engine.world, body);
      if (obs.moving) {
        movingObsRef.current.push({
          body,
          baseX: obs.x,
          baseY: obs.y,
          axis: obs.moving.axis,
          range: obs.moving.range,
          speed: obs.moving.speed,
        });
      }
    });
  }, []);

  useEffect(() => {
    setupLevel(0);
  }, [setupLevel]);

  // Physics + Render Loop
  useEffect(() => {
    let rafId = 0;

    const loop = () => {
      const engine = engineRef.current;
      const canvas = canvasRef.current;
      if (engine && canvas) {
        tickRef.current += 1;

        // Moving obstacles
        movingObsRef.current.forEach((m) => {
          const offset = Math.sin(tickRef.current * m.speed) * m.range;
          Matter.Body.setPosition(m.body, {
            x: m.axis === 'x' ? m.baseX + offset : m.baseX,
            y: m.axis === 'y' ? m.baseY + offset : m.baseY,
          });
        });

        // Spawn water particles when flowing
        if (flowingRef.current && spawnCountRef.current < 58 && tickRef.current % 3 === 0) {
          const drop = Matter.Bodies.circle(
            level.tapX + (Math.random() - 0.5) * 6,
            level.tapY + 18,
            5.2,
            {
              restitution: 0.08,
              friction: 0.01,
              frictionAir: 0.002,
              density: 0.002,
              label: 'water',
            }
          );
          waterBodiesRef.current.push(drop);
          Matter.Composite.add(engine.world, drop);
          spawnCountRef.current += 1;
        }

        Matter.Engine.update(engine, 1000 / 60);

        // Count water inside glass bounds
        let inside = 0;
        const minX = level.glassX - GLASS_W / 2 + 4;
        const maxX = level.glassX + GLASS_W / 2 - 4;
        const minY = level.glassY - GLASS_H / 2;
        const maxY = level.glassY + GLASS_H / 2;

        waterBodiesRef.current.forEach((b) => {
          if (
            b.position.x >= minX &&
            b.position.x <= maxX &&
            b.position.y >= minY &&
            b.position.y <= maxY
          ) {
            inside += 1;
          }
        });

        const pct = Math.min(100, Math.round((inside / level.targetParticles) * 100));
        setFillPct(pct);

        if (!wonRef.current && inside >= level.targetParticles) {
          confirmFramesRef.current += 1;
          if (confirmFramesRef.current >= 55) {
            wonRef.current = true;
            setWon(true);
            playSuccessChime();
            const ratio = inkUsedRef.current / level.inkBudget;
            const stars = ratio <= 0.45 ? 3 : ratio <= 0.75 ? 2 : 1;
            setStarsByLevel((prev) => {
              const next = { ...prev, [level.id]: Math.max(prev[level.id] || 0, stars) };
              const nextUnlocked = Math.max(unlockedUpTo, Math.min(HAPPY_GLASS_LEVELS.length, level.id + 1));
              setUnlockedUpTo(nextUnlocked);
              try {
                localStorage.setItem(
                  STORAGE_KEY,
                  JSON.stringify({ starsByLevel: next, unlockedUpTo: nextUnlocked })
                );
              } catch {
                // ignore
              }
              return next;
            });
            recordGamePlay('happy-glass', level.id * 100 + stars * 25, `Level ${level.id} (${stars}★)`, `Level ${level.id}`);
          }
        } else if (inside < level.targetParticles) {
          confirmFramesRef.current = 0;
        }

        // Draw frame
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#0B100D';
          ctx.fillRect(0, 0, WIDTH, HEIGHT);

          // Subtle grid
          ctx.strokeStyle = 'rgba(38, 52, 42, 0.25)';
          ctx.lineWidth = 1;
          for (let x = 0; x < WIDTH; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, HEIGHT);
            ctx.stroke();
          }
          for (let y = 0; y < HEIGHT; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(WIDTH, y);
            ctx.stroke();
          }

          // Water Tap
          ctx.fillStyle = '#26342A';
          ctx.fillRect(level.tapX - 24, 14, 48, 22);
          ctx.fillStyle = '#75E36A';
          ctx.fillRect(level.tapX - 7, 36, 14, 14);

          // Obstacles
          engine.world.bodies.forEach((body) => {
            if (body.label === 'obstacle' || body.label === 'drawn') {
              ctx.save();
              ctx.beginPath();
              body.vertices.forEach((v, i) => {
                if (i === 0) ctx.moveTo(v.x, v.y);
                else ctx.lineTo(v.x, v.y);
              });
              ctx.closePath();
              ctx.fillStyle = body.label === 'drawn' ? '#75E36A' : '#334137';
              ctx.fill();
              ctx.restore();
            }
          });

          // Active drawing stroke preview
          if (currentStrokeRef.current.length > 1) {
            ctx.strokeStyle = '#75E36A';
            ctx.lineWidth = 6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            currentStrokeRef.current.forEach((pt, i) => {
              if (i === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            });
            ctx.stroke();
          }

          // Water particles
          ctx.fillStyle = '#60A5FA';
          waterBodiesRef.current.forEach((drop) => {
            ctx.beginPath();
            ctx.arc(drop.position.x, drop.position.y, 5.2, 0, Math.PI * 2);
            ctx.fill();
          });

          // Glass outline & expressive face
          const gx = level.glassX;
          const gy = level.glassY;
          ctx.strokeStyle = '#F2F5F2';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(gx - GLASS_W / 2, gy - GLASS_H / 2);
          ctx.lineTo(gx - GLASS_W / 2, gy + GLASS_H / 2);
          ctx.lineTo(gx + GLASS_W / 2, gy + GLASS_H / 2);
          ctx.lineTo(gx + GLASS_W / 2, gy - GLASS_H / 2);
          ctx.stroke();

          // Target fill dashed line
          ctx.strokeStyle = 'rgba(117, 227, 106, 0.5)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(gx - GLASS_W / 2 + 4, gy - 6);
          ctx.lineTo(gx + GLASS_W / 2 - 4, gy - 6);
          ctx.stroke();
          ctx.setLineDash([]);

          // Glass eyes & smile
          const isHappy = pct >= 100 || wonRef.current;
          ctx.fillStyle = '#F2F5F2';
          ctx.beginPath();
          ctx.arc(gx - 13, gy + 4, 3.5, 0, Math.PI * 2);
          ctx.arc(gx + 13, gy + 4, 3.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = isHappy ? '#75E36A' : '#9BA79D';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          if (isHappy) {
            ctx.arc(gx, gy + 12, 10, 0.1 * Math.PI, 0.9 * Math.PI);
          } else {
            ctx.moveTo(gx - 8, gy + 18);
            ctx.lineTo(gx + 8, gy + 18);
          }
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [level, unlockedUpTo, recordGamePlay]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * HEIGHT,
    };
  };

  const addSegmentBody = (p1: StrokePoint, p2: StrokePoint) => {
    const engine = engineRef.current;
    if (!engine) return;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;
    if (inkUsedRef.current + len > level.inkBudget) return;

    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;
    const angle = Math.atan2(dy, dx);
    const seg = Matter.Bodies.rectangle(midX, midY, len + 2, 7, {
      isStatic: true,
      angle,
      friction: 0.02,
      label: 'drawn',
    });
    drawnBodiesRef.current.push(seg);
    Matter.Composite.add(engine.world, seg);
    inkUsedRef.current += len;
    setInkUsed(Math.round(inkUsedRef.current));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (won) return;
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    currentStrokeRef.current = [pt];
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || won) return;
    const pt = getCanvasPoint(e);
    const prev = currentStrokeRef.current[currentStrokeRef.current.length - 1];
    if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 10) {
      addSegmentBody(prev, pt);
      currentStrokeRef.current.push(pt);
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    currentStrokeRef.current = [];
    if (!flowingRef.current) {
      flowingRef.current = true;
      setFlowing(true);
      playTone(340, 0.1, 'sine', 0.04);
    }
  };

  const clearLines = () => {
    const engine = engineRef.current;
    if (!engine) return;
    drawnBodiesRef.current.forEach((b) => Matter.Composite.remove(engine.world, b));
    drawnBodiesRef.current = [];
    inkUsedRef.current = 0;
    setInkUsed(0);
  };

  const inkPct = Math.max(0, Math.round(((level.inkBudget - inkUsed) / level.inkBudget) * 100));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 select-none">
      {/* Level Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#26342A] bg-[#141C17] p-3.5">
        <div>
          <p className="text-[11px] font-medium text-[#75E36A]">Level {level.id} of 10</p>
          <h3 className="font-display text-base font-bold text-[#F2F5F2]">{level.name}</h3>
          <p className="text-xs text-[#9BA79D]">{level.hint}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {HAPPY_GLASS_LEVELS.map((lvl, idx) => {
            const locked = lvl.id > unlockedUpTo;
            return (
              <button
                key={lvl.id}
                type="button"
                disabled={locked}
                onClick={() => setupLevel(idx)}
                className={`h-8 w-8 rounded-lg text-xs font-bold ${
                  idx === levelIdx
                    ? 'bg-[#75E36A] text-[#080B09]'
                    : locked
                    ? 'cursor-not-allowed border border-[#26342A]/40 bg-[#080B09] text-[#9BA79D]/30'
                    : 'border border-[#26342A] bg-[#101612] text-[#F2F5F2]'
                }`}
              >
                {lvl.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ink & Fill Meters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#26342A] bg-[#101612] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-3">
          <span className="text-[#9BA79D]">Ink:</span>
          <div className="h-2.5 w-28 overflow-hidden rounded-full bg-[#080B09] border border-[#26342A]">
            <div
              className="h-full bg-[#75E36A] transition-all"
              style={{ width: `${inkPct}%` }}
            />
          </div>
          <span className="font-mono text-[#F2F5F2]">{inkPct}%</span>
        </div>

        <div className="flex items-center gap-2">
          <Droplets className="h-4 w-4 text-sky-400" />
          <span className="text-[#9BA79D]">Fill:</span>
          <span className="font-mono font-bold text-sky-400">{fillPct}%</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearLines}
            disabled={flowing}
            className="inline-flex items-center gap-1 rounded-lg border border-[#26342A] bg-[#141C17] px-2.5 py-1.5 text-[#F2F5F2] disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
          <button
            type="button"
            onClick={() => setupLevel(levelIdx)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#26342A] bg-[#141C17] px-2.5 py-1.5 text-[#F2F5F2]"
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

      {/* Physics Canvas */}
      <div className="relative touch-none overflow-hidden rounded-2xl border border-[#26342A] bg-[#0B100D]">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="block h-auto w-full cursor-crosshair"
        />

        {won && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#080B09]/88 p-6 text-center backdrop-blur-sm">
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
              Glass Filled!
            </h3>
            <p className="mt-1 text-xs text-[#9BA79D]">
              Level {level.id} complete &bull; Ink remaining: {inkPct}%
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setupLevel(levelIdx)}
                className="rounded-xl border border-[#26342A] bg-[#141C17] px-4 py-2 text-xs font-medium text-[#F2F5F2]"
              >
                Replay
              </button>
              {levelIdx + 1 < HAPPY_GLASS_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => setupLevel(levelIdx + 1)}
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
