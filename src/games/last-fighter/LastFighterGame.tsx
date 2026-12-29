'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Swords, RotateCcw, Trophy, Shield, Volume2, VolumeX } from 'lucide-react';
import { LAST_FIGHTER_LEVELS, WEAPONS, type WeaponId } from './levels';
import { useYodaStore } from '@/store/useYodaStore';
import { playErrorBump, playSuccessChime, playTone } from '@/lib/sound';

const STORAGE_KEY = 'yoda-last-fighter-campaign-v1';

interface CampaignSave {
  unlockedLevel: number;
  bestRanks: Record<number, { rank: string; score: number }>;
  unlockedWeapons: WeaponId[];
}

interface TouchInputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  crouch: boolean;
  block: boolean;
  lightPunch: boolean;
  heavyPunch: boolean;
  kick: boolean;
  dash: boolean;
  special: boolean;
}

function computeRank(hpPct: number, timeLeft: number, maxCombo: number): { rank: string; score: number } {
  const score = Math.round(1000 + hpPct * 15 + timeLeft * 12 + maxCombo * 60);
  if (score >= 2900) return { rank: 'S', score };
  if (score >= 2450) return { rank: 'A', score };
  if (score >= 2000) return { rank: 'B', score };
  if (score >= 1500) return { rank: 'C', score };
  return { rank: 'D', score };
}

export function LastFighterGame() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const phaserGameRef = useRef<import('phaser').Game | null>(null);
  const touchRef = useRef<TouchInputState>({
    left: false,
    right: false,
    jump: false,
    crouch: false,
    block: false,
    lightPunch: false,
    heavyPunch: false,
    kick: false,
    dash: false,
    special: false,
  });

  const [screen, setScreen] = useState<'menu' | 'playing' | 'results'>('menu');
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(0);
  const [selectedWeapon, setSelectedWeapon] = useState<WeaponId>('fists');
  const [save, setSave] = useState<CampaignSave>({
    unlockedLevel: 1,
    bestRanks: {},
    unlockedWeapons: ['fists'],
  });
  const [hud, setHud] = useState({
    heroHp: 100,
    heroMaxHp: 100,
    energy: 0,
    enemyHp: 80,
    enemyMaxHp: 80,
    enemyName: 'NVP Trainee',
    wave: 1,
    totalWaves: 1,
    timer: 99,
    combo: 0,
    banner: '',
  });
  const [result, setResult] = useState<{
    won: boolean;
    rank: string;
    score: number;
    maxCombo: number;
    damageTaken: number;
    timeUsed: number;
  } | null>(null);

  const muted = useYodaStore((s) => s.muted);
  const toggleMuted = useYodaStore((s) => s.toggleMuted);
  const recordGamePlay = useYodaStore((s) => s.recordGamePlay);
  const unlockAchievement = useYodaStore((s) => s.unlockAchievement);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.unlockedLevel) setSave(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persistSave = (next: CampaignSave) => {
    setSave(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (screen !== 'playing' || !containerRef.current) return;

    let destroyed = false;
    const levelCfg = LAST_FIGHTER_LEVELS[selectedLevelIdx];
    const weapon = WEAPONS[selectedWeapon] ?? WEAPONS[levelCfg.defaultWeapon];

    (async () => {
      const Phaser = (await import('phaser')).default;
      if (destroyed || !containerRef.current) return;

      const W = 800;
      const H = 420;
      const FLOOR_Y = 356;

      class ArenaScene extends Phaser.Scene {
        private heroX = 180;
        private heroY = FLOOR_Y;
        private heroVy = 0;
        private heroHp = 100;
        private heroMaxHp = 100;
        private energy = 30;
        private heroFacing = 1;
        private heroAttackTimer = 0;
        private heroAttackType: 'none' | 'light' | 'heavy' | 'kick' | 'special' = 'none';
        private heroHitDone = false;
        private heroStun = 0;
        private heroBlocking = false;
        private heroCrouching = false;
        private dashCooldown = 0;

        private enemyX = 600;
        private enemyY = FLOOR_Y;
        private enemyVy = 0;
        private enemyHp = levelCfg.enemyHp;
        private enemyMaxHp = levelCfg.enemyHp;
        private enemyFacing = -1;
        private enemyStun = 0;
        private enemyAttackTimer = 0;
        private enemyAttackCooldown = 55;
        private enemyWindup = 0;
        private enemyBlocking = false;
        private wave = 1;
        private bossPhase = 1;

        private timerSec = 99;
        private secondAcc = 0;
        private combo = 0;
        private maxCombo = 0;
        private comboDecay = 0;
        private damageTaken = 0;
        private hitStopFrames = 0;
        private finished = false;

        private gfx!: Phaser.GameObjects.Graphics;
        private keys!: Record<string, Phaser.Input.Keyboard.Key>;

        constructor() {
          super('ArenaScene');
        }

        create() {
          this.gfx = this.add.graphics();
          if (this.input.keyboard) {
            this.keys = this.input.keyboard.addKeys('A,D,W,S,J,K,U,I,L,O,SHIFT') as Record<
              string,
              Phaser.Input.Keyboard.Key
            >;
          }

          setHud({
            heroHp: this.heroHp,
            heroMaxHp: this.heroMaxHp,
            energy: this.energy,
            enemyHp: this.enemyHp,
            enemyMaxHp: this.enemyMaxHp,
            enemyName: levelCfg.enemyName,
            wave: 1,
            totalWaves: levelCfg.enemyCount,
            timer: 99,
            combo: 0,
            banner: `LEVEL ${levelCfg.id} — FIGHT!`,
          });

          setTimeout(() => {
            if (!destroyed) setHud((h) => ({ ...h, banner: '' }));
          }, 1200);
        }

        update(_time: number, delta: number) {
          if (this.finished) return;
          if (this.hitStopFrames > 0) {
            this.hitStopFrames -= 1;
            this.drawScene();
            return;
          }

          const dt = Math.min(delta, 33) / 1000;

          // Round timer
          this.secondAcc += dt;
          if (this.secondAcc >= 1) {
            this.secondAcc -= 1;
            this.timerSec = Math.max(0, this.timerSec - 1);
            if (this.timerSec === 0) {
              this.endFight(this.heroHp >= this.enemyHp);
              return;
            }
          }

          // Combo decay
          if (this.comboDecay > 0) {
            this.comboDecay -= 1;
            if (this.comboDecay === 0) this.combo = 0;
          }

          this.updateHero(dt);
          this.updateEnemy(dt);
          this.resolveBodySeparation();
          this.drawScene();

          setHud((prev) => ({
            ...prev,
            heroHp: Math.max(0, Math.round(this.heroHp)),
            energy: Math.round(this.energy),
            enemyHp: Math.max(0, Math.round(this.enemyHp)),
            wave: this.wave,
            timer: this.timerSec,
            combo: this.combo,
          }));
        }

        private updateHero(dt: number) {
          const t = touchRef.current;
          const left = this.keys?.A?.isDown || t.left;
          const right = this.keys?.D?.isDown || t.right;
          const jump = this.keys?.W?.isDown || t.jump;
          this.heroCrouching = Boolean(this.keys?.S?.isDown || t.crouch);
          this.heroBlocking = Boolean(this.keys?.L?.isDown || t.block) && this.heroY >= FLOOR_Y;

          if (this.dashCooldown > 0) this.dashCooldown -= 1;

          if (this.heroStun > 0) {
            this.heroStun -= 1;
          } else {
            // Face opponent
            this.heroFacing = this.enemyX >= this.heroX ? 1 : -1;

            if (this.heroAttackTimer <= 0 && !this.heroBlocking) {
              const speed = this.heroCrouching ? 110 : 230;
              if (left) this.heroX -= speed * dt;
              if (right) this.heroX += speed * dt;

              // Dash
              if ((this.keys?.SHIFT?.isDown || t.dash) && this.dashCooldown === 0) {
                this.heroX += (left ? -1 : right ? 1 : this.heroFacing) * 72;
                this.dashCooldown = 36;
                playTone(260, 0.06, 'sine', 0.03);
              }

              // Jump
              if (jump && this.heroY >= FLOOR_Y) {
                this.heroVy = -510;
                playTone(300, 0.07, 'sine', 0.03);
              }

              // Attacks
              const lp = Phaser.Input.Keyboard.JustDown(this.keys.J) || t.lightPunch;
              const hp = Phaser.Input.Keyboard.JustDown(this.keys.K) || t.heavyPunch;
              const lk = Phaser.Input.Keyboard.JustDown(this.keys.U) || t.kick;
              const hk = Phaser.Input.Keyboard.JustDown(this.keys.I);
              const sp = (Phaser.Input.Keyboard.JustDown(this.keys.O) || t.special) && this.energy >= 50;

              t.lightPunch = false;
              t.heavyPunch = false;
              t.kick = false;
              t.special = false;

              if (sp) {
                this.energy -= 50;
                this.heroAttackType = 'special';
                this.heroAttackTimer = 26;
                this.heroHitDone = false;
                playTone(540, 0.14, 'sawtooth', 0.06);
              } else if (hp || hk) {
                this.heroAttackType = 'heavy';
                this.heroAttackTimer = Math.round(24 / weapon.speedMult);
                this.heroHitDone = false;
                playTone(190, 0.08, 'triangle', 0.05);
              } else if (lp) {
                this.heroAttackType = 'light';
                this.heroAttackTimer = Math.round(14 / weapon.speedMult);
                this.heroHitDone = false;
                playTone(310, 0.05, 'triangle', 0.04);
              } else if (lk) {
                this.heroAttackType = 'kick';
                this.heroAttackTimer = Math.round(18 / weapon.speedMult);
                this.heroHitDone = false;
                playTone(250, 0.07, 'triangle', 0.04);
              }
            }
          }

          // Gravity
          this.heroVy += 1350 * dt;
          this.heroY += this.heroVy * dt;
          if (this.heroY >= FLOOR_Y) {
            this.heroY = FLOOR_Y;
            this.heroVy = 0;
          }
          this.heroX = Phaser.Math.Clamp(this.heroX, 46, W - 46);

          // Active attack hit check
          if (this.heroAttackTimer > 0) {
            this.heroAttackTimer -= 1;
            const activeWindow = this.heroAttackType === 'light' ? 8 : 12;
            if (!this.heroHitDone && this.heroAttackTimer <= activeWindow && this.heroAttackTimer >= 3) {
              const reach =
                this.heroAttackType === 'special'
                  ? weapon.range + 45
                  : this.heroAttackType === 'kick'
                  ? weapon.range + 12
                  : weapon.range;
              const dist = Math.abs(this.enemyX - this.heroX);
              const inFront = (this.enemyX - this.heroX) * this.heroFacing >= -10;
              if (dist <= reach && inFront && Math.abs(this.enemyY - this.heroY) < 72) {
                this.heroHitDone = true;
                let dmg =
                  this.heroAttackType === 'special'
                    ? 26 + weapon.damageBonus
                    : this.heroAttackType === 'heavy'
                    ? 15 + weapon.damageBonus
                    : this.heroAttackType === 'kick'
                    ? 11 + Math.floor(weapon.damageBonus * 0.7)
                    : 8 + Math.floor(weapon.damageBonus * 0.5);

                if (this.enemyBlocking) {
                  dmg = Math.max(2, Math.floor(dmg * 0.25));
                  playTone(140, 0.06, 'square', 0.04);
                } else {
                  this.enemyStun = this.heroAttackType === 'heavy' || this.heroAttackType === 'special' ? 18 : 10;
                  this.enemyX += this.heroFacing * (this.heroAttackType === 'heavy' ? 28 : 14);
                  this.combo += 1;
                  this.maxCombo = Math.max(this.maxCombo, this.combo);
                  this.comboDecay = 95;
                  this.energy = Math.min(100, this.energy + 12);
                  if (this.heroAttackType === 'heavy' || this.heroAttackType === 'special') {
                    this.hitStopFrames = 4;
                    this.cameras.main.shake(90, 0.008);
                  }
                  playTone(120, 0.09, 'sawtooth', 0.07);
                }

                this.enemyHp -= dmg;
                if (this.enemyHp <= 0) {
                  this.handleEnemyDefeated();
                }
              }
            }
            if (this.heroAttackTimer === 0) this.heroAttackType = 'none';
          }
        }

        private updateEnemy(dt: number) {
          if (this.enemyStun > 0) {
            this.enemyStun -= 1;
            return;
          }

          // Boss multi-phase escalation
          if (levelCfg.isBoss) {
            const hpRatio = this.enemyHp / this.enemyMaxHp;
            if (hpRatio < 0.35 && this.bossPhase < 3) {
              this.bossPhase = 3;
              setHud((h) => ({ ...h, banner: 'NVP PHASE 3 — CRIMSON FURY!' }));
              setTimeout(() => !destroyed && setHud((h) => ({ ...h, banner: '' })), 1200);
            } else if (hpRatio < 0.7 && this.bossPhase < 2) {
              this.bossPhase = 2;
              setHud((h) => ({ ...h, banner: 'NVP PHASE 2!' }));
              setTimeout(() => !destroyed && setHud((h) => ({ ...h, banner: '' })), 1000);
            }
          }

          this.enemyFacing = this.heroX >= this.enemyX ? 1 : -1;
          const dist = Math.abs(this.heroX - this.enemyX);
          const speed = levelCfg.enemySpeed * (this.bossPhase === 3 ? 1.3 : this.bossPhase === 2 ? 1.15 : 1);

          // Guard / Specialist occasionally blocks incoming hero attacks
          this.enemyBlocking =
            (levelCfg.enemyArchetype === 'guard' || levelCfg.enemyArchetype === 'specialist') &&
            this.heroAttackTimer > 0 &&
            dist < 95 &&
            Math.random() < 0.45;

          if (this.enemyAttackCooldown > 0) this.enemyAttackCooldown -= 1;

          // Telegraphed windup before attack
          if (this.enemyWindup > 0) {
            this.enemyWindup -= 1;
            if (this.enemyWindup === 0) {
              this.enemyAttackTimer = 14;
              if (dist < 76 && Math.abs(this.heroY - this.enemyY) < 64) {
                let dmg = levelCfg.enemyDamage + (this.bossPhase - 1) * 3;
                if (this.heroBlocking) {
                  dmg = Math.max(1, Math.floor(dmg * 0.2));
                  this.energy = Math.min(100, this.energy + 8);
                  playTone(160, 0.06, 'square', 0.04);
                } else if (!this.heroCrouching || Math.random() < 0.7) {
                  this.heroHp -= dmg;
                  this.damageTaken += dmg;
                  this.heroStun = 12;
                  this.heroX += this.enemyFacing * 18;
                  this.combo = 0;
                  this.cameras.main.shake(70, 0.006);
                  playErrorBump();
                  if (this.heroHp <= 0) {
                    this.endFight(false);
                    return;
                  }
                }
              }
            }
          } else if (this.enemyAttackTimer > 0) {
            this.enemyAttackTimer -= 1;
          } else if (!this.enemyBlocking) {
            if (dist > 64) {
              this.enemyX += this.enemyFacing * speed * dt;
            } else if (this.enemyAttackCooldown === 0) {
              this.enemyWindup = levelCfg.enemyArchetype === 'agile' ? 14 : 20;
              this.enemyAttackCooldown = levelCfg.isBoss ? 36 : 55;
            }
          }

          this.enemyX = Phaser.Math.Clamp(this.enemyX, 46, W - 46);
        }

        private resolveBodySeparation() {
          const minDist = 38;
          const dx = this.enemyX - this.heroX;
          if (Math.abs(dx) < minDist && Math.abs(this.enemyY - this.heroY) < 50) {
            const push = (minDist - Math.abs(dx)) / 2;
            if (dx >= 0) {
              this.heroX -= push;
              this.enemyX += push;
            } else {
              this.heroX += push;
              this.enemyX -= push;
            }
          }
        }

        private handleEnemyDefeated() {
          if (this.wave < levelCfg.enemyCount) {
            this.wave += 1;
            this.enemyHp = levelCfg.enemyHp;
            this.enemyX = 680;
            this.enemyStun = 0;
            this.enemyWindup = 0;
            setHud((h) => ({ ...h, banner: `WAVE ${this.wave} OF ${levelCfg.enemyCount}` }));
            setTimeout(() => !destroyed && setHud((h) => ({ ...h, banner: '' })), 1000);
          } else {
            this.endFight(true);
          }
        }

        private endFight(won: boolean) {
          this.finished = true;
          this.hitStopFrames = 12;
          setHud((h) => ({ ...h, banner: 'K.O.!' }));
          if (won) playSuccessChime();
          else playErrorBump();

          const { rank, score } = won
            ? computeRank(this.heroHp, this.timerSec, this.maxCombo)
            : { rank: 'D', score: 250 };

          setTimeout(() => {
            if (destroyed) return;
            if (won) {
              const nextUnlocked = Math.max(
                save.unlockedLevel,
                Math.min(LAST_FIGHTER_LEVELS.length, levelCfg.id + 1)
              );
              const nextWeapons = levelCfg.unlocksWeapon && !save.unlockedWeapons.includes(levelCfg.unlocksWeapon)
                ? [...save.unlockedWeapons, levelCfg.unlocksWeapon]
                : save.unlockedWeapons;

              const prev = save.bestRanks[levelCfg.id];
              const nextBest = {
                ...save.bestRanks,
                [levelCfg.id]: !prev || score > prev.score ? { rank, score } : prev,
              };
              persistSave({ unlockedLevel: nextUnlocked, bestRanks: nextBest, unlockedWeapons: nextWeapons });
              recordGamePlay('last-fighter', score, `Lvl ${levelCfg.id} Rank ${rank} (${score})`, `Level ${levelCfg.id}`);
              if (levelCfg.id === 10) unlockAchievement('Last_Fighter: Defeated NVP');
            }

            setResult({
              won,
              rank,
              score,
              maxCombo: this.maxCombo,
              damageTaken: this.damageTaken,
              timeUsed: 99 - this.timerSec,
            });
            setScreen('results');
          }, 900);
        }

        private drawScene() {
          const g = this.gfx;
          g.clear();

          // Crimson / black atmospheric arena background
          g.fillGradientStyle(0x160709, 0x160709, 0x070607, 0x070607, 1);
          g.fillRect(0, 0, W, H);

          // Atmospheric spotlight pillars
          g.fillStyle(levelCfg.arenaAccent, 0.14);
          g.fillRect(120, 40, 80, FLOOR_Y - 40);
          g.fillRect(600, 40, 80, FLOOR_Y - 40);

          // Arena floor
          g.fillStyle(0x12090b, 1);
          g.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
          g.lineStyle(3, 0xef4444, 0.75);
          g.lineBetween(0, FLOOR_Y, W, FLOOR_Y);

          // Draw HERO (Crimson Red Stickman)
          this.drawStickman(
            this.heroX,
            this.heroY,
            this.heroFacing,
            0xef4444,
            0xfca5a5,
            this.heroCrouching,
            this.heroBlocking,
            this.heroAttackTimer > 0,
            weapon.color
          );

          // Draw NVP (Black Stickman with subtle charcoal edge + glowing red eye)
          this.drawStickman(
            this.enemyX,
            this.enemyY,
            this.enemyFacing,
            0x18181b,
            this.enemyWindup > 0 ? 0xf59e0b : 0x52525b,
            false,
            this.enemyBlocking,
            this.enemyAttackTimer > 0,
            0xef4444,
            true
          );
        }

        private drawStickman(
          x: number,
          y: number,
          facing: number,
          color: number,
          edgeColor: number,
          crouching: boolean,
          blocking: boolean,
          attacking: boolean,
          weaponColor: number,
          isNvp = false
        ) {
          const g = this.gfx;
          const hOffset = crouching ? 22 : 0;
          const headY = y - 68 + hOffset;
          const shoulderY = y - 50 + hOffset;
          const hipY = y - 26 + hOffset * 0.5;

          // Legs
          g.lineStyle(6, color, 1);
          g.lineBetween(x, hipY, x - 14 * facing, y);
          g.lineBetween(x, hipY, x + 14 * facing, y);

          // Torso
          g.lineBetween(x, shoulderY, x, hipY);

          // Head
          g.fillStyle(color, 1);
          g.fillCircle(x, headY, 12);
          g.lineStyle(2, edgeColor, 0.9);
          g.strokeCircle(x, headY, 12);

          if (isNvp) {
            g.fillStyle(0xef4444, 1);
            g.fillCircle(x + 4 * facing, headY - 1, 2.5);
          }

          // Arms & Weapon
          g.lineStyle(5, color, 1);
          if (blocking) {
            g.lineBetween(x, shoulderY, x + 16 * facing, shoulderY - 10);
            g.lineStyle(3, 0x75e36a, 0.7);
            g.lineBetween(x + 20 * facing, shoulderY - 22, x + 20 * facing, hipY);
          } else if (attacking) {
            g.lineBetween(x, shoulderY, x + 34 * facing, shoulderY + 2);
            // Weapon slash trail
            g.lineStyle(4, weaponColor, 0.95);
            g.lineBetween(x + 26 * facing, shoulderY + 2, x + 56 * facing, shoulderY - 8);
          } else {
            g.lineBetween(x, shoulderY, x + 18 * facing, shoulderY + 10);
            g.lineBetween(x, shoulderY, x - 12 * facing, shoulderY + 14);
          }
        }
      }

      const game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: containerRef.current,
        width: W,
        height: H,
        backgroundColor: '#080607',
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        scene: [ArenaScene],
      });

      phaserGameRef.current = game;
    })();

    return () => {
      destroyed = true;
      phaserGameRef.current?.destroy(true);
      phaserGameRef.current = null;
    };
  }, [screen, selectedLevelIdx, selectedWeapon]);

  const currentLevel = LAST_FIGHTER_LEVELS[selectedLevelIdx];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 select-none">
      {screen === 'menu' && (
        <div className="rounded-2xl border border-red-900/50 bg-[#12090B] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-red-900/40 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
                HERO vs NVP &bull; 10-Level Campaign
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold text-[#F2F5F2]">
                Last_Fighter
              </h3>
              <p className="mt-1 text-xs text-[#9BA79D]">
                Select a campaign stage and equipped weapon to enter the arena.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleMuted}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="rounded-xl border border-red-900/50 bg-[#1A0D10] p-2.5 text-[#9BA79D]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>

          {/* Weapon Selector */}
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#9BA79D]">
              Equipped Weapon
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(WEAPONS) as WeaponId[]).map((wId) => {
                const unlocked = save.unlockedWeapons.includes(wId) || wId === currentLevel.defaultWeapon;
                if (!unlocked) return null;
                return (
                  <button
                    key={wId}
                    type="button"
                    onClick={() => setSelectedWeapon(wId)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedWeapon === wId
                        ? 'bg-red-600 text-white'
                        : 'border border-red-900/40 bg-[#1A0D10] text-[#9BA79D]'
                    }`}
                  >
                    {WEAPONS[wId].name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 10 Campaign Level Cards */}
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {LAST_FIGHTER_LEVELS.map((lvl, idx) => {
              const locked = lvl.id > save.unlockedLevel;
              const best = save.bestRanks[lvl.id];
              const active = idx === selectedLevelIdx;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  disabled={locked}
                  onClick={() => {
                    setSelectedLevelIdx(idx);
                    setSelectedWeapon(lvl.defaultWeapon);
                  }}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-red-500 bg-red-950/50'
                      : locked
                      ? 'cursor-not-allowed border-red-950/40 bg-[#0B0607] opacity-45'
                      : 'border-red-900/40 bg-[#1A0D10] hover:border-red-500/60'
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-semibold text-red-400">
                      Level {lvl.id} {lvl.isBoss ? '· FINAL BOSS' : ''}
                    </p>
                    <p className="font-display text-sm font-bold text-[#F2F5F2]">{lvl.title}</p>
                    <p className="text-[11px] text-[#9BA79D]">{lvl.enemyName}</p>
                  </div>
                  {best && (
                    <span className="rounded-lg bg-red-600/20 px-2.5 py-1 font-mono text-xs font-bold text-red-300">
                      Rank {best.rank}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-red-900/40 pt-5">
            <div className="text-xs text-[#9BA79D]">
              <strong className="text-[#F2F5F2]">Selected:</strong> Level {currentLevel.id} —{' '}
              {currentLevel.location}
            </div>
            <button
              type="button"
              onClick={() => setScreen('playing')}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-500"
            >
              <Swords className="h-4 w-4" />
              Start Fight
            </button>
          </div>
        </div>
      )}

      {screen === 'playing' && (
        <div className="space-y-3">
          {/* Original Arcade Fighting HUD */}
          <div className="grid grid-cols-11 items-center gap-2 rounded-2xl border border-red-900/50 bg-[#12090B] p-3">
            {/* Top-Left: HERO */}
            <div className="col-span-4 space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-red-400">HERO</span>
                <span className="font-mono text-[#F2F5F2]">{hud.heroHp}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-black border border-red-900/50">
                <div
                  className="h-full bg-red-500 transition-all"
                  style={{ width: `${(hud.heroHp / hud.heroMaxHp) * 100}%` }}
                />
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-black">
                <div
                  className="h-full bg-amber-400 transition-all"
                  style={{ width: `${hud.energy}%` }}
                />
              </div>
            </div>

            {/* Top-Center: Timer */}
            <div className="col-span-3 text-center">
              <p className="text-[10px] uppercase text-[#9BA79D]">
                Lvl {currentLevel.id} · W{hud.wave}/{hud.totalWaves}
              </p>
              <p className="font-mono text-2xl font-extrabold text-[#F2F5F2]">{hud.timer}</p>
            </div>

            {/* Top-Right: NVP */}
            <div className="col-span-4 space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="font-mono text-[#F2F5F2]">{hud.enemyHp}</span>
                <span className="truncate text-[#9BA79D]">{hud.enemyName}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-black border border-zinc-700">
                <div
                  className="ml-auto h-full bg-zinc-400 transition-all"
                  style={{ width: `${(hud.enemyHp / hud.enemyMaxHp) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-[#9BA79D]">
                <span>{WEAPONS[selectedWeapon].name}</span>
                {hud.combo > 1 && <span className="font-bold text-amber-400">{hud.combo} HIT COMBO!</span>}
              </div>
            </div>
          </div>

          {/* Phaser Canvas Container */}
          <div className="relative overflow-hidden rounded-2xl border border-red-900/50 bg-black">
            <div ref={containerRef} className="w-full" />
            {hud.banner && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rounded-xl bg-black/75 px-6 py-3 font-display text-2xl font-extrabold tracking-wider text-red-400 border border-red-500/40 sm:text-4xl">
                  {hud.banner}
                </span>
              </div>
            )}
          </div>

          {/* Mobile & Quick Touch Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-900/40 bg-[#12090B] p-3">
            <div className="flex gap-2">
              <button
                type="button"
                onPointerDown={() => (touchRef.current.left = true)}
                onPointerUp={() => (touchRef.current.left = false)}
                onPointerLeave={() => (touchRef.current.left = false)}
                className="rounded-xl border border-red-900/40 bg-[#1A0D10] px-4 py-2.5 text-xs font-bold text-[#F2F5F2]"
              >
                &larr; Left
              </button>
              <button
                type="button"
                onPointerDown={() => (touchRef.current.jump = true)}
                onPointerUp={() => (touchRef.current.jump = false)}
                onPointerLeave={() => (touchRef.current.jump = false)}
                className="rounded-xl border border-red-900/40 bg-[#1A0D10] px-3.5 py-2.5 text-xs font-bold text-[#F2F5F2]"
              >
                Jump
              </button>
              <button
                type="button"
                onPointerDown={() => (touchRef.current.right = true)}
                onPointerUp={() => (touchRef.current.right = false)}
                onPointerLeave={() => (touchRef.current.right = false)}
                className="rounded-xl border border-red-900/40 bg-[#1A0D10] px-4 py-2.5 text-xs font-bold text-[#F2F5F2]"
              >
                Right &rarr;
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onPointerDown={() => (touchRef.current.block = true)}
                onPointerUp={() => (touchRef.current.block = false)}
                onPointerLeave={() => (touchRef.current.block = false)}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-xs font-bold text-[#F2F5F2]"
              >
                <Shield className="h-3.5 w-3.5" /> Block
              </button>
              <button
                type="button"
                onClick={() => (touchRef.current.lightPunch = true)}
                className="rounded-xl bg-red-600 px-3.5 py-2.5 text-xs font-bold text-white"
              >
                Punch
              </button>
              <button
                type="button"
                onClick={() => (touchRef.current.heavyPunch = true)}
                className="rounded-xl bg-red-800 px-3.5 py-2.5 text-xs font-bold text-white"
              >
                Heavy
              </button>
              <button
                type="button"
                onClick={() => (touchRef.current.kick = true)}
                className="rounded-xl bg-amber-600 px-3.5 py-2.5 text-xs font-bold text-white"
              >
                Kick
              </button>
              <button
                type="button"
                onClick={() => (touchRef.current.special = true)}
                disabled={hud.energy < 50}
                className="rounded-xl bg-amber-400 px-3.5 py-2.5 text-xs font-bold text-black disabled:opacity-35"
              >
                Special
              </button>
              <button
                type="button"
                onClick={() => setScreen('menu')}
                className="rounded-xl border border-red-900/40 px-3 py-2.5 text-xs text-[#9BA79D]"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {screen === 'results' && result && (
        <div className="rounded-2xl border border-red-900/50 bg-[#12090B] p-8 text-center">
          <Trophy className={`mx-auto h-12 w-12 ${result.won ? 'text-amber-400' : 'text-red-500'}`} />
          <h3 className="mt-3 font-display text-3xl font-bold text-[#F2F5F2]">
            {result.won ? 'VICTORY — K.O.!' : 'DEFEAT'}
          </h3>
          <p className="mt-1 text-sm text-[#9BA79D]">
            Level {currentLevel.id}: {currentLevel.title}
          </p>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3 text-left text-xs">
            <div className="rounded-xl border border-red-900/40 bg-[#1A0D10] p-3">
              <p className="text-[#9BA79D]">Final Score</p>
              <p className="font-mono text-lg font-bold text-[#F2F5F2]">{result.score}</p>
            </div>
            <div className="rounded-xl border border-red-900/40 bg-[#1A0D10] p-3">
              <p className="text-[#9BA79D]">Rank Grade</p>
              <p className="font-mono text-lg font-bold text-amber-400">{result.rank}</p>
            </div>
            <div className="rounded-xl border border-red-900/40 bg-[#1A0D10] p-3">
              <p className="text-[#9BA79D]">Best Combo</p>
              <p className="font-mono text-lg font-bold text-[#F2F5F2]">{result.maxCombo} hits</p>
            </div>
            <div className="rounded-xl border border-red-900/40 bg-[#1A0D10] p-3">
              <p className="text-[#9BA79D]">Damage Received</p>
              <p className="font-mono text-lg font-bold text-red-400">{result.damageTaken}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setScreen('playing')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-900/50 bg-[#1A0D10] px-5 py-2.5 text-xs font-semibold text-[#F2F5F2]"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Level
            </button>
            <button
              type="button"
              onClick={() => {
                if (result.won && selectedLevelIdx + 1 < LAST_FIGHTER_LEVELS.length) {
                  const nextIdx = selectedLevelIdx + 1;
                  setSelectedLevelIdx(nextIdx);
                  setSelectedWeapon(LAST_FIGHTER_LEVELS[nextIdx].defaultWeapon);
                  setScreen('playing');
                } else {
                  setScreen('menu');
                }
              }}
              className="rounded-xl bg-red-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-500"
            >
              {result.won && selectedLevelIdx + 1 < LAST_FIGHTER_LEVELS.length
                ? 'Next Level →'
                : 'Campaign Menu'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
