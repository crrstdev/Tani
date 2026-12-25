import { businessConfig } from '@/businessConfig';
import { MEDIUM_RICE_PRODUCT, type PriceType } from '@/data/products';
import { getDictionary } from '@/data/translations';
import {
  SITE_URL,
  buildLocaleUrl,
  buildPageUrl,
  getPagePath,
  type Locale,
} from './i18n';
import { calculatePackagePrice } from './catalog';

export function buildOrganizationSchema(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'TaniBeras.com',
    alternateName: businessConfig.businessName,
    url: buildPageUrl(locale, 'home'),
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
    },
    description: dict.meta.homeDescription,
    telephone: `+${businessConfig.whatsapp.internationalNumber}`,
    areaServed: [
      { '@type': 'City', name: 'Kota Malang' },
      { '@type': 'AdministrativeArea', name: 'Kabupaten Malang' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${businessConfig.whatsapp.internationalNumber}`,
      contactType: 'sales',
      areaServed: 'ID',
      availableLanguage: ['Indonesian', 'English'],
    },
  };
}

export function buildWebSiteSchema(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/${locale}#website`,
    url: buildPageUrl(locale, 'home'),
    name: 'TaniBeras.com',
    description: dict.meta.homeDescription,
    inLanguage: locale === 'id' ? 'id-ID' : 'en',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Emits honest Product structured data exclusively for Beras Medium.
 * Market estimates are NEVER marked as confirmed Offer prices.
 */
export function buildMediumRiceProductSchema(locale: Locale) {
  const product = MEDIUM_RICE_PRODUCT;
  const schema: Record<string, unknown> = {
    '@type': 'Product',
    name: locale === 'id' ? 'Beras Medium' : 'Medium Rice',
    description:
      locale === 'id'
        ? 'Beras Medium untuk kebutuhan rumah tangga di wilayah Kota Malang dan Kabupaten Malang dengan pemesanan langsung melalui WhatsApp.'
        : 'Medium Rice for everyday household needs across Malang City and Malang Regency, ordered directly via WhatsApp.',
    image: `${SITE_URL}/images/beras-medium-malang.jpg`,
    sku: product.id,
    category: locale === 'id' ? 'Beras Medium' : 'Medium Rice',
    brand: {
      '@type': 'Brand',
      name: businessConfig.businessName,
    },
    url: buildPageUrl(locale, 'products'),
  };

  if ((product.priceType as PriceType) === 'confirmed_selling_price') {
    schema.offers = businessConfig.packagingWeightsKg.map((weightKg) => ({
      '@type': 'Offer',
      name: `${schema.name} ${weightKg} Kg`,
      price: calculatePackagePrice(product.pricePerKg, weightKg),
      priceCurrency: 'IDR',
      availability: 'https://schema.org/InStock',
      url: buildPageUrl(locale, 'products'),
    }));
  }

  return schema;
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema(
  article: {
    title: string;
    excerpt: string;
    slug: string;
    imageBase: string;
    publishedAt: string;
    updatedAt?: string;
  },
  locale: Locale
) {
  const segment = locale === 'id' ? 'artikel' : 'articles';
  const url = buildLocaleUrl(locale, `${segment}/${article.slug}`);
  const node: Record<string, unknown> = {
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [`${SITE_URL}${article.imageBase}.webp`],
    datePublished: article.publishedAt,
    inLanguage: locale === 'id' ? 'id-ID' : 'en',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      name: 'TaniBeras.com',
      url: `${SITE_URL}${getPagePath(locale, 'home')}`,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
  if (article.updatedAt) {
    node.dateModified = article.updatedAt;
  }
  return node;
}

export function buildSchemaGraph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
