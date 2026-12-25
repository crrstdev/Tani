import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { BLOG_ARTICLES, type BlogArticle } from '@/data/blog';
import { getDictionary } from '@/data/translations';
import {
  formatReadableDate,
  getPagePath,
  type Locale,
} from '@/lib/i18n';
import { buildWhatsAppUrl } from '@/lib/order';
import { SiteShell } from './SiteShell';
import { BreadcrumbBar } from './BreadcrumbBar';
import { ResponsivePicture } from './ResponsivePicture';

export function ArticlesIndexView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const articleBasePath = getPagePath(locale, 'articles');

  return (
    <SiteShell
      locale={locale}
      activePage="articles"
      idPath={getPagePath('id', 'articles')}
      enPath={getPagePath('en', 'articles')}
    >
      <BreadcrumbBar
        locale={locale}
        items={[{ label: dict.breadcrumbs.articles }]}
      />

      <section className="py-10 sm:py-14 bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              {dict.articles.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {dict.articles.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.articles.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-[#F6F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((article, idx) => {
              const content =
                locale === 'en' ? article.enContent : article.idContent;
              return (
                <article
                  key={article.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#171D18]/8 hover:border-[#4D8B43]/40 hover:shadow-md transition-all flex flex-col"
                >
                  <Link
                    href={`${articleBasePath}/${content.slug}`}
                    className="block aspect-[4/3] bg-[#F6F5EF] overflow-hidden"
                  >
                    <ResponsivePicture
                      basePath={article.imageBase}
                      alt={content.imageAlt}
                      width={800}
                      height={600}
                      priority={idx < 3}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#171D18]/60">
                      <span className="font-medium text-[#4D8B43]">
                        {content.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {article.readMinutes} {dict.articles.minReadSuffix}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-lg font-bold text-[#171D18] group-hover:text-[#173D2B] leading-snug">
                      <Link href={`${articleBasePath}/${content.slug}`}>
                        {content.title}
                      </Link>
                    </h2>

                    <p className="mt-2 text-sm text-[#171D18]/72 leading-relaxed flex-1">
                      {content.excerpt}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#171D18]/8 flex items-center justify-between text-xs">
                      <span className="text-[#171D18]/55">
                        {formatReadableDate(article.publishedAt, locale)}
                      </span>
                      <Link
                        href={`${articleBasePath}/${content.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#173D2B] hover:text-[#4D8B43] transition-colors"
                      >
                        <span>{dict.articles.readMore}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

export function ArticleDetailView({
  locale,
  article,
}: {
  locale: Locale;
  article: BlogArticle;
}) {
  const dict = getDictionary(locale);
  const content = locale === 'en' ? article.enContent : article.idContent;
  const idPath = `/id/artikel/${article.idContent.slug}`;
  const enPath = `/en/articles/${article.enContent.slug}`;
  const articlesHome = getPagePath(locale, 'articles');

  const related = BLOG_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  return (
    <SiteShell
      locale={locale}
      activePage="articles"
      idPath={idPath}
      enPath={enPath}
    >
      <BreadcrumbBar
        locale={locale}
        items={[
          { label: dict.breadcrumbs.articles, href: articlesHome },
          { label: content.title },
        ]}
      />

      <article className="py-10 sm:py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href={articlesHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4D8B43] hover:text-[#173D2B] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{dict.articles.backToAll}</span>
          </Link>

          <header className="mt-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#171D18]/60">
              <span className="font-semibold text-[#4D8B43]">
                {content.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {dict.articles.publishedLabel}:{' '}
                {formatReadableDate(article.publishedAt, locale)}
              </span>
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {dict.articles.updatedLabel}:{' '}
                    {formatReadableDate(article.updatedAt, locale)}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>
                {article.readMinutes} {dict.articles.minReadSuffix}
              </span>
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171D18] leading-tight tracking-tight text-balance">
              {content.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#171D18]/75 leading-relaxed">
              {content.excerpt}
            </p>
          </header>

          <div className="mt-8 aspect-[16/10] rounded-2xl overflow-hidden bg-[#F6F5EF] border border-[#171D18]/8">
            <ResponsivePicture
              basePath={article.imageBase}
              alt={content.imageAlt}
              width={1200}
              height={750}
              priority
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-8 text-[#171D18]/85 leading-relaxed">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl sm:text-2xl font-bold text-[#171D18]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm sm:text-base">
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 space-y-2 list-disc list-inside text-sm sm:text-base text-[#171D18]/80">
                    {section.bullets.map((b) => (
                      <li key={b.slice(0, 24)}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.subheadings && (
                  <div className="mt-5 space-y-5">
                    {section.subheadings.map((sub) => (
                      <div key={sub.title}>
                        <h3 className="text-lg font-bold text-[#173D2B]">
                          {sub.title}
                        </h3>
                        <div className="mt-1.5 space-y-2 text-sm sm:text-base">
                          {sub.paragraphs.map((p) => (
                            <p key={p.slice(0, 32)}>{p}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Internal Links & WhatsApp CTA */}
          <div className="mt-12 rounded-2xl bg-[#173D2B] text-white p-7 sm:p-9">
            <h2 className="text-xl sm:text-2xl font-bold">
              {dict.articles.ctaTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/82 leading-relaxed">
              {dict.articles.ctaDesc}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4D8B43] hover:bg-[#5ca150] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{dict.articles.ctaBtn}</span>
              </a>
              <Link
                href={getPagePath(locale, 'products')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
              >
                <span>{dict.nav.products}</span>
              </Link>
              <Link
                href={getPagePath(locale, 'prices')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
              >
                <span>{dict.nav.prices}</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-12 sm:py-16 bg-[#F6F5EF] border-t border-[#171D18]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-[#171D18]">
            {dict.articles.relatedTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => {
              const c = locale === 'en' ? item.enContent : item.idContent;
              return (
                <Link
                  key={item.id}
                  href={`${articlesHome}/${c.slug}`}
                  className="bg-white rounded-2xl p-5 border border-[#171D18]/8 hover:border-[#4D8B43]/40 transition-colors"
                >
                  <p className="text-xs font-medium text-[#4D8B43]">
                    {c.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-[#171D18] leading-snug">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#171D18]/60">
                    {formatReadableDate(item.publishedAt, locale)}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
