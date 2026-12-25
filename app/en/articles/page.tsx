import React from 'react';
import type { Metadata } from 'next';
import { ArticlesIndexView } from '@/components/ArticlesViews';
import { buildPageAlternates, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

const dict = getDictionary('en');

export const metadata: Metadata = {
  title: dict.meta.articlesTitle,
  description: dict.meta.articlesDescription,
  alternates: buildPageAlternates('en', 'articles'),
  openGraph: {
    title: dict.meta.articlesTitle,
    description: dict.meta.articlesDescription,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('en', 'articles'),
    images: [{ url: '/images/og-taniberas-en.png', width: 1200, height: 630, alt: dict.articles.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.articlesTitle,
    description: dict.meta.articlesDescription,
    images: ['/images/og-taniberas-en.png'],
  },
};

export default function EnArticlesPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.articles, url: buildPageUrl('en', 'articles') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticlesIndexView locale="en" />
    </>
  );
}
