import React from 'react';
import Link from 'next/link';
import { YodaIcon } from '@/components/brand/YodaBrand';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <YodaIcon className="h-16 w-16" />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#F2F5F2]">
        This level doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-sm text-[#9BA79D]">
        The route you requested could not be found. Return to the YODA arcade to keep playing.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#75E36A] px-5 py-2.5 text-sm font-semibold text-[#080B09]"
        >
          Back Home
        </Link>
        <Link
          href="/games"
          className="rounded-xl border border-[#26342A] bg-[#141C17] px-5 py-2.5 text-sm font-medium text-[#F2F5F2]"
        >
          Browse Games
        </Link>
      </div>
    </div>
  );
}
