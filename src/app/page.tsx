import React from 'react';
import Link from 'next/link';
import { ArrowRight, Gamepad2, Shield, Trophy, Sparkles, MessageSquare, BookOpen } from 'lucide-react';
import { YodaMascot } from '@/components/brand/YodaBrand';
import { GAMES } from '@/data/games';
import { BLOG_POSTS } from '@/data/blog';
import { GameCard } from '@/components/games/GameCard';
import { RecentlyPlayedStrip } from '@/components/home/RecentlyPlayedStrip';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'YODA — Free Online Browser Games & Puzzle Arcade',
  description:
    'Discover and play six handcrafted browser games on YODA: 2048, Arrow Escape, Happy Glass, Last_Fighter, Minesweeper, and Snake. Built for desktop and mobile.',
  path: '/',
  keywords: [
    'free online games',
    'browser games',
    'play games online',
    'puzzle games',
    'HTML5 games',
    'YODA gaming platform',
  ],
});

export default function HomePage() {
  const featuredGames = GAMES.filter((g) => g.featured);
  const baseUrl = getSiteUrl();

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'YODA',
    url: baseUrl,
    logo: `${baseUrl}/favicon.svg`,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'YODA',
    url: baseUrl,
    description:
      'Browser gaming platform featuring 2048, Arrow Escape, Happy Glass, Last_Fighter, Minesweeper, and Snake.',
  };

  return (
    <>
      <JsonLd data={orgJsonLd} />
      <JsonLd data={websiteJsonLd} />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#26342A] yoda-grid-bg">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24 lg:px-8">
          <div className="space-y-6 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#26342A] bg-[#101612] px-3.5 py-1.5 text-xs font-medium text-[#75E36A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Original Browser Gaming Platform</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F2F5F2] sm:text-5xl lg:text-6xl">
              Sharper Mind.{' '}
              <span className="text-[#75E36A]">Cleaner Arcade.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#9BA79D] sm:text-lg">
              Welcome to <strong className="text-[#F2F5F2]">YODA</strong>—a focused browser gaming
              platform where six handcrafted games run directly in your browser with responsive
              desktop and mobile controls, transparent rules, and local progress tracking.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/games"
                className="inline-flex items-center gap-2 rounded-xl bg-[#75E36A] px-6 py-3 text-sm font-semibold text-[#080B09] transition-colors hover:bg-[#5fd454]"
              >
                <Gamepad2 className="h-4 w-4" />
                Explore All Games
              </Link>
              <Link
                href="/games/last-fighter"
                className="inline-flex items-center gap-2 rounded-xl border border-[#26342A] bg-[#141C17] px-6 py-3 text-sm font-semibold text-[#F2F5F2] transition-colors hover:border-[#75E36A]/60 hover:text-[#75E36A]"
              >
                Play Last_Fighter
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5">
            <div className="relative rounded-3xl border border-[#26342A] bg-[#101612]/90 p-6 yoda-glow-subtle">
              <YodaMascot className="h-56 w-56 sm:h-64 sm:w-64" />
              <div className="mt-3 flex items-center justify-between border-t border-[#26342A] pt-3 text-xs text-[#9BA79D]">
                <span>6 Playable Titles</span>
                <span className="text-[#75E36A]">Desktop &amp; Mobile Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Games */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
              Featured Lineup
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F2F5F2] sm:text-3xl">
              Jump Straight Into Play
            </h2>
          </div>
          <Link
            href="/games"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#75E36A] hover:underline"
          >
            View all 6 games
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      {/* 3. Recently Played (Real local platform data) */}
      <section className="border-y border-[#26342A] bg-[#101612]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F2F5F2] sm:text-2xl">
                Your Recent Activity
              </h2>
              <p className="text-sm text-[#9BA79D]">
                Tracked locally on your device—no fabricated player counts.
              </p>
            </div>
            <Link
              href="/profile"
              className="text-xs font-medium text-[#75E36A] hover:underline"
            >
              Open Profile
            </Link>
          </div>
          <RecentlyPlayedStrip />
        </div>
      </section>

      {/* 4. Explore All Games */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
            Complete Catalog
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#F2F5F2] sm:text-3xl">
            Explore All Six YODA Games
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      {/* 5. Gaming Experience & How YODA Works */}
      <section className="border-y border-[#26342A] bg-[#101612] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
              How YODA Works
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F2F5F2] sm:text-3xl">
              Built for Fair Play, Fast Loading, and Real Skill
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9BA79D]">
              Every game on YODA is engineered as an independent module with clear rules, responsive
              input handling, and zero clutter.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
              <Gamepad2 className="h-6 w-6 text-[#75E36A]" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#F2F5F2]">
                1. Pick &amp; Play Instantly
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA79D]">
                Launch 2048, Arrow Escape, Happy Glass, Last_Fighter, Minesweeper, or Snake in one
                click—no installs, no paywalls.
              </p>
            </div>

            <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
              <Trophy className="h-6 w-6 text-[#75E36A]" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#F2F5F2]">
                2. Track Bests &amp; Ranks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA79D]">
                Your personal bests, campaign unlocks, and achievements save locally right away,
                with cloud sync and verified leaderboards ready for Supabase.
              </p>
            </div>

            <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6">
              <Shield className="h-6 w-6 text-[#75E36A]" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#F2F5F2]">
                3. Privacy-Respecting Design
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA79D]">
                Non-essential cookies and analytics never run without your explicit consent, and
                account creation only asks for essentials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Community / Competition Preview + Blog Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Competition Preview */}
          <div className="rounded-2xl border border-[#26342A] bg-[#141C17] p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
              Competition &amp; Identity
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F2F5F2]">
              Leaderboards &amp; Player Profiles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA79D]">
              View your personal records, unlock milestones across all six titles, and preview
              mode-separated leaderboards. Cloud rankings activate once Supabase credentials are
              connected.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/leaderboards"
                className="rounded-lg bg-[#75E36A] px-4 py-2 text-xs font-semibold text-[#080B09] hover:bg-[#5fd454]"
              >
                View Leaderboards
              </Link>
              <Link
                href="/profile"
                className="rounded-lg border border-[#26342A] bg-[#101612] px-4 py-2 text-xs font-medium text-[#F2F5F2] hover:border-[#75E36A]/50"
              >
                Player Profile
              </Link>
            </div>
          </div>

          {/* Blog Preview */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#75E36A]" />
                <h2 className="font-display text-xl font-bold text-[#F2F5F2]">
                  Strategy Guides &amp; Articles
                </h2>
              </div>
              <Link href="/blog" className="text-xs font-medium text-[#75E36A] hover:underline">
                All Articles
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {BLOG_POSTS.slice(0, 4).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-xl border border-[#26342A] bg-[#141C17] p-4 transition-colors hover:border-[#75E36A]/50"
                >
                  <p className="text-[11px] font-medium text-[#75E36A]">{post.category}</p>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#F2F5F2] line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9BA79D]">{post.readingTime}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Feedback CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#26342A] bg-[#101612] p-8 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
              <MessageSquare className="h-4 w-4" />
              <span>Shape YODA</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F2F5F2]">
              Found a bug or have a game idea?
            </h2>
            <p className="text-sm text-[#9BA79D]">
              Send bug reports, feature requests, or UI suggestions directly to the YODA team.
            </p>
          </div>
          <Link
            href="/feedback"
            className="shrink-0 rounded-xl bg-[#75E36A] px-5 py-3 text-sm font-semibold text-[#080B09] transition-colors hover:bg-[#5fd454]"
          >
            Send Feedback
          </Link>
        </div>
      </section>
    </>
  );
}
