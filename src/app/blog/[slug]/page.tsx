import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Play, Clock, Calendar, User } from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';
import { getGameBySlug } from '@/data/games';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: 'article',
    publishedTime: post.publishedAt,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedGame = getGameBySlug(post.relatedGame);
  const relatedPosts = post.relatedPosts
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const baseUrl = getSiteUrl();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'YODA',
      url: baseUrl,
    },
    mainEntityOfPage: `${baseUrl}/blog/${post.slug}`,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${baseUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9BA79D] hover:text-[#75E36A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Blog
        </Link>

        <header className="mt-6 space-y-4 border-b border-[#26342A] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
            {post.category}
          </p>
          <h1 className="font-display text-3xl font-bold leading-tight text-[#F2F5F2] sm:text-4xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#9BA79D]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#75E36A]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#75E36A]" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#75E36A]" />
              {post.readingTime}
            </span>
          </div>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-[#9BA79D]">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#F2F5F2]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-6 text-sm">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Related YODA Game CTA */}
        {relatedGame && (
          <aside className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#26342A] bg-[#141C17] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#75E36A]">
                Put Strategy Into Practice
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F2F5F2]">
                Play {relatedGame.title} on YODA
              </h3>
              <p className="mt-1 text-xs text-[#9BA79D]">{relatedGame.shortDescription}</p>
            </div>
            <Link
              href={`/games/${relatedGame.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#75E36A] px-5 py-2.5 text-sm font-semibold text-[#080B09] hover:bg-[#5fd454]"
            >
              <Play className="h-4 w-4 fill-current" />
              Play Now
            </Link>
          </aside>
        )}

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-12 border-t border-[#26342A] pt-8">
            <h2 className="font-display text-lg font-bold text-[#F2F5F2]">Related Articles</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="rounded-xl border border-[#26342A] bg-[#101612] p-4 transition-colors hover:border-[#75E36A]/50"
                >
                  <p className="text-[11px] font-medium text-[#75E36A]">{rp.category}</p>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#F2F5F2]">
                    {rp.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
