import React from 'react';
import type { Metadata } from 'next';
import { AgriculturePageView } from '@/components/AgriculturePageView';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.agricultureTitle,
  description: dict.meta.agricultureDescription,
  alternates: buildPageAlternates('en', 'agriculture'),
  openGraph: {
    title: dict.meta.agricultureTitle,
    description: dict.meta.agricultureDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'agriculture'),
    images: [{ url: '/images/og-taniberas-en.png', width: 1200, height: 630, alt: dict.agriculture.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.agricultureTitle,
    description: dict.meta.agricultureDescription,
    images: ['/images/og-taniberas-en.png'],
  },
};

export default function EnAgriculturePage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.agriculture, url: buildPageUrl('en', 'agriculture') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AgriculturePageView locale="en" />
    </>
  );
}
