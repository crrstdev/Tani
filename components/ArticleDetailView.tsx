'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { type Locale } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';
import { getArticlesForLocale, type ArticleSection } from '@/data/blog';
import { buildWhatsAppUrl } from '@/lib/order';
import { SiteShell } from './SiteShell';

interface ArticleDetailProps {
  locale: Locale;
  article: {
    id: string;
    slug: string;
    idSlug: string;
    enSlug: string;
    title: string;
    category: string;
    dateLabel: string;
    readTime: string;
    excerpt: string;
    image: string;
    imageAlt: string;
    sections: ArticleSection[];
  };
}

export function ArticleDetailView({ locale, article }: ArticleDetailProps) {
  const dict = getDictionary(locale);
  const relatedArticles = getArticlesForLocale(locale)
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.orderGreeting
  );

  return (
    <SiteShell
      locale={locale}
      idPath={`/id/artikel/${article.idSlug}`}
      enPath={`/en/artikel/${article.enSlug}`}
    >
      {() => (
        <article className="bg-white">
          <div className="pt-28 sm:pt-32 pb-6 bg-[#F6F5EF] border-b border-[#171D18]/8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs text-[#171D18]/65"
              >
                <Link
                  href={`/${locale}`}
                  className="hover:text-[#173D2B] font-medium transition-colors"
                >
                  {dict.articles.breadcrumbHome}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#171D18]/35" aria-hidden="true" />
                <Link
                  href={`/${locale}/artikel`}
                  className="hover:text-[#173D2B] font-medium transition-colors"
                >
                  {dict.articles.breadcrumbArticles}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#171D18]/35" aria-hidden="true" />
                <span className="font-semibold text-[#173D2B] line-clamp-1">
                  {article.title}
                </span>
              </nav>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#171D18]/65">
                <span className="px-2.5 py-1 rounded-full bg-[#4D8B43]/15 text-[#173D2B] font-semibold">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-[#171D18] text-balance">
                {article.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#171D18]/75 leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#F6F5EF] border border-[#171D18]/10">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="mt-10 space-y-10">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#173D2B]">
                    {section.heading}
                  </h2>

                  {section.subheading && (
                    <h3 className="text-lg font-semibold text-[#171D18]">
                      {section.subheading}
                    </h3>
                  )}

                  <div className="space-y-4 text-base text-[#171D18]/80 leading-relaxed">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 pl-5 list-disc text-base text-[#171D18]/80 leading-relaxed marker:text-[#4D8B43]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Internal Link to Catalog + WhatsApp CTA */}
            <div className="mt-12 rounded-2xl bg-[#173D2B] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  {dict.articles.relatedProductsTitle}
                </h2>
                <p className="mt-2 text-sm text-white/80 leading-relaxed max-w-xl">
                  {dict.articles.relatedProductsDesc} {dict.articles.ctaDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href={`/${locale}/produk`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#173D2B] hover:bg-[#F6F5EF] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.catalog.viewAllPageLink}</span>
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.articles.ctaBtn}</span>
                </a>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href={`/${locale}/artikel`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{dict.articles.backToList}</span>
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <section className="py-16 bg-[#F6F5EF] border-t border-[#171D18]/8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl font-bold text-[#171D18]">
                {dict.articles.otherArticlesTitle}
              </h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#171D18]/10 overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                  >
                    <Link
                      href={`/${locale}/artikel/${item.slug}`}
                      className="block relative aspect-[16/10] bg-[#F6F5EF]"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </Link>
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-xs font-semibold text-[#4D8B43]">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-[#171D18] leading-snug">
                        <Link href={`/${locale}/artikel/${item.slug}`}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-xs text-[#171D18]/70 flex-1 line-clamp-2">
                        {item.excerpt}
                      </p>
                      <Link
                        href={`/${locale}/artikel/${item.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#173D2B] hover:text-[#4D8B43]"
                      >
                        <span>{dict.articles.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </article>
      )}
    </SiteShell>
  );
}
