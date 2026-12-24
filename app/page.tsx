import React from 'react';
import type { Metadata } from 'next';
import { TaniBerasApp } from '@/components/TaniBerasApp';
import { buildAlternates, SITE_URL } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildProductsSchema,
  buildSchemaGraph,
  buildWebSiteSchema,
} from '@/lib/seo';

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.homeTitle,
  description: dict.meta.homeDescription,
  keywords: [
    'jual beras Malang',
    'beras murah Malang',
    'toko beras Malang',
    'toko beras murah',
    'jual beras murah',
    'supplier beras Malang',
    'harga beras Malang',
    'beras berkualitas Malang',
    'toko beras terdekat Malang',
    'distributor beras Malang',
    'beras premium Malang',
    'jual beras 5 kg Malang',
    'jual beras 10 kg Malang',
    'beras medium Malang',
    'toko beras online Malang',
  ],
  alternates: buildAlternates('id'),
  openGraph: {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    type: 'website',
    locale: 'id_ID',
    siteName: 'TaniBeras.com',
    url: `${SITE_URL}/id`,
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

export default function HomePage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildWebSiteSchema('id'),
    buildProductsSchema('id'),
    buildFaqSchema('id'),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TaniBerasApp locale="id" />
    </>
  );
}
