'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { getPagePath } from '@/lib/i18n';
import { buildWhatsAppUrl } from '@/lib/order';
import { TaniBerasLogo } from './TaniBerasLogo';
import { useLocaleContext } from './LocaleContext';

export function Footer() {
  const { locale, dict, idPath, enPath } = useLocaleContext();
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  return (
    <footer className="bg-[#173D2B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Link
              href={getPagePath(locale, 'home')}
              aria-label={dict.nav.brandHomeAria}
            >
              <TaniBerasLogo variant="light" />
            </Link>
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              {dict.footer.summary}
            </p>
            <div className="mt-5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.footer.askWaBtn}</span>
              </a>
            </div>
            <div className="mt-5 flex items-center gap-4 text-xs text-white/75">
              <Link
                href={idPath}
                hrefLang="id-ID"
                className={`hover:text-[#8BC34A] transition-colors underline underline-offset-4 ${
                  locale === 'id' ? 'text-[#8BC34A] font-semibold' : ''
                }`}
              >
                Bahasa Indonesia
              </Link>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <Link
                href={enPath}
                hrefLang="en"
                className={`hover:text-[#8BC34A] transition-colors underline underline-offset-4 ${
                  locale === 'en' ? 'text-[#8BC34A] font-semibold' : ''
                }`}
              >
                English
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.pagesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href={getPagePath(locale, 'home')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href={getPagePath(locale, 'about')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={getPagePath(locale, 'products')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.products}
                </Link>
              </li>
              <li>
                <Link
                  href={getPagePath(locale, 'prices')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.prices}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.infoTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href={getPagePath(locale, 'agriculture')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.agriculture}
                </Link>
              </li>
              <li>
                <Link
                  href={getPagePath(locale, 'articles')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.articles}
                </Link>
              </li>
              <li>
                <Link
                  href={getPagePath(locale, 'contact')}
                  className="hover:text-[#8BC34A] transition-colors"
                >
                  {dict.nav.contact}
                </Link>
              </li>
              <li className="text-xs text-white/60 pt-1">
                {dict.footer.disclaimerShort}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8BC34A] transition-colors font-mono tabular-nums font-semibold text-white"
                >
                  WhatsApp: {businessConfig.whatsapp.localNumber}
                </a>
              </li>
              <li>{businessConfig.serviceArea.shortLocation}</li>
              <li className="text-xs text-white/70">
                {dict.footer.servesLabel}{' '}
                {businessConfig.serviceArea.coverageAreas.join(' & ')}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} TaniBeras.com.{' '}
            {dict.footer.rightsText}
          </p>
          <p>{dict.footer.malangOnlyFooter}</p>
        </div>
      </div>
    </footer>
  );
}
