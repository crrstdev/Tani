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

const dict = getDictionary('id');

export const metadata: Metadata = {
  title: dict.meta.articlesTitle,
  description: dict.meta.articlesDescription,
  alternates: buildPageAlternates('id', 'articles'),
  openGraph: {
    title: dict.meta.articlesTitle,
    description: dict.meta.articlesDescription,
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'TaniBeras.com',
    url: buildPageUrl('id', 'articles'),
    images: [{ url: '/images/og-taniberas.png', width: 1200, height: 630, alt: dict.articles.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: dict.meta.articlesTitle,
    description: dict.meta.articlesDescription,
    images: ['/images/og-taniberas.png'],
  },
};

export default function IdArticlesPage() {
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.articles, url: buildPageUrl('id', 'articles') },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticlesIndexView locale="id" />
    </>
  );
}
