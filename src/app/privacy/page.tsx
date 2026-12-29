import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy practices, data minimization, GDPR & India DPDP considerations for YODA.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-relaxed text-[#9BA79D] sm:px-6 lg:px-8">
      <header className="space-y-2 border-b border-[#26342A] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#75E36A]">Privacy</p>
        <h1 className="font-display text-3xl font-bold text-[#F2F5F2]">Privacy Policy</h1>
        <p className="text-xs text-[#9BA79D]">
          Drafted with data minimization in mind (GDPR &amp; India DPDP considerations). Not a
          legal certification.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">1. Data Controller</h2>
        <p>
          Data Controller: [Owner / Legal Entity Placeholder], [Address Placeholder], Contact:
          [Privacy Contact Email Placeholder].
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">2. Data Minimization</h2>
        <p>
          Playing games on YODA does not require an account. Game progress and high scores are
          stored locally in your browser unless you opt into an account when cloud features are
          enabled. Account registration only requests username, email, and password.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">
          3. Your Rights (Access, Correction &amp; Deletion)
        </h2>
        <p>
          Under applicable frameworks such as the EU GDPR and India’s Digital Personal Data
          Protection (DPDP) Act, you may request access to, correction of, or deletion of your
          account and personal data. Local browser storage can be cleared anytime from your browser
          or profile settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#F2F5F2]">4. Third-Party Services</h2>
        <p>
          When configured by the operator, Supabase handles authentication and database storage,
          and optional analytics only load after explicit cookie consent.
        </p>
      </section>

      <section className="space-y-2 rounded-xl border border-[#26342A] bg-[#141C17] p-5">
        <h2 className="font-display text-base font-bold text-[#F2F5F2]">
          Pre-Launch Privacy &amp; Compliance Checklist
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-xs">
          <li>Supply Data Controller / Grievance Officer contact details (required for DPDP).</li>
          <li>Define exact data retention schedules for feedback and inactive accounts.</li>
          <li>Verify Supabase Data Processing Addendum (DPA) and region settings.</li>
          <li>Obtain formal legal review prior to public launch.</li>
        </ul>
      </section>
    </article>
  );
}
