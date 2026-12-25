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

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.contactTitle,
  description: dict.meta.contactDescription,
  alternates: buildPageAlternates('en', 'contact'),
  openGraph: {
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'contact'),
    images: [{ url: '/images/og-taniberas-en.png', width: 1200, height: 630, alt: dict.contact.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
    images: ['/images/og-taniberas-en.png'],
  },
};

export default function EnContactPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.contact, url: buildPageUrl('en', 'contact') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPageView locale="en" />
    </>
  );
}
