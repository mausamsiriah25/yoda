import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Monitor, Smartphone, BookOpen, ShieldCheck } from 'lucide-react';
import { GAMES, getGameBySlug, getRelatedGames } from '@/data/games';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { GamePlayerMount } from '@/components/games/GamePlayerMount';
import { GameCard } from '@/components/games/GameCard';

export function generateStaticParams() {
  return GAMES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};

  return buildPageMetadata({
    title: game.seo.title,
    description: game.seo.description,
    path: `/games/${game.slug}`,
    keywords: game.seo.keywords,
  });
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const related = getRelatedGames(game.relatedSlugs);
  const baseUrl = getSiteUrl();

  const videoGameJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: game.longDescription,
    genre: game.category,
    playMode: game.mode,
    gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
    url: `${baseUrl}/games/${game.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'YODA',
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Games', item: `${baseUrl}/games` },
      {
        '@type': 'ListItem',
        position: 3,
        name: game.title,
        item: `${baseUrl}/games/${game.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={videoGameJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/games"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9BA79D] hover:text-[#75E36A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Games
          </Link>
          <span className="rounded-full border border-[#26342A] bg-[#141C17] px-3 py-1 text-xs font-medium text-[#75E36A]">
            {game.category} &bull; {game.difficultySummary}
          </span>
        </div>

        {/* Game Header */}
        <header className="mb-8 space-y-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#F2F5F2] sm:text-4xl">
            {game.title}
          </h1>
          <p className="max-w-2xl text-base text-[#9BA79D]">{game.longDescription}</p>
        </header>

        {/* Playable Game Area */}
        <section aria-label={`${game.title} playable area`} className="mb-12">
          <GamePlayerMount slug={game.slug} />
        </section>

        {/* Crawlable HTML Instructions, Controls, Rules & Modes */}
        <section
          id="rules"
          className="grid gap-6 border-t border-[#26342A] pt-10 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
            <div className="flex items-center gap-2 text-[#75E36A]">
              <BookOpen className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold text-[#F2F5F2]">How to Play</h2>
            </div>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#9BA79D]">
              {game.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F2F5F2]">Controls</h2>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#75E36A]">
                <Monitor className="h-3.5 w-3.5" /> Desktop
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#9BA79D]">
                {game.controls.desktop.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#75E36A]">
                <Smartphone className="h-3.5 w-3.5" /> Mobile &amp; Touch
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#9BA79D]">
                {game.controls.mobile.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
            <div className="flex items-center gap-2 text-[#75E36A]">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold text-[#F2F5F2]">Core Rules</h2>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#9BA79D]">
              {game.rules.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
            <h2 className="font-display text-lg font-bold text-[#F2F5F2]">
              Modes &amp; Progression
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#9BA79D]">
              {game.modes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Games */}
        <section className="mt-14 border-t border-[#26342A] pt-10">
          <h2 className="mb-6 font-display text-2xl font-bold text-[#F2F5F2]">
            More Games on YODA
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <GameCard key={rel.slug} game={rel} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
