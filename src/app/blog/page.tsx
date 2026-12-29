import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'YODA Blog — Browser Game Strategies, Guides & Insights',
  description:
    'Read original strategy guides for 2048, Minesweeper, Snake, and puzzle games on the YODA gaming blog.',
  path: '/blog',
  keywords: ['browser games blog', '2048 strategy', 'minesweeper guide', 'snake tips'],
});

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
          YODA Editorial
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F2F5F2] sm:text-4xl">
          Strategy Guides &amp; Game Insights
        </h1>
        <p className="text-base text-[#9BA79D]">
          Practical tactics, rule breakdowns, and game design notes for YODA’s six browser titles.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-[#26342A] bg-[#141C17] p-6 transition-colors hover:border-[#75E36A]/50"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#9BA79D]">
                <span className="font-medium text-[#75E36A]">{post.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="mt-3 font-display text-xl font-bold leading-snug text-[#F2F5F2]">
                <Link href={`/blog/${post.slug}`} className="hover:text-[#75E36A]">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#9BA79D]">{post.excerpt}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#26342A] pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#9BA79D]">
                <Calendar className="h-3.5 w-3.5" />
                {post.publishedAt}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-[#75E36A] hover:underline"
              >
                Read Guide
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
