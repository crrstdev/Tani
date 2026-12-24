'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getArticlesForLocale } from '@/data/blog';
import { useLocaleContext } from './LocaleContext';

export function ArticlesSection({ showViewAll = true }: { showViewAll?: boolean }) {
  const { locale, dict } = useLocaleContext();
  const articles = getArticlesForLocale(locale);

  return (
    <section
      id="artikel"
      aria-labelledby="articles-heading"
      className="py-20 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
              {dict.articles.eyebrow}
            </p>
            <h2
              id="articles-heading"
              className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#171D18] text-balance"
            >
              {dict.articles.title}
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2 max-w-md">
            <p className="text-sm text-[#171D18]/65 md:text-right">
              {dict.articles.subtitle}
            </p>
            {showViewAll && (
              <Link
                href={`/${locale}/artikel`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors"
              >
                <span>{dict.articles.viewAllArticles}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group rounded-2xl bg-white border border-[#171D18]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href={`/${locale}/artikel/${article.slug}`}
                className="block relative aspect-[16/10] bg-[#F6F5EF] overflow-hidden"
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#171D18]/60">
                  <span className="font-semibold text-[#4D8B43]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-[#171D18] leading-snug group-hover:text-[#173D2B] transition-colors">
                  <Link href={`/${locale}/artikel/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm text-[#171D18]/70 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                <div className="mt-5 pt-4 border-t border-[#171D18]/8">
                  <Link
                    href={`/${locale}/artikel/${article.slug}`}
                    aria-label={`${dict.articles.readMore}: ${article.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded"
                  >
                    <span>{dict.articles.readMore}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
