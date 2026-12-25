'use client';

import React from 'react';
import { type PageKey, type Locale } from '@/lib/i18n';
import { LocaleProvider } from './LocaleContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { BackToTop } from './BackToTop';

interface SiteShellProps {
  locale: Locale;
  activePage: PageKey;
  idPath: string;
  enPath: string;
  onHero?: boolean;
  children: React.ReactNode;
}

export function SiteShell({
  locale,
  activePage,
  idPath,
  enPath,
  onHero = false,
  children,
}: SiteShellProps) {
  return (
    <LocaleProvider locale={locale} idPath={idPath} enPath={enPath}>
      <div className="min-h-screen flex flex-col bg-white text-[#171D18]">
        <Navbar activePage={activePage} onHero={onHero} />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <FloatingWhatsApp />
      </div>
    </LocaleProvider>
  );
}
