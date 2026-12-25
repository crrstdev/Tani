import React from 'react';
import type { Metadata } from 'next';
import { ContactPageView } from '@/components/ContactPageView';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.contactTitle,
  description: dict.meta.contactDescription,
  alternates: buildPageAlternates('id', 'contact'),
  openGraph: {
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'contact'),
    images: [{ url: '/images/og-taniberas.png', width: 1200, height: 630, alt: dict.contact.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    images: ['/images/og-taniberas.png'],
  },
};

export default function IdContactPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.contact, url: buildPageUrl('id', 'contact') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPageView locale="id" />
    </>
  );
}
