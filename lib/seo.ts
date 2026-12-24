import { businessConfig } from '@/businessConfig';
import { RICE_PRODUCTS } from '@/data/products';
import { getLocalizedProduct, getDictionary } from '@/data/translations';
import { SITE_URL, buildLocaleUrl, type Locale } from './i18n';
import { calculatePackagePrice } from './catalog';

export function buildOrganizationSchema(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'TaniBeras.com',
    alternateName: businessConfig.businessName,
    url: buildLocaleUrl(locale),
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
    url: buildLocaleUrl(locale),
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
 * Emits Product structured data honestly:
 * Market estimate prices are NOT marked as confirmed official Offers.
 * Only products with priceType === 'confirmed_selling_price' include Offer markup.
 */
export function buildProductsSchema(locale: Locale) {
  return {
    '@type': 'ItemList',
    name:
      locale === 'id'
        ? 'Katalog Beras TaniBeras Malang'
        : 'TaniBeras Rice Catalog Malang',
    itemListElement: RICE_PRODUCTS.map((product, idx) => {
      const localized = getLocalizedProduct(product, locale);
      const baseProduct: Record<string, unknown> = {
        '@type': 'Product',
        name: localized.name,
        description: localized.description,
        image: `${SITE_URL}${product.image}`,
        sku: product.id,
        category: localized.categoryLabel,
        brand: {
          '@type': 'Brand',
          name: businessConfig.businessName,
        },
      };

      if (product.priceType === 'confirmed_selling_price') {
        baseProduct.offers = businessConfig.packagingWeightsKg.map(
          (weightKg) => ({
            '@type': 'Offer',
            name: `${localized.name} ${weightKg} Kg`,
            price: calculatePackagePrice(product.pricePerKg, weightKg),
            priceCurrency: 'IDR',
            availability: 'https://schema.org/InStock',
            url: buildLocaleUrl(locale, 'produk'),
          })
        );
      }

      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: baseProduct,
      };
    }),
  };
}

export function buildFaqSchema(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    '@type': 'FAQPage',
    mainEntity: dict.faq.items.map((item) => ({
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
    image: string;
    publishedAt: string;
    updatedAt: string;
  },
  locale: Locale
) {
  const url = buildLocaleUrl(locale, `artikel/${article.slug}`);
  return {
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: [`${SITE_URL}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: locale === 'id' ? 'id-ID' : 'en',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      name: 'TaniBeras.com',
      url: SITE_URL,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

export function buildSchemaGraph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
