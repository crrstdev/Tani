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

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.homeTitle,
  description: dict.meta.homeDescription,
  keywords: [
    'beras murah Malang',
    'toko beras murah Malang',
    'jual beras Malang',
    'toko beras Malang',
    'harga beras medium Malang',
    'beras medium Malang',
    'jual beras medium Malang',
    'supplier beras Malang',
    'harga beras hari ini Malang',
  ],
  alternates: buildPageAlternates('id', 'home'),
  openGraph: {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'home'),
    images: [
      {
        url: '/images/og-taniberas.png',
        width: 1200,
        height: 630,
        alt: dict.meta.ogAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    images: ['/images/og-taniberas.png'],
  },
};

export default function RootHomePage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildWebSiteSchema('id'),
    buildMediumRiceProductSchema('id'),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageView locale="id" />
    </>
  );
}
