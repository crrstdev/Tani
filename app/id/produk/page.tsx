import React from 'react';
import type { Metadata } from 'next';
import { ProductPageView } from '@/components/ProductPageView';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMediumRiceProductSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.productsTitle,
  description: dict.meta.productsDescription,
  keywords: [
    'jual beras medium Malang',
    'beras medium Malang',
    'toko beras Malang',
    'beras murah Malang',
    'supplier beras medium Malang',
  ],
  alternates: buildPageAlternates('id', 'products'),
  openGraph: {
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'products'),
    images: [{ url: '/images/beras-medium-malang.jpg', width: 1200, height: 900, alt: dict.products.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    images: ['/images/beras-medium-malang.jpg'],
  },
};

export default function IdProductsPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildMediumRiceProductSchema('id'),
    buildFaqSchema(dict.products.faqItems),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.products, url: buildPageUrl('id', 'products') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductPageView locale="id" />
    </>
  );
}
