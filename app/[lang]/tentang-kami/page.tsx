import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AboutPageView } from '@/components/SubpageViews';
import {
  buildAlternates,
  buildLocaleUrl,
  isValidLocale,
  LOCALES,
} from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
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
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    alternates: buildAlternates(lang, 'tentang-kami'),
    openGraph: {
      title: dict.meta.aboutTitle,
      description: dict.meta.aboutDescription,
      type: 'website',
      locale: lang === 'id' ? 'id_ID' : 'en_US',
      siteName: 'TaniBeras.com',
      url: buildLocaleUrl(lang, 'tentang-kami'),
      images: [{ url: ogImage, width: 1200, height: 630, alt: dict.meta.ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.aboutTitle,
      description: dict.meta.aboutDescription,
      images: [ogImage],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema(lang),
    buildBreadcrumbSchema([
      { name: dict.breadcrumbs.home, url: buildLocaleUrl(lang) },
      {
        name: dict.breadcrumbs.about,
        url: buildLocaleUrl(lang, 'tentang-kami'),
      },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageView locale={lang} />
    </>
  );
}
