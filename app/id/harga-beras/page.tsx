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

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.pricesTitle,
  description: dict.meta.pricesDescription,
  keywords: [
    'harga beras medium Malang',
    'harga beras hari ini Malang',
    'harga beras Malang',
    'beras murah Malang',
    'estimasi harga beras medium',
  ],
  alternates: buildPageAlternates('id', 'prices'),
  openGraph: {
    title: dict.meta.pricesTitle,
    description: dict.meta.pricesDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'prices'),
    images: [{ url: '/images/og-taniberas.png', width: 1200, height: 630, alt: dict.prices.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.pricesTitle,
    description: dict.meta.pricesDescription,
    images: ['/images/og-taniberas.png'],
  },
};

export default function IdPricesPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildFaqSchema(dict.prices.faqItems),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.prices, url: buildPageUrl('id', 'prices') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricesPageView locale="id" />
    </>
  );
}
