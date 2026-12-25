import React from 'react';
import type { Metadata } from 'next';
import { AboutPageView } from '@/components/AboutPageView';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.aboutTitle,
  description: dict.meta.aboutDescription,
  alternates: buildPageAlternates('id', 'about'),
  openGraph: {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'about'),
    images: [{ url: '/images/og-taniberas.png', width: 1200, height: 630, alt: dict.meta.ogAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    images: ['/images/og-taniberas.png'],
  },
};

export default function IdAboutPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.about, url: buildPageUrl('id', 'about') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageView locale="id" />
    </>
  );
}
