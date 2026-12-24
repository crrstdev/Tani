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
  const { locale, dict, idPath, enPath } = useLocaleContext();

  const handleClick = (next: Locale) => {
    saveLocalePreference(next);
    onSelect?.();
  };

  if (variant === 'mobile') {
    return (
      <div
        role="group"
        aria-label={dict.nav.languageLabel}
        className="mt-2 pt-3 border-t border-[#171D18]/10 flex items-center justify-between gap-3 px-2"
      >
        <span className="text-xs font-semibold text-[#171D18]/65">
          {dict.nav.languageLabel}
        </span>
        <div className="inline-flex items-center rounded-full bg-[#F6F5EF] p-1 border border-[#171D18]/10">
          <Link
            href={idPath}
            hrefLang="id-ID"
            onClick={() => handleClick('id')}
            aria-current={locale === 'id' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              locale === 'id'
                ? 'bg-[#173D2B] text-white shadow-sm'
                : 'text-[#171D18]/75 hover:text-[#173D2B]'
            }`}
          >
            <span aria-hidden="true">🇮🇩</span>
            <span>ID</span>
          </Link>
          <Link
            href={enPath}
            hrefLang="en"
            onClick={() => handleClick('en')}
            aria-current={locale === 'en' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              locale === 'en'
                ? 'bg-[#173D2B] text-white shadow-sm'
                : 'text-[#171D18]/75 hover:text-[#173D2B]'
            }`}
          >
            <span aria-hidden="true">🇬🇧</span>
            <span>EN</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={dict.nav.languageLabel}
      className="hidden sm:inline-flex items-center rounded-full bg-[#F6F5EF] p-0.5 border border-[#171D18]/12 shrink-0"
    >
      <Link
        href={idPath}
        hrefLang="id-ID"
        onClick={() => handleClick('id')}
        aria-current={locale === 'id' ? 'page' : undefined}
        title="Bahasa Indonesia"
        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
          locale === 'id'
            ? 'bg-[#173D2B] text-white shadow-sm'
            : 'text-[#171D18]/70 hover:text-[#173D2B]'
        }`}
      >
        <span aria-hidden="true" className="text-[13px] leading-none">
          🇮🇩
        </span>
        <span>ID</span>
      </Link>
      <Link
        href={enPath}
        hrefLang="en"
        onClick={() => handleClick('en')}
        aria-current={locale === 'en' ? 'page' : undefined}
        title="English"
        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] ${
          locale === 'en'
            ? 'bg-[#173D2B] text-white shadow-sm'
            : 'text-[#171D18]/70 hover:text-[#173D2B]'
        }`}
      >
        <span aria-hidden="true" className="text-[13px] leading-none">
          🇬🇧
        </span>
        <span>EN</span>
      </Link>
    </div>
  );
}
