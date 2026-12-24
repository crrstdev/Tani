export type Locale = 'id' | 'en';

export const LOCALES: readonly Locale[] = ['id', 'en'] as const;
export const DEFAULT_LOCALE: Locale = 'id';
export const LOCALE_STORAGE_KEY = 'taniberas_lang';

export const SITE_URL = (process.env.APP_URL || 'https://taniberas.com').replace(
  /\/+$/,
  ''
);

export function isValidLocale(value: string): value is Locale {
  return value === 'id' || value === 'en';
}

export function getHreflangCode(locale: Locale): string {
  return locale === 'id' ? 'id-ID' : 'en';
}

export function buildLocaleUrl(locale: Locale, subPath = ''): string {
  const cleanSub = subPath ? `/${subPath.replace(/^\/+|\/+$/g, '')}` : '';
  return `${SITE_URL}/${locale}${cleanSub}`;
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
