import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleDetailView } from '@/components/ArticleDetailView';
import { BLOG_ARTICLES, getArticleBySlug } from '@/data/blog';
import {
  buildAlternates,
  buildLocaleUrl,
  isValidLocale,
} from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const record of BLOG_ARTICLES) {
    params.push({ lang: 'id', slug: record.idContent.slug });
    params.push({ lang: 'en', slug: record.enContent.slug });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const article = getArticleBySlug(lang, slug);
  if (!article) return {};

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: buildAlternates(
      lang,
      `artikel/${article.idSlug}`,
      `artikel/${article.enSlug}`
    ),
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      locale: lang === 'id' ? 'id_ID' : 'en_US',
      siteName: 'TaniBeras.com',
      url: buildLocaleUrl(lang, `artikel/${article.slug}`),
      images: [
        {
          url: article.image,
          width: 1200,
          height: 675,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.image],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const article = getArticleBySlug(lang, slug);
  if (!article) notFound();

  const dict = getDictionary(lang);
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema(lang),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildLocaleUrl(lang) },
      { name: dict.breadcrumbs.articles, url: buildLocaleUrl(lang, 'artikel') },
      {
        name: article.title,
        url: buildLocaleUrl(lang, `artikel/${article.slug}`),
      },
    ]),
    buildArticleSchema(article, lang),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailView locale={lang} article={article} />
    </>
  );
}
