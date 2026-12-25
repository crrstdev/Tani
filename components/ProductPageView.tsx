'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, MessageCircle, Minus, Plus } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { MEDIUM_RICE_PRODUCT } from '@/data/products';
import { getDictionary } from '@/data/translations';
import { getPagePath, formatReadableDate, type Locale } from '@/lib/i18n';
import { calculatePackagePrice, formatRupiah } from '@/lib/catalog';
import { buildWhatsAppInquiryMessage, buildWhatsAppUrl, type MalangRegion } from '@/lib/order';
import { SiteShell } from './SiteShell';
import { BreadcrumbBar } from './BreadcrumbBar';
import { ResponsivePicture } from './ResponsivePicture';

export function ProductPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const product = MEDIUM_RICE_PRODUCT;
  const weights = businessConfig.packagingWeightsKg;

  const [activeImage, setActiveImage] = useState<'main' | 'packaging'>('main');
  const [weightKg, setWeightKg] = useState<number>(weights[0] ?? 5);
  const [quantityBags, setQuantityBags] = useState<number>(1);
  const [region, setRegion] = useState<MalangRegion>('Kota Malang');

  const estimatedPerBag = calculatePackagePrice(product.pricePerKg, weightKg);
  const estimatedTotal = estimatedPerBag * quantityBags;

  const waMessage = buildWhatsAppInquiryMessage({
    productName: dict.products.productName,
    weightKg,
    quantityBags,
    pricePerKg: product.pricePerKg,
    priceType: product.priceType,
    region,
    locale,
  });
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    waMessage
  );

  return (
    <SiteShell
      locale={locale}
      activePage="products"
      idPath={getPagePath('id', 'products')}
      enPath={getPagePath('en', 'products')}
    >
      <BreadcrumbBar
        locale={locale}
        items={[{ label: dict.breadcrumbs.products }]}
      />

      {/* Page Header */}
      <section className="py-10 sm:py-14 bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              {dict.products.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {dict.products.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.products.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Single Product Showcase — Beras Medium ONLY */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Gallery Left */}
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F6F5EF] border border-[#171D18]/8">
                {activeImage === 'main' ? (
                  <ResponsivePicture
                    basePath={product.imageBase}
                    alt={
                      locale === 'en'
                        ? 'Clean raw medium rice grains in a ceramic bowl beside a wooden scoop'
                        : product.imageAlt
                    }
                    width={1200}
                    height={900}
                    priority
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ResponsivePicture
                    basePath={product.packagingImageBase}
                    alt={
                      locale === 'en'
                        ? 'Small natural woven sack filled with medium rice grains and wooden scoop'
                        : product.packagingImageAlt
                    }
                    width={1200}
                    height={900}
                    priority
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setActiveImage('main')}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-colors ${
                    activeImage === 'main'
                      ? 'border-[#4D8B43]'
                      : 'border-transparent hover:border-[#171D18]/20'
                  }`}
                >
                  <ResponsivePicture
                    basePath={product.imageBase}
                    alt={
                      locale === 'en'
                        ? 'Medium rice grains close-up'
                        : 'Tampilan bulir Beras Medium'
                    }
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage('packaging')}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-colors ${
                    activeImage === 'packaging'
                      ? 'border-[#4D8B43]'
                      : 'border-transparent hover:border-[#171D18]/20'
                  }`}
                >
                  <ResponsivePicture
                    basePath={product.packagingImageBase}
                    alt={
                      locale === 'en'
                        ? 'Reference medium rice packaging'
                        : 'Ilustrasi kemasan Beras Medium'
                    }
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>
            </div>

            {/* Product Details & Inquiry Module Right */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#171D18]/10 bg-[#FAFBF9] p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#4D8B43]">
                  {dict.products.categoryLabel} · {dict.home.malangKotaLabel} &amp;{' '}
                  {dict.home.malangKabLabel}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#171D18]">
                  {dict.products.productName}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
                  {dict.products.description}
                </p>

                {/* Honest Estimate Block */}
                <div className="mt-6 pt-5 border-t border-[#171D18]/10">
                  <p className="text-xs text-[#171D18]/60">
                    {dict.products.estimateLabel} ·{' '}
                    {formatReadableDate(product.priceUpdatedAt, locale)}
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#173D2B]">
                    {formatRupiah(product.pricePerKg)}
                    <span className="text-sm font-sans font-medium text-[#171D18]/65 ml-1">
                      {dict.products.perKgUnit}
                    </span>
                  </p>
                  <p className="mt-1.5 text-xs text-[#171D18]/65 leading-relaxed">
                    {dict.products.disclaimer}
                  </p>
                </div>

                {/* Weight Selector */}
                <div className="mt-6">
                  <label className="block text-sm font-semibold text-[#171D18]">
                    {dict.products.weightLabel}
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {weights.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWeightKg(w)}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold font-mono tabular-nums border transition-colors ${
                          weightKg === w
                            ? 'bg-[#173D2B] text-white border-[#173D2B]'
                            : 'bg-white text-[#171D18] border-[#171D18]/15 hover:border-[#4D8B43]'
                        }`}
                      >
                        {w} Kg
                      </button>
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-[#171D18]/55">
                    {dict.products.weightNote}
                  </p>
                </div>

                {/* Quantity & Region */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#171D18]">
                      {dict.products.qtyLabel}
                    </label>
                    <div className="mt-2 inline-flex items-center rounded-xl border border-[#171D18]/15 bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantityBags((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-10 h-10 inline-flex items-center justify-center text-[#171D18] hover:bg-[#F6F5EF] rounded-l-xl transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-mono tabular-nums font-semibold text-sm">
                        {quantityBags}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantityBags((q) => Math.min(100, q + 1))}
                        aria-label="Increase quantity"
                        className="w-10 h-10 inline-flex items-center justify-center text-[#171D18] hover:bg-[#F6F5EF] rounded-r-xl transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#171D18]">
                      {dict.products.regionLabel}
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRegion('Kota Malang')}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                          region === 'Kota Malang'
                            ? 'bg-[#EEF4EC] text-[#173D2B] border-[#4D8B43]'
                            : 'bg-white text-[#171D18]/75 border-[#171D18]/15'
                        }`}
                      >
                        {dict.products.regionCity}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRegion('Kabupaten Malang')}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                          region === 'Kabupaten Malang'
                            ? 'bg-[#EEF4EC] text-[#173D2B] border-[#4D8B43]'
                            : 'bg-white text-[#171D18]/75 border-[#171D18]/15'
                        }`}
                      >
                        {dict.products.regionRegency}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Estimated Package Summary */}
                <div className="mt-6 rounded-xl bg-white border border-[#171D18]/8 p-4 flex items-center justify-between gap-4">
                  <span className="text-sm text-[#171D18]/75">
                    {dict.products.packageEstimatePrefix} {quantityBags} × {weightKg} Kg
                  </span>
                  <span className="text-lg font-bold font-mono tabular-nums text-[#173D2B]">
                    {formatRupiah(estimatedTotal)}
                  </span>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{dict.products.askPriceBtn}</span>
                  </a>
                  <Link
                    href={getPagePath(locale, 'prices')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#173D2B]/25 text-[#173D2B] hover:bg-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{dict.products.seePricePageBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Pre-order Checklist */}
              <div className="mt-8">
                <h3 className="text-base font-bold text-[#171D18]">
                  {dict.products.notesTitle}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#171D18]/75">
                  {dict.products.notesItems.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#4D8B43] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-16 bg-[#F6F5EF] border-t border-[#171D18]/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18]">
            {dict.products.faqTitle}
          </h2>
          <div className="mt-6 space-y-4">
            {dict.products.faqItems.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-white border border-[#171D18]/8 p-5"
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
