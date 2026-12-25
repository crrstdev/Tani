import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleDetailView } from '@/components/ArticlesViews';
import { BLOG_ARTICLES, getArticleBySlug } from '@/data/blog';
import { buildAlternates, buildLocaleUrl, buildPageUrl } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildSchemaGraph,
} from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.idContent.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug, 'id');
  if (!article) return {};

  const content = article.idContent;
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: buildAlternates(
      'id',
      `artikel/${content.slug}`,
      `articles/${article.enContent.slug}`
    ),
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      type: 'article',
      locale: 'id_ID',
      alternateLocale: ['en_US'],
      siteName: 'TaniBeras.com',
      url: buildLocaleUrl('id', `artikel/${content.slug}`),
      publishedTime: article.publishedAt,
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
      images: [
        {
          url: `${article.imageBase}.webp`,
          width: 1200,
          height: 900,
          alt: content.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
      images: [`${article.imageBase}.webp`],
    },
  };
}

export default async function IdArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug, 'id');
  if (!article) notFound();

  const dict = getDictionary('id');
  const content = article.idContent;
  const url = buildLocaleUrl('id', `artikel/${content.slug}`);

  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('id'),
    buildArticleSchema(
      {
        title: content.title,
        excerpt: content.excerpt,
        slug: content.slug,
        imageBase: article.imageBase,
        publishedAt: article.publishedAt,
        updatedAt: article.updatedAt,
      },
      'id'
    ),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('id', 'home') },
      { name: dict.breadcrumbs.articles, url: buildPageUrl('id', 'articles') },
      { name: content.title, url },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailView locale="id" article={article} />
    </>
  );
}
