import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { getDictionary } from '@/data/translations';
import { getPagePath, type Locale } from '@/lib/i18n';
import { buildWhatsAppUrl } from '@/lib/order';
import { SiteShell } from './SiteShell';
import { BreadcrumbBar } from './BreadcrumbBar';
import { ResponsivePicture } from './ResponsivePicture';

export function AboutPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  return (
    <SiteShell
      locale={locale}
      activePage="about"
      idPath={getPagePath('id', 'about')}
      enPath={getPagePath('en', 'about')}
    >
      <BreadcrumbBar
        locale={locale}
        items={[{ label: dict.breadcrumbs.about }]}
      />

      <section className="py-10 sm:py-14 bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              {dict.about.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {dict.about.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.about.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              {dict.about.sections.map((section) => (
                <article key={section.title}>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#171D18]">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F6F5EF] border border-[#171D18]/8">
                <ResponsivePicture
                  basePath="/images/harga-beras-medium-malang"
                  alt={dict.about.imageAlt}
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F6F5EF] border-y border-[#171D18]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18]">
            {dict.about.principlesTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.about.principles.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#171D18]/8 p-6"
              >
                <span className="text-xs font-mono tabular-nums font-semibold text-[#4D8B43]">
                  0{i + 1}.
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#171D18]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#171D18]/72 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18] text-balance">
            {dict.about.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#171D18]/72 leading-relaxed max-w-2xl mx-auto">
            {dict.about.ctaDesc}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{dict.about.ctaBtn}</span>
            </a>
            <Link
              href={getPagePath(locale, 'prices')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#173D2B]/25 text-[#173D2B] hover:bg-[#F6F5EF] text-sm font-semibold transition-colors"
            >
              <span>{dict.about.ctaPrices}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
