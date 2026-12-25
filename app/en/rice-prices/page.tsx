import React from 'react';
import type { Metadata } from 'next';
import { PricesPageView } from '@/components/PricesPageView';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.pricesTitle,
  description: dict.meta.pricesDescription,
  alternates: buildPageAlternates('en', 'prices'),
  openGraph: {
    title: dict.meta.pricesTitle,
    description: dict.meta.pricesDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'prices'),
    images: [{ url: '/images/og-taniberas-en.png', width: 1200, height: 630, alt: dict.prices.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.pricesTitle,
    description: dict.meta.pricesDescription,
    images: ['/images/og-taniberas-en.png'],
  },
};

export default function EnPricesPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildFaqSchema(dict.prices.faqItems),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.prices, url: buildPageUrl('en', 'prices') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricesPageView locale="en" />
    </>
  );
}
