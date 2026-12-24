'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building2,
  MapPin,
  Package,
  Store,
} from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { buildWhatsAppUrl } from '@/lib/order';
import { useLocaleContext } from './LocaleContext';

const CARD_ICONS = [Store, MapPin, Building2, Package];

export function LocalSeoSection() {
  const { locale, dict } = useLocaleContext();
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.orderGreeting
  );

  return (
    <section
      id="toko-beras-malang"
      aria-labelledby="local-seo-heading"
      className="py-16 sm:py-20 bg-white border-t border-[#171D18]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#4D8B43]">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.localSeo.eyebrow}</span>
            </span>
            <h2
              id="local-seo-heading"
              className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
            >
              {dict.localSeo.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
              {dict.localSeo.description}
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2 rounded-full bg-[#F6F5EF] border border-[#171D18]/10 text-xs font-semibold text-[#173D2B] whitespace-nowrap">
            <span>{dict.localSeo.deliveryOnlyTag}</span>
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {dict.localSeo.cards.map((card, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length] ?? Store;
            const href =
              card.linkType === 'products'
                ? `/${locale}/produk`
                : card.linkType === 'articles'
                  ? `/${locale}/artikel`
                  : waUrl;

            const isExternal = card.linkType === 'whatsapp';

            return (
              <article
                key={card.id}
                className="rounded-2xl bg-[#F6F5EF] border border-[#171D18]/8 p-6 flex flex-col justify-between gap-4 hover:border-[#4D8B43]/35 transition-colors"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#173D2B] text-[#8BC34A]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#171D18]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#171D18]/75 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-2">
                  {isExternal ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors"
                    >
                      <span>{card.linkLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors"
                    >
                      {card.linkType === 'articles' && (
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{card.linkLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
