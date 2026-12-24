'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { type Locale } from '@/lib/i18n';
import { getDictionary, type SiteDictionary } from '@/data/translations';

interface LocaleContextValue {
  locale: Locale;
  dict: SiteDictionary;
  idPath: string;
  enPath: string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  idPath,
  enPath,
  children,
}: {
  locale: Locale;
  idPath?: string;
  enPath?: string;
  children: React.ReactNode;
}) {
  const dict = getDictionary(locale);

  useEffect(() => {
    document.documentElement.lang = locale === 'id' ? 'id' : 'en';
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dict,
        idPath: idPath ?? '/id',
        enPath: enPath ?? '/en',
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocaleContext(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: 'id',
      dict: getDictionary('id'),
      idPath: '/id',
      enPath: '/en',
    };
  }
  return ctx;
}
