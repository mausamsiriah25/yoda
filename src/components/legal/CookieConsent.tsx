'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useYodaStore } from '@/store/useYodaStore';

export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const {
    cookiePreferences,
    cookieModalOpen,
    setCookieModalOpen,
    acceptAllCookies,
    rejectNonEssentialCookies,
    saveCookiePreferences,
  } = useYodaStore();

  const [analytics, setAnalytics] = useState(cookiePreferences.analytics);
  const [functional, setFunctional] = useState(cookiePreferences.functional);
  const [marketing, setMarketing] = useState(cookiePreferences.marketing);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setAnalytics(cookiePreferences.analytics);
    setFunctional(cookiePreferences.functional);
    setMarketing(cookiePreferences.marketing);
  }, [cookiePreferences, cookieModalOpen]);

  if (!mounted) return null;

  const showBanner = cookiePreferences.decidedAt === null && !cookieModalOpen;

  return (
    <>
      {/* Consent Banner */}
      {showBanner && (
        <aside
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#26342A] bg-[#101612]/98 p-4 shadow-2xl backdrop-blur-md sm:p-5"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F2F5F2]">
                <ShieldCheck className="h-4 w-4 text-[#75E36A]" />
                <span>Your Privacy &amp; Cookie Choices</span>
              </div>
              <p className="max-w-3xl text-xs leading-relaxed text-[#9BA79D]">
                YODA uses strictly necessary storage to run games and save your consent choice.
                Optional analytics, functional, and marketing cookies remain disabled unless you
                choose to enable them. Read our{' '}
                <Link href="/cookies" className="text-[#75E36A] underline hover:text-[#F2F5F2]">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#26342A] bg-[#141C17] px-3.5 py-2 text-xs font-medium text-[#F2F5F2] transition-colors hover:border-[#75E36A]/50"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Customize Preferences
              </button>
              <button
                type="button"
                onClick={rejectNonEssentialCookies}
                className="rounded-lg border border-[#26342A] bg-[#080B09] px-3.5 py-2 text-xs font-medium text-[#F2F5F2] transition-colors hover:border-[#9BA79D]"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={acceptAllCookies}
                className="rounded-lg bg-[#75E36A] px-4 py-2 text-xs font-semibold text-[#080B09] transition-colors hover:bg-[#5fd454]"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Customize Modal */}
      {cookieModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#26342A] bg-[#101612] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="cookie-modal-title" className="text-lg font-bold text-[#F2F5F2]">
                  Cookie Settings
                </h2>
                <p className="mt-1 text-xs text-[#9BA79D]">
                  Manage how YODA uses cookies and local storage categories. You can change these
                  settings at any time from the footer.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="rounded-lg p-1.5 text-[#9BA79D] hover:bg-[#141C17] hover:text-[#F2F5F2]"
                aria-label="Close cookie settings"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {/* Strictly Necessary */}
              <div className="rounded-xl border border-[#26342A] bg-[#141C17] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#F2F5F2]">Strictly Necessary</span>
                  <span className="rounded-full bg-[#75E36A]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#75E36A]">
                    Always Active
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#9BA79D]">
                  Required for core site navigation, security, session state, and storing your
                  cookie preferences.
                </p>
              </div>

              {/* Analytics */}
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#26342A] bg-[#141C17] p-3.5">
                <div>
                  <span className="text-sm font-semibold text-[#F2F5F2]">Analytics</span>
                  <p className="mt-1 text-xs text-[#9BA79D]">
                    Helps us understand which games and guides are most helpful. Disabled until you
                    opt in.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#75E36A]"
                />
              </label>

              {/* Functional */}
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#26342A] bg-[#141C17] p-3.5">
                <div>
                  <span className="text-sm font-semibold text-[#F2F5F2]">Functional</span>
                  <p className="mt-1 text-xs text-[#9BA79D]">
                    Remembers optional UI preferences such as sound mute and reduced-motion choices.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#75E36A]"
                />
              </label>

              {/* Marketing */}
              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#26342A] bg-[#141C17] p-3.5">
                <div>
                  <span className="text-sm font-semibold text-[#F2F5F2]">Marketing</span>
                  <p className="mt-1 text-xs text-[#9BA79D]">
                    Reserved for future optional announcements or campaign attribution. Currently not
                    active.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#75E36A]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={rejectNonEssentialCookies}
                className="rounded-lg border border-[#26342A] bg-[#080B09] px-3.5 py-2 text-xs font-medium text-[#F2F5F2] hover:border-[#9BA79D]"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => saveCookiePreferences({ analytics, functional, marketing })}
                className="rounded-lg bg-[#75E36A] px-4 py-2 text-xs font-semibold text-[#080B09] hover:bg-[#5fd454]"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
