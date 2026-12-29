import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for using the YODA browser gaming platform.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-[#9BA79D] sm:px-6 lg:px-8">
      <header className="space-y-2 border-b border-[#26342A] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">Legal</p>
        <h1 className="font-display text-3xl font-bold text-[#F2F5F2]">Terms &amp; Conditions</h1>
        <p className="text-xs text-[#9BA79D]">
          Template Notice: Owner must supply legal entity details and obtain legal review before
          commercial launch.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">1. Platform Operator</h2>
        <p>
          YODA is operated by [Legal Entity / Owner Name Placeholder]. Contact: [Official Contact
          Email Placeholder].
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">2. Acceptable Use</h2>
        <p>
          You agree to play fairly, avoid automated score tampering or denial-of-service attempts,
          and respect other community members when community features are enabled.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">3. Intellectual Property</h2>
        <p>
          YODA’s original mascot, interface, code, and game implementations are protected. Note:
          trademark availability for the YODA brand name must be independently verified prior to
          commercial launch.
        </p>
      </section>

      <section className="space-y-2 rounded-xl border border-[#26342A] bg-[#141C17] p-5">
        <h2 className="font-display text-base font-bold text-[#F2F5F2]">
          Pre-Launch Legal Review Checklist
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-xs">
          <li>Insert verified legal entity name, jurisdiction, and registered address.</li>
          <li>Insert official support and legal notice email addresses.</li>
          <li>Confirm trademark clearance for the YODA brand name in target markets.</li>
          <li>Review governing law and dispute resolution clauses with qualified counsel.</li>
        </ul>
      </section>
    </article>
  );
}
