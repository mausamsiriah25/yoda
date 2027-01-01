'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, MoreHorizontal, Play, Info } from 'lucide-react';
import type { GameSpec } from '@/data/games';
import { GameThumbnail } from './GameThumbnail';
import { Magnetic } from '@/components/ui/Magnetic';
import { useYodaStore } from '@/store/useYodaStore';
import { cn } from '@/lib/utils';

interface ArcadeGameCardProps {
  game: GameSpec;
  isActive?: boolean;
  onFocusGame?: () => void;
}

interface MenuPosition {
  x: number;
  y: number;
  originX: string;
  originY: string;
}

export function ArcadeGameCard({ game, isActive = false, onFocusGame }: ArcadeGameCardProps) {
  const router = useRouter();
  const favorites = useYodaStore((s) => s.profile.favorites);
  const toggleFavorite = useYodaStore((s) => s.toggleFavorite);
  const isLiked = favorites.includes(game.slug);

  const [hovered, setHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<MenuPosition>({
    x: 0,
    y: 0,
    originX: 'top',
    originY: 'right',
  });
  const menuRef = useRef<HTMLDivElement | null>(null);

  const highlighted = hovered || isActive;

  const openMenuAt = (clientX: number, clientY: number) => {
    const menuWidth = 200;
    const menuHeight = 148;
    const pad = 12;

    const flipLeft = clientX + menuWidth + pad > window.innerWidth;
    const flipUp = clientY + menuHeight + pad > window.innerHeight;

    const x = flipLeft
      ? Math.max(pad, clientX - menuWidth)
      : Math.min(window.innerWidth - menuWidth - pad, clientX);
    const y = flipUp
      ? Math.max(pad, clientY - menuHeight)
      : Math.min(window.innerHeight - menuHeight - pad, clientY);

    setMenuPos({
      x,
      y,
      originX: flipLeft ? 'right' : 'left',
      originY: flipUp ? 'bottom' : 'top',
    });
    setMenuOpen(true);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div
      className={cn('relative group flex flex-col items-center', isActive ? 'z-20' : 'z-10')}
      onMouseEnter={() => {
        setHovered(true);
        onFocusGame?.();
      }}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Dramatic neon green radial spotlight halo behind card (matches reference image) */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -inset-x-6 -top-6 bottom-6 -z-10 rounded-[48px] transition-all duration-300',
          highlighted ? 'opacity-100 scale-105 blur-3xl' : 'opacity-65 blur-2xl'
        )}
        style={{
          background: highlighted
            ? 'radial-gradient(circle at 50% 45%, rgba(57, 255, 77, 0.58) 0%, rgba(25, 195, 52, 0.28) 45%, transparent 75%)'
            : 'radial-gradient(circle at 50% 45%, rgba(34, 197, 94, 0.34) 0%, rgba(22, 163, 74, 0.12) 50%, transparent 78%)',
        }}
      />

      <Magnetic strength={0.14} className="w-full">
        <motion.article
          animate={{
            scale: isActive ? 1.05 : hovered ? 1.03 : 1,
            y: isActive ? -6 : hovered ? -4 : 0,
          }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          onContextMenu={(e) => {
            e.preventDefault();
            openMenuAt(e.clientX, e.clientY);
          }}
          className={cn(
            'relative w-full overflow-hidden rounded-[28px] bg-[#040805] border transition-colors duration-200',
            highlighted
              ? 'border-[#39ff4d]/85 shadow-[0_0_32px_rgba(57,255,77,0.38)]'
              : 'border-[#39ff4d]/28 shadow-[0_14px_34px_rgba(0,0,0,0.85)]'
          )}
        >
          {/* Floating Liquid Heart & Origin Menu */}
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
            <motion.button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(game.slug);
              }}
              whileTap={{ scale: 0.82 }}
              animate={isLiked ? { scale: [1, 1.25, 1] } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 18 }}
              aria-label={isLiked ? `Unlike ${game.title}` : `Like ${game.title}`}
              aria-pressed={isLiked}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors',
                isLiked
                  ? 'border-[#39ff4d] bg-black/85 text-[#39ff4d] shadow-[0_0_14px_rgba(57,255,77,0.65)]'
                  : 'border-[#39ff4d]/30 bg-black/65 text-[#ebfff0]/75 hover:border-[#39ff4d] hover:text-[#39ff4d]'
              )}
            >
              <Heart className={cn('h-3.5 w-3.5', isLiked && 'fill-current')} />
            </motion.button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const rect = e.currentTarget.getBoundingClientRect();
                openMenuAt(rect.right, rect.bottom + 6);
              }}
              aria-label={`More actions for ${game.title}`}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#39ff4d]/30 bg-black/65 text-[#ebfff0]/75 backdrop-blur-md transition-colors hover:border-[#39ff4d] hover:text-[#39ff4d]"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Primary Clickable Game Thumbnail */}
          <Link
            href={`/games/${game.slug}`}
            onFocus={() => onFocusGame?.()}
            className="block focus-visible:outline-none"
          >
            <div className="relative overflow-hidden bg-black">
              <GameThumbnail
                slug={game.slug}
                className="h-44 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 sm:h-48"
              />
              {/* Quick Play pill shown smoothly on active/hover */}
              <div
                className={cn(
                  'pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 pb-3 pt-8 transition-opacity duration-200',
                  highlighted ? 'opacity-100' : 'opacity-0'
                )}
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#9bffab]">
                  {game.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#39ff4d] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-black shadow-[0_0_14px_rgba(57,255,77,0.65)]">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  PLAY
                </span>
              </div>
            </div>
          </Link>
        </motion.article>
      </Magnetic>

      {/* Bold glowing monospace arcade title directly beneath card (matches reference image) */}
      <Link
        href={`/games/${game.slug}`}
        onFocus={() => onFocusGame?.()}
        className={cn(
          'mt-3 text-center font-mono text-lg font-extrabold tracking-wide transition-all sm:text-xl',
          highlighted
            ? 'yoda-neon-text scale-105'
            : 'text-[#39e84a] drop-shadow-[0_0_10px_rgba(57,255,77,0.35)]'
        )}
      >
        {game.title}
      </Link>

      {/* Origin-Aware Contextual Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            role="menu"
            aria-label={`${game.title} options`}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            style={{
              position: 'fixed',
              left: menuPos.x,
              top: menuPos.y,
              transformOrigin: `${menuPos.originY} ${menuPos.originX}`,
            }}
            className="z-50 w-48 overflow-hidden rounded-2xl border border-[#39ff4d]/50 bg-[#040a05]/95 p-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.9),0_0_24px_rgba(57,255,77,0.2)] backdrop-blur-xl"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                router.push(`/games/${game.slug}`);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left font-mono text-xs font-bold text-[#ebfff0] transition-colors hover:bg-[#39ff4d]/15 hover:text-[#39ff4d]"
            >
              <Play className="h-3.5 w-3.5 text-[#39ff4d] fill-current" />
              Play Game
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                toggleFavorite(game.slug);
                setMenuOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left font-mono text-xs font-medium text-[#ebfff0] transition-colors hover:bg-[#39ff4d]/15 hover:text-[#39ff4d]"
            >
              <Heart className={cn('h-3.5 w-3.5 text-[#39ff4d]', isLiked && 'fill-current')} />
              {isLiked ? 'Unlike' : 'Like'}
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                router.push(`/games/${game.slug}#rules`);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left font-mono text-xs font-medium text-[#78b383] transition-colors hover:bg-[#39ff4d]/15 hover:text-[#ebfff0]"
            >
              <Info className="h-3.5 w-3.5 text-[#39ff4d]" />
              View Game Details
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
