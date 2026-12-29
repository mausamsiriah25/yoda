'use client';

import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useYodaStore } from '@/store/useYodaStore';

export function OpenCookieSettingsButton() {
  const setCookieModalOpen = useYodaStore((s) => s.setCookieModalOpen);
  return (
    <button
      type="button"
      onClick={() => setCookieModalOpen(true)}
      className="inline-flex items-center gap-2 rounded-xl bg-[#75E36A] px-4 py-2.5 text-xs font-semibold text-[#080B09] hover:bg-[#5fd454]"
    >
      <SlidersHorizontal className="h-4 w-4" />
      Manage Cookie Settings
    </button>
  );
}
