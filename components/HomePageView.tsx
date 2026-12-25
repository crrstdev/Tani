import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { getPagePath, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import { buildWhatsAppUrl } from '@/lib/order';
import { SiteShell } from './SiteShell';
import { ResponsivePicture } from './ResponsivePicture';

export function HomePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  return (
    <SiteShell
      locale={locale}
      activePage="home"
      idPath="/id"
      enPath="/en"
      onHero
    >
      {/* 1. Full-Bleed Indonesian Paddy Field Hero */}
      <section className="relative min-h-[620px] lg:min-h-[690px] flex items-center overflow-hidden bg-[#173D2B]">
        <div className="absolute inset-0 z-0">
          <ResponsivePicture
            basePath="/images/pertanian-padi-indonesia"
            alt={dict.home.heroImageAlt}
            width={1600}
            height={900}
            priority
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0F241A]/90 via-[#173D2B]/72 to-[#173D2B]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F241A]/80 via-transparent to-[#0F241A]/40"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-32 pb-20 lg:pt-36 lg:pb-24">
          <div className="max-w-2xl text-white">
            <p className="text-xs sm:text-sm font-semibold text-[#8BC34A] tracking-wide">
              {dict.home.eyebrow}
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,4.4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-balance">
              {dict.home.h1}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed max-w-xl">
              {dict.home.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={getPagePath(locale, 'products')}
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold whitespace-nowrap shrink-0 shadow-lg shadow-black/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
              >
                <span>{dict.home.primaryCta}</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#173D2B]">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{dict.home.secondaryCta}</span>
              </a>
            </div>

            <p className="mt-8 pt-6 border-t border-white/15 text-xs sm:text-sm text-white/85">
              {dict.home.scopeLine}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Single Product Focus — Beras Medium */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F6F5EF]">
                <ResponsivePicture
                  basePath="/images/beras-medium-malang"
                  alt={dict.home.focusImageAlt}
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
                {dict.home.focusEyebrow}
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance">
                {dict.home.focusTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
                {dict.home.focusDesc}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 pt-6 border-t border-[#171D18]/10">
                {dict.home.focusItems.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs text-[#171D18]/55">{item.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#173D2B]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={getPagePath(locale, 'products')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173D2B] hover:bg-[#1f5038] text-white text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.focusLinkProducts}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href={getPagePath(locale, 'prices')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#173D2B]/25 text-[#173D2B] hover:bg-[#F6F5EF] text-sm font-semibold transition-colors"
                >
                  <span>{dict.home.focusLinkPrices}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Navigation Gateway to Dedicated Pages */}
      <section className="py-16 sm:py-20 bg-[#F6F5EF] border-y border-[#171D18]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
              {dict.home.gatewayEyebrow}
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance">
              {dict.home.gatewayTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171D18]/72 leading-relaxed">
              {dict.home.gatewaySubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dict.home.gatewayCards.map((card, index) => (
              <Link
                key={card.pageKey}
                href={getPagePath(locale, card.pageKey)}
                className="group flex flex-col justify-between bg-white rounded-2xl p-6 border border-[#171D18]/8 hover:border-[#4D8B43]/45 hover:shadow-md transition-all"
              >
                <div>
                  <span className="text-xs font-mono tabular-nums text-[#4D8B43] font-semibold">
                    0{index + 1}.
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#171D18] group-hover:text-[#173D2B] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#171D18]/70 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] group-hover:text-[#4D8B43] transition-colors">
                  <span>{card.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Malang-Only Service Area Strip */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#173D2B] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
                {dict.home.malangEyebrow}
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                {dict.home.malangTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/82 leading-relaxed max-w-2xl">
                {dict.home.malangDesc}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex flex-wrap gap-3 text-sm font-medium">
                <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-white">
                  <MapPin className="w-4 h-4 text-[#8BC34A]" aria-hidden="true" />
                  <span>{dict.home.malangKotaLabel}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-white">
                  <MapPin className="w-4 h-4 text-[#8BC34A]" aria-hidden="true" />
                  <span>{dict.home.malangKabLabel}</span>
                </span>
              </div>
              <div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.home.malangCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
