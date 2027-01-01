import React from 'react';
import { StackRecedeGallery } from '@/components/games/StackRecedeGallery';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'YODA Games — Play Free Online Browser Games',
  description:
    'Enter the YODA Gaming Station. Play 2048, Arrow Escape, Happy Glass, Last_Fighter, Minesweeper, and Snake instantly in your browser.',
  path: '/',
  keywords: [
    'free online games',
    'browser games',
    'play games online',
    'puzzle games',
    'HTML5 games',
    'YODA Games',
  ],
});

export default function HomePage() {
  const baseUrl = getSiteUrl();

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'YODA Games',
    url: baseUrl,
    logo: `${baseUrl}/favicon.svg`,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'YODA Games',
    url: baseUrl,
    description:
      'Browser gaming station featuring 2048, Arrow Escape, Happy Glass, Last_Fighter, Minesweeper, and Snake.',
  };

  return (
    <>
      <JsonLd data={orgJsonLd} />
      <JsonLd data={websiteJsonLd} />

      <section
        aria-label="YODA Gaming Station"
        className="mx-auto max-w-[1380px] px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-20"
      >
        <h1 className="sr-only">YODA Games — Free Online Browser Gaming Station</h1>
        <StackRecedeGallery />
      </section>
    </>
  );
}
