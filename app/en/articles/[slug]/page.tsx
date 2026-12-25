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
  return BLOG_ARTICLES.map((article) => ({ slug: article.enContent.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug, 'en');
  if (!article) return {};

  const content = article.enContent;
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: buildAlternates(
      'en',
      `artikel/${article.idContent.slug}`,
      `articles/${content.slug}`
    ),
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      type: 'article',
      locale: 'en_US',
      alternateLocale: ['id_ID'],
      siteName: 'TaniBeras.com',
      url: buildLocaleUrl('en', `articles/${content.slug}`),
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

export default async function EnArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug, 'en');
  if (!article) notFound();

  const dict = getDictionary('en');
  const content = article.enContent;
  const url = buildLocaleUrl('en', `articles/${content.slug}`);

  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema('en'),
    buildArticleSchema(
      {
        title: content.title,
        excerpt: content.excerpt,
        slug: content.slug,
        imageBase: article.imageBase,
        publishedAt: article.publishedAt,
        updatedAt: article.updatedAt,
      },
      'en'
    ),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildPageUrl('en', 'home') },
      { name: dict.breadcrumbs.articles, url: buildPageUrl('en', 'articles') },
      { name: content.title, url },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleDetailView locale="en" article={article} />
    </>
  );
}
