import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getPagePath, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbBar({
  locale,
  items,
}: {
  locale: Locale;
  items: BreadcrumbItem[];
}) {
  const dict = getDictionary(locale);

  return (
    <div className="pt-24 sm:pt-28 pb-3 bg-[#F6F5EF] border-b border-[#171D18]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#171D18]/65"
        >
          <Link
            href={getPagePath(locale, 'home')}
            className="hover:text-[#173D2B] font-medium transition-colors"
          >
            {dict.breadcrumbs.home}
          </Link>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <React.Fragment key={`${item.label}-${idx}`}>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#171D18]/35 shrink-0"
                  aria-hidden="true"
                />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#173D2B] font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[#173D2B]">{item.label}</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
