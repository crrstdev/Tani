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

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.productsTitle,
  description: dict.meta.productsDescription,
  alternates: buildPageAlternates('en', 'products'),
  openGraph: {
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'products'),
    images: [{ url: '/images/beras-medium-malang.jpg', width: 1200, height: 900, alt: dict.products.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
    images: ['/images/beras-medium-malang.jpg'],
  },
};

export default function EnProductsPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildMediumRiceProductSchema('en'),
    buildFaqSchema(dict.products.faqItems),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.products, url: buildPageUrl('en', 'products') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductPageView locale="en" />
    </>
  );
}
