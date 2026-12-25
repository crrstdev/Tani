'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { getPagePath, type PageKey } from '@/lib/i18n';
import { businessConfig } from '@/businessConfig';
import { buildWhatsAppUrl } from '@/lib/order';
import { TaniBerasLogo } from './TaniBerasLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLocaleContext } from './LocaleContext';

interface NavbarProps {
  activePage: PageKey;
  onHero?: boolean;
}

export function Navbar({ activePage, onHero = false }: NavbarProps) {
  const { locale, dict } = useLocaleContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems: { key: PageKey; label: string }[] = [
    { key: 'home', label: dict.nav.home },
    { key: 'about', label: dict.nav.about },
    { key: 'products', label: dict.nav.products },
    { key: 'prices', label: dict.nav.prices },
    { key: 'agriculture', label: dict.nav.agriculture },
    { key: 'articles', label: dict.nav.articles },
    { key: 'contact', label: dict.nav.contact },
  ];

  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const capsuleStyle =
    onHero && !scrolled
      ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-black/15 border border-white/60'
      : 'bg-white/96 backdrop-blur-md shadow-md shadow-[#171D18]/8 border border-[#171D18]/8';

  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-3 sm:pt-4 px-3 sm:px-6 transition-all duration-200">
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex items-center justify-between gap-2 lg:gap-4 rounded-full px-4 sm:px-5 py-2 transition-all duration-200 ${capsuleStyle}`}
        >
          {/* Brand Logo */}
          <Link
            href={getPagePath(locale, 'home')}
            aria-label={dict.nav.brandHomeAria}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded-full shrink-0"
          >
            <TaniBerasLogo variant="dark" />
          </Link>

          {/* Desktop Navigation — Every item routes to its own dedicated page */}
          <nav
            aria-label={dict.nav.mainNavAria}
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#171D18]/80"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.key;
              return (
                <Link
                  key={item.key}
                  href={getPagePath(locale, item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded ${
                    isActive
                      ? 'text-[#173D2B] font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#4D8B43]'
                      : 'hover:text-[#173D2B] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#4D8B43] after:transition-all hover:after:w-full'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Primary WhatsApp CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher variant="desktop" />

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-xs xl:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]"
            >
              <span>{dict.nav.orderCta}</span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-[#173D2B]">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? dict.nav.closeMenuAria : dict.nav.openMenuAria
              }
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#171D18] hover:bg-[#F6F5EF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label={dict.nav.mobileNavAria}
            className="lg:hidden mt-2 rounded-2xl bg-white/98 backdrop-blur-md border border-[#171D18]/10 shadow-xl p-4"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activePage === item.key;
                return (
                  <Link
                    key={item.key}
                    href={getPagePath(locale, item.key)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                      isActive
                        ? 'bg-[#EEF4EC] text-[#173D2B] font-semibold'
                        : 'font-medium text-[#171D18] hover:bg-[#F6F5EF] hover:text-[#173D2B]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-[#171D18]/8">
                <LanguageSwitcher
                  variant="mobile"
                  onSelect={() => setMobileOpen(false)}
                />
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
              >
                <span>{dict.nav.orderCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
