'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLocaleContext } from './LocaleContext';

export function FaqSection() {
  const { dict } = useLocaleContext();
  const [openId, setOpenId] = useState<string>(dict.faq.items[0]?.id ?? '');

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 bg-white border-t border-[#171D18]/8"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-wide text-[#4D8B43]">
            {dict.faq.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#171D18] text-balance"
          >
            {dict.faq.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#171D18]/70 leading-relaxed">
            {dict.faq.subtitle}
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {dict.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#F6F5EF] border-[#4D8B43]/35'
                    : 'bg-white border-[#171D18]/10 hover:border-[#171D18]/20'
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8B43] rounded-2xl"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#171D18]">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#173D2B] text-white rotate-180'
                          : 'bg-[#F6F5EF] text-[#173D2B]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="px-5 sm:px-6 pb-5 text-sm text-[#171D18]/75 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
