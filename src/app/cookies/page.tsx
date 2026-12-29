import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { OpenCookieSettingsButton } from '@/components/legal/OpenCookieSettingsButton';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description: 'How YODA uses strictly necessary, analytics, functional, and marketing cookies.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-[#9BA79D] sm:px-6 lg:px-8">
      <header className="space-y-2 border-b border-[#26342A] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">Cookies</p>
        <h1 className="font-display text-3xl font-bold text-[#F2F5F2]">Cookie Policy</h1>
        <p className="text-xs text-[#9BA79D]">
          Non-essential cookies never load before you grant explicit consent.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">Cookie Categories</h2>
        <ul className="space-y-3">
          <li className="rounded-xl border border-[#26342A] bg-[#141C17] p-4">
            <strong className="text-[#F2F5F2]">1. Strictly Necessary:</strong> Essential for
            session security, navigation, and remembering your consent choice.
          </li>
          <li className="rounded-xl border border-[#26342A] bg-[#141C17] p-4">
            <strong className="text-[#F2F5F2]">2. Analytics:</strong> Optional usage metrics to
            improve games and guides. Disabled by default until accepted.
          </li>
          <li className="rounded-xl border border-[#26342A] bg-[#141C17] p-4">
            <strong className="text-[#F2F5F2]">3. Functional:</strong> Optional preferences such as
            audio mute and reduced-motion settings.
          </li>
          <li className="rounded-xl border border-[#26342A] bg-[#141C17] p-4">
            <strong className="text-[#F2F5F2]">4. Marketing:</strong> Reserved for future optional
            announcements; currently inactive.
          </li>
        </ul>
      </section>

      <div>
        <OpenCookieSettingsButton />
      </div>
    </article>
  );
}
