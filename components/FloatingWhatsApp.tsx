'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { businessConfig } from '@/businessConfig';
import { buildWhatsAppUrl } from '@/lib/order';
import { useLocaleContext } from './LocaleContext';

export function FloatingWhatsApp() {
  const { dict } = useLocaleContext();
  const waUrl = buildWhatsAppUrl(
    businessConfig.whatsapp.internationalNumber,
    dict.whatsapp.defaultInquiry
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.whatsapp.floatingAria}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1F7A3E] hover:bg-[#176130] text-white px-4 py-3 shadow-lg shadow-[#173D2B]/30 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
        {dict.whatsapp.floatingLabel}
      </span>
    </a>
  );
}
