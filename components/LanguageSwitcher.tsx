'use client';

import React from 'react';
import Link from 'next/link';
import { saveLocalePreference, type Locale } from '@/lib/i18n';
import { useLocaleContext } from './LocaleContext';

interface LanguageSwitcherProps {
  variant?: 'desktop' | 'mobile';
  onSelect?: () => void;
}

export function LanguageSwitcher({
  variant = 'desktop',
  onSelect,
}: LanguageSwitcherProps) {
  const { locale, idPath, enPath } = useLocaleContext();
  const label = locale === 'en' ? 'Language' : 'Bahasa';

  const handleClick = (next: Locale) => {
    saveLocalePreference(next);
    onSelect?.();
  };

  if (variant === 'mobile') {
    return (
      <div
        role="group"
        aria-label={label}
        className="flex items-center justify-between gap-3 px-2 py-1"
      >
        <span className="text-xs font-semibold text-[#171D18]/65">{label}</span>
        <div className="inline-flex items-center rounded-full bg-[#F6F5EF] p-0.5 border border-[#171D18]/10">
          <Link
            href={idPath}
            hrefLang="id-ID"
            onClick={() => handleClick('id')}
            aria-current={locale === 'id' ? 'page' : undefined}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              locale === 'id'
                ? 'bg-[#173D2B] text-white'
                : 'text-[#171D18]/75 hover:text-[#173D2B]'
            }`}
          >
            ID
          </Link>
          <Link
            href={enPath}
            hrefLang="en"
            onClick={() => handleClick('en')}
            aria-current={locale === 'en' ? 'page' : undefined}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              locale === 'en'
                ? 'bg-[#173D2B] text-white'
                : 'text-[#171D18]/75 hover:text-[#173D2B]'
            }`}
          >
            EN
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="hidden sm:inline-flex items-center rounded-full bg-[#F6F5EF] p-0.5 border border-[#171D18]/12 shrink-0"
    >
      <Link
        href={idPath}
        hrefLang="id-ID"
        onClick={() => handleClick('id')}
        aria-current={locale === 'id' ? 'page' : undefined}
        title="Bahasa Indonesia"
        className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
          locale === 'id'
            ? 'bg-[#173D2B] text-white'
            : 'text-[#171D18]/70 hover:text-[#173D2B]'
        }`}
      >
        ID
      </Link>
      <Link
        href={enPath}
        hrefLang="en"
        onClick={() => handleClick('en')}
        aria-current={locale === 'en' ? 'page' : undefined}
        title="English"
        className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
          locale === 'en'
            ? 'bg-[#173D2B] text-white'
            : 'text-[#171D18]/70 hover:text-[#173D2B]'
        }`}
      >
        EN
      </Link>
    </div>
  );
}
