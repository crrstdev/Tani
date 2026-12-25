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

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.agricultureTitle,
  description: dict.meta.agricultureDescription,
  alternates: buildPageAlternates('id', 'agriculture'),
  openGraph: {
    title: dict.meta.agricultureTitle,
    description: dict.meta.agricultureDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'agriculture'),
    images: [{ url: '/images/og-taniberas.png', width: 1200, height: 630, alt: dict.agriculture.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.agricultureTitle,
    description: dict.meta.agricultureDescription,
    images: ['/images/og-taniberas.png'],
  },
};

export default function IdAgriculturePage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.agriculture, url: buildPageUrl('id', 'agriculture') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AgriculturePageView locale="id" />
    </>
  );
}
