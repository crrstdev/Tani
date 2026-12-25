import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/data/blog';
import { getPagePath, SITE_URL, type PageKey } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdatedAt = new Date('2026-12-25');

  const pageConfigs: {
    key: PageKey;
    priorityId: number;
    priorityEn: number;
    freq: 'weekly' | 'monthly';
    images?: string[];
  }[] = [
    {
      key: 'home',
      priorityId: 1.0,
      priorityEn: 0.9,
      freq: 'weekly',
      images: [
        `${SITE_URL}/images/pertanian-padi-indonesia.webp`,
        `${SITE_URL}/images/beras-medium-malang.webp`,
      ],
    },
    {
      key: 'products',
      priorityId: 0.95,
      priorityEn: 0.85,
      freq: 'weekly',
      images: [
        `${SITE_URL}/images/beras-medium-malang.webp`,
        `${SITE_URL}/images/harga-beras-medium-malang.webp`,
      ],
    },
    {
      key: 'prices',
      priorityId: 0.95,
      priorityEn: 0.85,
      freq: 'weekly',
      images: [`${SITE_URL}/images/harga-beras-medium-malang.webp`],
    },
    {
      key: 'about',
      priorityId: 0.8,
      priorityEn: 0.75,
      freq: 'monthly',
    },
    {
      key: 'agriculture',
      priorityId: 0.85,
      priorityEn: 0.75,
      freq: 'monthly',
      images: [
        `${SITE_URL}/images/pertanian-padi-indonesia.webp`,
        `${SITE_URL}/images/proses-panen-padi.webp`,
        `${SITE_URL}/images/pengolahan-gabah-beras.webp`,
        `${SITE_URL}/images/penyimpanan-beras-rumah.webp`,
      ],
    },
    {
      key: 'articles',
      priorityId: 0.85,
      priorityEn: 0.8,
      freq: 'weekly',
    },
    {
      key: 'contact',
      priorityId: 0.85,
      priorityEn: 0.75,
      freq: 'monthly',
    },
  ];

  const pageEntries: MetadataRoute.Sitemap = pageConfigs.flatMap((cfg) => {
    const idUrl = `${SITE_URL}${getPagePath('id', cfg.key)}`;
    const enUrl = `${SITE_URL}${getPagePath('en', cfg.key)}`;
    const languages = { 'id-ID': idUrl, en: enUrl };

    return [
      {
        url: idUrl,
        lastModified: siteUpdatedAt,
        changeFrequency: cfg.freq,
        priority: cfg.priorityId,
        alternates: { languages },
        ...(cfg.images ? { images: cfg.images } : {}),
      },
      {
        url: enUrl,
        lastModified: siteUpdatedAt,
        changeFrequency: cfg.freq,
        priority: cfg.priorityEn,
        alternates: { languages },
        ...(cfg.images ? { images: cfg.images } : {}),
      },
    ];
  });

  const articleEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.flatMap(
    (article) => {
      const idUrl = `${SITE_URL}/id/artikel/${article.idContent.slug}`;
      const enUrl = `${SITE_URL}/en/articles/${article.enContent.slug}`;
      const lastModified = new Date(article.updatedAt || article.publishedAt);
      const languages = { 'id-ID': idUrl, en: enUrl };

      return [
        {
          url: idUrl,
          lastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
          alternates: { languages },
          images: [`${SITE_URL}${article.imageBase}.webp`],
        },
        {
          url: enUrl,
          lastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.75,
          alternates: { languages },
          images: [`${SITE_URL}${article.imageBase}.webp`],
        },
      ];
    }
  );

  return [...pageEntries, ...articleEntries];
}
