'use client';

import React, { useState } from 'react';
import { ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { getDictionary } from '@/data/translations';
import { getPagePath, type Locale } from '@/lib/i18n';
import { buildWhatsAppUrl, type MalangRegion } from '@/lib/order';
import { SiteShell } from './SiteShell';
import { BreadcrumbBar } from './BreadcrumbBar';

export function ContactPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const weights = businessConfig.packagingWeightsKg;

  const [name, setName] = useState('');
  const [region, setRegion] = useState<MalangRegion>('Kota Malang');
  const [weightKg, setWeightKg] = useState<number>(weights[0] ?? 5);
  const [notes, setNotes] = useState('');

  const directWaUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines =
      locale === 'en'
        ? [
            'Hello TaniBeras, I would like to ask about Medium Rice availability and pricing for the Malang area.',
            `Area: ${region === 'Kota Malang' ? 'Malang City' : 'Malang Regency'}`,
            `Reference weight: ${weightKg} Kg`,
            name.trim() ? `Name: ${name.trim()}` : '',
            notes.trim() ? `Notes: ${notes.trim()}` : '',
            'Please share the latest price and delivery cost.',
          ]
        : [
            'Halo TaniBeras, saya ingin bertanya mengenai ketersediaan dan harga Beras Medium untuk wilayah Malang.',
            `Wilayah: ${region}`,
            `Perkiraan berat: ${weightKg} Kg`,
            name.trim() ? `Nama: ${name.trim()}` : '',
            notes.trim() ? `Catatan: ${notes.trim()}` : '',
            'Mohon informasi harga terbaru dan biaya pengiriman.',
          ];

    const url = buildWhatsAppUrl(
      businessConfig.whatsapp.internationalNumber,
      lines.filter(Boolean).join('\n')
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <SiteShell
      locale={locale}
      activePage="contact"
      idPath={getPagePath('id', 'contact')}
      enPath={getPagePath('en', 'contact')}
    >
      <BreadcrumbBar
        locale={locale}
        items={[{ label: dict.breadcrumbs.contact }]}
      />

      <section className="py-10 sm:py-14 bg-[#173D2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#8BC34A]">
              {dict.contact.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {dict.contact.h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {dict.contact.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Official Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#FAFBF9] border border-[#171D18]/10 p-6 sm:p-7">
                <p className="text-xs font-semibold text-[#4D8B43]">
                  {dict.contact.waLabel}
                </p>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#173D2B] hover:text-[#4D8B43] transition-colors"
                >
                  {businessConfig.whatsapp.localNumber}
                </a>
                <p className="mt-2 text-sm text-[#171D18]/72 leading-relaxed">
                  {dict.contact.waNumberNote}
                </p>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.contact.directWaBtn}</span>
                </a>
              </div>

              <div className="rounded-2xl bg-[#FAFBF9] border border-[#171D18]/10 p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#4D8B43] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#4D8B43]">
                      {dict.contact.areaLabel}
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#171D18]">
                      {dict.contact.areaValue}
                    </p>
                    <p className="mt-2 text-sm text-[#171D18]/72 leading-relaxed">
                      {dict.contact.areaNote}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#171D18]/65 leading-relaxed px-1">
                {dict.contact.noEmailNote}
              </p>
            </div>

            {/* Quick WhatsApp Message Builder */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl bg-white border border-[#171D18]/12 p-6 sm:p-8 shadow-sm"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-[#171D18]">
                  {dict.contact.formTitle}
                </h2>
                <p className="mt-2 text-sm text-[#171D18]/72">
                  {dict.contact.formSubtitle}
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="wa-name"
                      className="block text-sm font-semibold text-[#171D18]"
                    >
                      {dict.contact.nameLabel}
                    </label>
                    <input
                      id="wa-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={dict.contact.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#171D18]/18 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#171D18]">
                        {dict.contact.regionLabel}
                      </label>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setRegion('Kota Malang')}
                          className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                            region === 'Kota Malang'
                              ? 'bg-[#173D2B] text-white border-[#173D2B]'
                              : 'bg-white text-[#171D18] border-[#171D18]/15'
                          }`}
                        >
                          {dict.products.regionCity}
                        </button>
                        <button
                          type="button"
                          onClick={() => setRegion('Kabupaten Malang')}
                          className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                            region === 'Kabupaten Malang'
                              ? 'bg-[#173D2B] text-white border-[#173D2B]'
                              : 'bg-white text-[#171D18] border-[#171D18]/15'
                          }`}
                        >
                          {dict.products.regionRegency}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#171D18]">
                        {dict.contact.weightLabel}
                      </label>
                      <div className="mt-1.5 flex gap-2">
                        {weights.map((w) => (
                          <button
                            key={w}
                            type="button"
                            onClick={() => setWeightKg(w)}
                            className={`flex-1 px-3 py-2.5 rounded-xl text-xs font-semibold font-mono tabular-nums border transition-colors ${
                              weightKg === w
                                ? 'bg-[#173D2B] text-white border-[#173D2B]'
                                : 'bg-white text-[#171D18] border-[#171D18]/15'
                            }`}
                          >
                            {w} Kg
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wa-notes"
                      className="block text-sm font-semibold text-[#171D18]"
                    >
                      {dict.contact.notesLabel}
                    </label>
                    <textarea
                      id="wa-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={dict.contact.notesPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#171D18]/18 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4D8B43]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#4D8B43] hover:bg-[#3f7537] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{dict.contact.submitBtn}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Malang Map Area Reference (No fictitious street address) */}
          <div className="mt-12 rounded-2xl overflow-hidden border border-[#171D18]/10 bg-[#F6F5EF]">
            <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#171D18]/8">
              <h2 className="text-base font-bold text-[#171D18]">
                {dict.contact.mapTitle}
              </h2>
              <a
                href={businessConfig.serviceArea.mapsViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4D8B43] hover:text-[#173D2B]"
              >
                <span>{dict.contact.mapOpenBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title={dict.contact.mapTitle}
              src={businessConfig.serviceArea.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[320px] border-0"
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
