import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TaniBerasApp } from '@/components/TaniBerasApp';
import {
  buildAlternates,
  buildLocaleUrl,
  isValidLocale,
  LOCALES,
} from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildProductsSchema,
  buildSchemaGraph,
  buildWebSiteSchema,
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
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    keywords:
      lang === 'id'
        ? [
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
          ]
        : [
            'quality rice Malang',
            'rice supplier Malang Indonesia',
            'buy rice Malang',
            'medium rice Malang',
            'premium rice Malang',
            '5 kg rice bag Malang',
            '10 kg rice bag Malang',
            'TaniBeras Malang',
          ],
    alternates: buildAlternates(lang),
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      type: 'website',
      locale: lang === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: lang === 'id' ? ['en_US'] : ['id_ID'],
      siteName: 'TaniBeras.com',
      url: buildLocaleUrl(lang),
      images: [
        {
          url: ogImage,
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
      images: [ogImage],
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const jsonLd = buildSchemaGraph([
    buildOrganizationSchema(lang),
    buildWebSiteSchema(lang),
    buildProductsSchema(lang),
    buildFaqSchema(lang),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TaniBerasApp locale={lang} />
    </>
  );
}
