import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticlesIndexView } from '@/components/SubpageViews';
import {
  buildAlternates,
  buildLocaleUrl,
  isValidLocale,
  LOCALES,
} from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import { getArticlesForLocale } from '@/data/blog';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const dict = getDictionary(lang);
  const ogImage =
    lang === 'en' ? '/images/og-taniberas-en.png' : '/images/og-taniberas.png';

  return {
    title: dict.meta.articlesTitle,
    description: dict.meta.articlesDescription,
    alternates: buildAlternates(lang, 'artikel'),
    openGraph: {
      title: dict.meta.articlesTitle,
      description: dict.meta.articlesDescription,
      type: 'website',
      locale: lang === 'id' ? 'id_ID' : 'en_US',
      siteName: 'TaniBeras.com',
      url: buildLocaleUrl(lang, 'artikel'),
      images: [{ url: ogImage, width: 1200, height: 630, alt: dict.meta.ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.articlesTitle,
      description: dict.meta.articlesDescription,
      images: [ogImage],
    },
  };
}

export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const articles = getArticlesForLocale(lang);

  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema(lang),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildLocaleUrl(lang) },
      { name: dict.breadcrumbs.articles, url: buildLocaleUrl(lang, 'artikel') },
    ]),
    ...articles.map((article) => buildArticleSchema(article, lang)),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticlesIndexView locale={lang} />
    </>
  );
}
