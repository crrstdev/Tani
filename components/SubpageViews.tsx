'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import { SiteShell } from './SiteShell';
import { ProductCatalog } from './ProductCatalog';
import { LocalSeoSection } from './LocalSeoSection';
import { AboutSection } from './AboutSection';
import { WhyChooseSection } from './WhyChooseSection';
import { FarmingProcess } from './FarmingProcess';
import { ServingMalangSection } from './ServingMalangSection';
import { ContactSection } from './ContactSection';
import { ArticlesSection } from './ArticlesSection';
import { FaqSection } from './FaqSection';

function BreadcrumbBar({
  locale,
  currentLabel,
}: {
  locale: Locale;
  currentLabel: string;
}) {
  const dict = getDictionary(locale);
  return (
    <div className="pt-28 sm:pt-32 pb-2 bg-[#F6F5EF] border-b border-[#171D18]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#171D18]/65">
          <Link href={`/${locale}`} className="hover:text-[#173D2B] font-medium transition-colors">
            {dict.breadcrumbs.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#171D18]/35" aria-hidden="true" />
          <span className="font-semibold text-[#173D2B]">{currentLabel}</span>
        </nav>
      </div>
    </div>
  );
}

export function ProductsPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <SiteShell locale={locale} idPath="/id/produk" enPath="/en/produk">
      {({ openOrderModal }) => (
        <>
          <BreadcrumbBar locale={locale} currentLabel={dict.breadcrumbs.products} />
          <ProductCatalog
            onSelectProductForOrder={openOrderModal}
            showPageLink={false}
            headingAs="h1"
          />
          <LocalSeoSection />
          <FaqSection />
        </>
      )}
    </SiteShell>
  );
}

export function AboutPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <SiteShell
      locale={locale}
      idPath="/id/tentang-kami"
      enPath="/en/tentang-kami"
    >
      {({ openOrderModal }) => (
        <>
          <BreadcrumbBar locale={locale} currentLabel={dict.breadcrumbs.about} />
          <section className="py-12 sm:py-16 bg-[#173D2B] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
                  {dict.about.eyebrow}
                </p>
                <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                  {dict.about.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                  {dict.about.lead}
                </p>
              </div>
            </div>
          </section>
          <AboutSection onOpenOrderModal={() => openOrderModal(null)} />
          <WhyChooseSection />
          <FarmingProcess />
          <ServingMalangSection onOpenOrderModal={() => openOrderModal(null)} />
        </>
      )}
    </SiteShell>
  );
}

export function ContactPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <SiteShell locale={locale} idPath="/id/kontak" enPath="/en/kontak">
      {({ openOrderModal }) => (
        <>
          <BreadcrumbBar locale={locale} currentLabel={dict.breadcrumbs.contact} />
          <section className="py-12 sm:py-16 bg-[#173D2B] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
                {dict.contact.eyebrow}
              </p>
              <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                {dict.contact.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                {dict.contact.subtitle}
              </p>
            </div>
          </section>
          <ServingMalangSection onOpenOrderModal={() => openOrderModal(null)} />
          <ContactSection onOpenOrderModal={() => openOrderModal(null)} />
          <FaqSection />
        </>
      )}
    </SiteShell>
  );
}

export function ArticlesIndexView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <SiteShell locale={locale} idPath="/id/artikel" enPath="/en/artikel">
      {() => (
        <>
          <BreadcrumbBar locale={locale} currentLabel={dict.breadcrumbs.articles} />
          <section className="py-12 sm:py-16 bg-[#173D2B] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
                {dict.articles.eyebrow}
              </p>
              <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                {dict.articles.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                {dict.articles.subtitle}
              </p>
            </div>
          </section>
          <ArticlesSection showViewAll={false} />
          <LocalSeoSection />
        </>
      )}
    </SiteShell>
  );
}
