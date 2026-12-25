import React from 'react';
import type { Metadata } from 'next';
import { HomePageView } from '@/components/HomePageView';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildMediumRiceProductSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
  buildWebSiteSchema,
} from '@/lib/seo';

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.homeTitle,
  description: dict.meta.homeDescription,
  keywords: [
    'medium rice Malang',
    'buy rice Malang Indonesia',
    'rice store Malang',
    'rice supplier Malang',
    'medium rice prices Malang',
  ],
  alternates: buildPageAlternates('en', 'home'),
  openGraph: {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'home'),
    images: [{ url: '/images/og-taniberas-en.png', width: 1200, height: 630, alt: dict.meta.ogAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    images: ['/images/og-taniberas-en.png'],
  },
};

export default function EnHomePage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildWebSiteSchema('en'),
    buildMediumRiceProductSchema('en'),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageView locale="en" />
    </>
  );
}
