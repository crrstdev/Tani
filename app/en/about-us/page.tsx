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

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.aboutTitle,
  description: dict.meta.aboutDescription,
  alternates: buildPageAlternates('en', 'about'),
  openGraph: {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'about'),
    images: [{ url: '/images/og-taniberas-en.png', width: 1200, height: 630, alt: dict.meta.ogAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    images: ['/images/og-taniberas-en.png'],
  },
};

export default function EnAboutPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.about, url: buildPageUrl('en', 'about') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageView locale="en" />
    </>
  );
}
