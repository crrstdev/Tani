import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/data/blog';
import { SITE_URL } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdatedAt = new Date('2026-12-19');

  const coreImages = [
    `${SITE_URL}/images/og-taniberas.png`,
    `${SITE_URL}/images/hero-paddy.jpg`,
    `${SITE_URL}/images/rice-packaging.jpg`,
    `${SITE_URL}/images/rice-milling.jpg`,
    `${SITE_URL}/images/rice-bowls.jpg`,
    `${SITE_URL}/images/harvest-modern.jpg`,
    `${SITE_URL}/images/farmer-field.jpg`,
  ];

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/id`,
      lastModified: siteUpdatedAt,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          'id-ID': `${SITE_URL}/id`,
          en: `${SITE_URL}/en`,
        },
      },
      images: coreImages,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: siteUpdatedAt,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          'id-ID': `${SITE_URL}/id`,
          en: `${SITE_URL}/en`,
        },
      },
      images: [`${SITE_URL}/images/og-taniberas-en.png`, ...coreImages.slice(1)],
    },
    ...(['produk', 'tentang-kami', 'kontak', 'artikel'] as const).flatMap(
      (segment) => {
        const priority =
          segment === 'produk' ? 0.95 : segment === 'artikel' ? 0.85 : 0.8;
        const changeFrequency =
          segment === 'produk' || segment === 'artikel' ? 'weekly' : 'monthly';
        const languages = {
          'id-ID': `${SITE_URL}/id/${segment}`,
          en: `${SITE_URL}/en/${segment}`,
        };

        return [
          {
            url: `${SITE_URL}/id/${segment}`,
            lastModified: siteUpdatedAt,
            changeFrequency: changeFrequency as 'weekly' | 'monthly',
            priority,
            alternates: { languages },
          },
          {
            url: `${SITE_URL}/en/${segment}`,
            lastModified: siteUpdatedAt,
            changeFrequency: changeFrequency as 'weekly' | 'monthly',
            priority: Math.max(0.7, priority - 0.05),
            alternates: { languages },
          },
        ];
      }
    ),
  ];

  const articleEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.flatMap(
    (article) => {
      const idUrl = `${SITE_URL}/id/artikel/${article.idContent.slug}`;
      const enUrl = `${SITE_URL}/en/artikel/${article.enContent.slug}`;
      const lastModified = new Date(article.updatedAt);
      const languages = { 'id-ID': idUrl, en: enUrl };

      return [
        {
          url: idUrl,
          lastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
          alternates: { languages },
          images: [`${SITE_URL}${article.image}`],
        },
        {
          url: enUrl,
          lastModified,
          changeFrequency: 'monthly' as const,
          priority: 0.75,
          alternates: { languages },
          images: [`${SITE_URL}${article.image}`],
        },
      ];
    }
  );

  return [...staticEntries, ...articleEntries];
}
