import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getDictionary } from '@/data/translations';
import { getPagePath, type Locale } from '@/lib/i18n';
import { SiteShell } from './SiteShell';
import { BreadcrumbBar } from './BreadcrumbBar';
import { ResponsivePicture } from './ResponsivePicture';

export function AgriculturePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <SiteShell
      locale={locale}
      activePage="agriculture"
      idPath={getPagePath('id', 'agriculture')}
      enPath={getPagePath('en', 'agriculture')}
    >
      <BreadcrumbBar
        locale={locale}
        items={[{ label: dict.breadcrumbs.agriculture }]}
      />

      <section className="py-10 sm:py-14 bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              {dict.agriculture.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {dict.agriculture.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.agriculture.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Educational Stages */}
      <div className="divide-y divide-[#171D18]/8 bg-white">
        {dict.agriculture.sections.map((section, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <section key={section.id} id={section.id} className="py-14 sm:py-18">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F6F5EF] border border-[#171D18]/8">
                      <ResponsivePicture
                        basePath={section.imageBase}
                        alt={section.imageAlt}
                        width={1200}
                        height={900}
                        priority={idx === 0}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
                      {section.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#171D18] text-balance">
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4 text-sm sm:text-base text-[#171D18]/75 leading-relaxed">
                      {section.paragraphs.map((p) => (
                        <p key={p.slice(0, 32)}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Rice Quality Checklist */}
      <section className="py-14 sm:py-16 bg-[#F6F5EF] border-y border-[#171D18]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18]">
              {dict.agriculture.qualityTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171D18]/72 leading-relaxed">
              {dict.agriculture.qualityIntro}
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {dict.agriculture.qualityChecklist.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#171D18]/8 p-5"
              >
                <Check className="w-5 h-5 text-[#4D8B43]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-bold text-[#171D18]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#171D18]/72 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Linking CTA */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#171D18]">
            {dict.agriculture.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#171D18]/72">
            {dict.agriculture.ctaDesc}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={getPagePath(locale, 'products')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#173D2B] hover:bg-[#1f5038] text-white text-sm font-semibold transition-colors"
            >
              <span>{dict.agriculture.ctaProducts}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href={getPagePath(locale, 'articles')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#173D2B]/25 text-[#173D2B] hover:bg-[#F6F5EF] text-sm font-semibold transition-colors"
            >
              <span>{dict.agriculture.ctaArticles}</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
