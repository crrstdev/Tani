'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { MEDIUM_RICE_PRODUCT } from '@/data/products';
import { getDictionary } from '@/data/translations';
import { formatReadableDate, getPagePath, type Locale } from '@/lib/i18n';
import { calculatePackagePrice, formatRupiah } from '@/lib/catalog';
import { buildWhatsAppUrl } from '@/lib/order';
import { SiteShell } from './SiteShell';
import { BreadcrumbBar } from './BreadcrumbBar';
import { ResponsivePicture } from './ResponsivePicture';

export function PricesPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const product = MEDIUM_RICE_PRODUCT;
  const presetWeights = [1, ...businessConfig.packagingWeightsKg];

  const [selectedWeight, setSelectedWeight] = useState<number>(
    businessConfig.packagingWeightsKg[0] ?? 5
  );
  const [customInput, setCustomInput] = useState<string>('');

  const effectiveWeight =
    customInput.trim() !== '' && Number(customInput) > 0
      ? Math.min(500, Math.round(Number(customInput)))
      : selectedWeight;

  const estimatedTotal = calculatePackagePrice(product.pricePerKg, effectiveWeight);

  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    locale === 'en'
      ? `Hello TaniBeras, I would like to ask the latest price of Medium Rice for ${effectiveWeight} kg in the Malang area.`
      : `Halo TaniBeras, saya ingin menanyakan harga terbaru Beras Medium hari ini untuk kebutuhan ${effectiveWeight} kg di wilayah Malang.`
  );

  return (
    <SiteShell
      locale={locale}
      activePage="prices"
      idPath={getPagePath('id', 'prices')}
      enPath={getPagePath('en', 'prices')}
    >
      <BreadcrumbBar
        locale={locale}
        items={[{ label: dict.breadcrumbs.prices }]}
      />

      {/* Page Header */}
      <section className="py-10 sm:py-14 bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              {dict.prices.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {dict.prices.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.prices.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Main Price Reference & Calculator */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Reference Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#171D18]/10 bg-[#FAFBF9] overflow-hidden">
                <div className="aspect-[16/9] bg-[#F6F5EF]">
                  <ResponsivePicture
                    basePath="/images/harga-beras-medium-malang"
                    alt={
                      locale === 'en'
                        ? 'Small natural sack of medium rice with wooden scoop for Malang price reference'
                        : 'Ilustrasi karung beras medium dengan takaran kayu sebagai referensi harga beras Malang'
                    }
                    width={1200}
                    height={675}
                    priority
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#171D18]/65">
                    <span className="font-semibold text-[#4D8B43]">
                      {dict.prices.cardLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {dict.prices.updatedLabel}:{' '}
                        {formatReadableDate(businessConfig.priceUpdatedAt, locale)}
                      </span>
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#171D18]/70">
                    {dict.prices.perKgLabel}
                  </p>
                  <p className="mt-1 text-4xl sm:text-5xl font-bold font-mono tabular-nums text-[#173D2B]">
                    {formatRupiah(product.pricePerKg)}
                    <span className="text-base font-sans font-medium text-[#171D18]/60 ml-1.5">
                      / kg
                    </span>
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#7B5A12]">
                    {dict.prices.estimateBadge}
                  </p>

                  {/* Quick Package Table */}
                  <div className="mt-6 pt-6 border-t border-[#171D18]/10">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {presetWeights.map((w) => (
                        <div
                          key={w}
                          className="rounded-xl bg-white border border-[#171D18]/8 p-4"
                        >
                          <p className="text-xs text-[#171D18]/60">
                            {w} Kg {locale === 'en' ? '(estimate)' : '(estimasi)'}
                          </p>
                          <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#173D2B]">
                            {formatRupiah(
                              calculatePackagePrice(product.pricePerKg, w)
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mandatory Disclaimer */}
              <div className="rounded-2xl bg-[#F6F5EF] border border-[#171D18]/10 p-6">
                <h2 className="text-sm font-bold text-[#171D18]">
                  {dict.prices.disclaimerTitle}
                </h2>
                <p className="mt-2 text-sm text-[#171D18]/75 leading-relaxed">
                  {dict.prices.disclaimerBody}
                </p>
              </div>
            </div>

            {/* Interactive Package Calculator */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#173D2B]/15 bg-[#173D2B] text-white p-6 sm:p-8 lg:sticky lg:top-28">
                <h2 className="text-xl font-bold">{dict.prices.calcTitle}</h2>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  {dict.prices.calcSubtitle}
                </p>

                <div className="mt-6">
                  <label className="block text-xs font-semibold text-[#C9F09F]">
                    {dict.prices.weightSelectLabel}
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {presetWeights.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => {
                          setSelectedWeight(w);
                          setCustomInput('');
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold font-mono tabular-nums transition-colors ${
                          customInput.trim() === '' && selectedWeight === w
                            ? 'bg-[#8BC34A] text-[#0F241A]'
                            : 'bg-white/12 text-white hover:bg-white/20'
                        }`}
                      >
                        {w} Kg
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="custom-weight-kg"
                    className="block text-xs font-semibold text-[#C9F09F]"
                  >
                    {dict.prices.customWeightLabel}
                  </label>
                  <input
                    id="custom-weight-kg"
                    type="number"
                    min={1}
                    max={500}
                    inputMode="numeric"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder={locale === 'en' ? 'e.g. 25' : 'Contoh: 25'}
                    className="mt-2 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/45 font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8BC34A]"
                  />
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <p className="text-xs text-white/75">
                    {dict.prices.resultLabel} ({effectiveWeight} Kg)
                  </p>
                  <p className="mt-1 text-3xl font-bold font-mono tabular-nums text-white">
                    {formatRupiah(estimatedTotal)}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.prices.askLatestBtn}</span>
                </a>

                <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-4 text-xs">
                  <Link
                    href={getPagePath(locale, 'products')}
                    className="text-[#C9F09F] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{dict.nav.products}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={getPagePath(locale, 'articles')}
                    className="text-[#C9F09F] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{dict.nav.articles}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factors Affecting Prices */}
      <section className="py-14 sm:py-16 bg-[#F6F5EF] border-y border-[#171D18]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18]">
              {dict.prices.factorsTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171D18]/72 leading-relaxed">
              {dict.prices.factorsIntro}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {dict.prices.factors.map((factor, i) => (
              <div
                key={factor.title}
                className="rounded-2xl bg-white border border-[#171D18]/8 p-6"
              >
                <span className="text-xs font-mono tabular-nums font-semibold text-[#4D8B43]">
                  0{i + 1}.
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-[#171D18]">
                  {factor.title}
                </h3>
                <p className="mt-2 text-sm text-[#171D18]/72 leading-relaxed">
                  {factor.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18]">
            {dict.prices.faqTitle}
          </h2>
          <div className="mt-6 space-y-4">
            {dict.prices.faqItems.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-[#FAFBF9] border border-[#171D18]/8 p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-sm sm:text-base text-[#171D18] flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-[#4D8B43] font-bold text-lg leading-none shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-[#171D18]/72 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
