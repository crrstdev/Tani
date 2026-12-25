export type Locale = 'id' | 'en';

export type PageKey =
  | 'home'
  | 'about'
  | 'products'
  | 'prices'
  | 'agriculture'
  | 'articles'
  | 'contact';

export const LOCALES: readonly Locale[] = ['id', 'en'] as const;
export const DEFAULT_LOCALE: Locale = 'id';
export const LOCALE_STORAGE_KEY = 'taniberas_lang';

export const SITE_URL = (process.env.APP_URL || 'https://taniberas.com').replace(
  /\/+$/,
  ''
);

export const ROUTE_SEGMENTS: Record<Locale, Record<PageKey, string>> = {
  id: {
    home: '',
    about: 'tentang-kami',
    products: 'produk',
    prices: 'harga-beras',
    agriculture: 'pertanian',
    articles: 'artikel',
    contact: 'kontak',
  },
  en: {
    home: '',
    about: 'about-us',
    products: 'products',
    prices: 'rice-prices',
    agriculture: 'agriculture',
    articles: 'articles',
    contact: 'contact',
  },
};

export function isValidLocale(value: string): value is Locale {
  return value === 'id' || value === 'en';
}

export function getPagePath(locale: Locale, key: PageKey): string {
  const seg = ROUTE_SEGMENTS[locale][key];
  return seg ? `/${locale}/${seg}` : `/${locale}`;
}

export function buildLocaleUrl(locale: Locale, subPath = ''): string {
  const cleanSub = subPath ? `/${subPath.replace(/^\/+|\/+$/g, '')}` : '';
  return `${SITE_URL}/${locale}${cleanSub}`;
}

export function buildPageUrl(locale: Locale, key: PageKey): string {
  return `${SITE_URL}${getPagePath(locale, key)}`;
}

export function buildAlternates(
  canonicalLocale: Locale,
  idSubPath = '',
  enSubPath = idSubPath
) {
  const idPath = idSubPath ? `/id/${idSubPath.replace(/^\/+|\/+$/g, '')}` : '/id';
  const enPath = enSubPath ? `/en/${enSubPath.replace(/^\/+|\/+$/g, '')}` : '/en';

  return {
    canonical: canonicalLocale === 'id' ? idPath : enPath,
    languages: {
      'id-ID': idPath,
      en: enPath,
      'x-default': idPath,
    },
  };
}

export function buildPageAlternates(canonicalLocale: Locale, key: PageKey) {
  return buildAlternates(
    canonicalLocale,
    ROUTE_SEGMENTS.id[key],
    ROUTE_SEGMENTS.en[key]
  );
}

export function saveLocalePreference(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors (private browsing, restricted iframe storage)
  }
}

export function readLocalePreference(): Locale | null {
  try {
    const value = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return value && isValidLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function formatReadableDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
