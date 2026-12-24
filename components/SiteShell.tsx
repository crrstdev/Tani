'use client';

import React, { useState } from 'react';
import { type RiceProduct } from '@/data/products';
import { type Locale } from '@/lib/i18n';
import { LocaleProvider } from './LocaleContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppOrderModal } from './WhatsAppOrderModal';
import { SearchModal } from './SearchModal';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { BackToTop } from './BackToTop';

interface SiteShellProps {
  locale: Locale;
  idPath: string;
  enPath: string;
  isHomePage?: boolean;
  children:
    | React.ReactNode
    | ((controls: {
        openOrderModal: (
          product?: RiceProduct | null,
          weightKg?: number,
          quantityBags?: number
        ) => void;
      }) => React.ReactNode);
}

export function SiteShell({
  locale,
  idPath,
  enPath,
  isHomePage = false,
  children,
}: SiteShellProps) {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<RiceProduct | null>(
    null
  );
  const [selectedWeightKg, setSelectedWeightKg] = useState<number>(5);
  const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const openOrderModal = (
    product: RiceProduct | null = null,
    weightKg = 5,
    quantityBags = 1
  ) => {
    setSelectedProduct(product);
    setSelectedWeightKg(weightKg);
    setSelectedQuantity(quantityBags);
    setOrderModalOpen(true);
  };

  return (
    <LocaleProvider locale={locale} idPath={idPath} enPath={enPath}>
      <div className="min-h-screen flex flex-col bg-white text-[#171D18]">
        <Navbar
          isHomePage={isHomePage}
          onOpenSearch={() => setSearchModalOpen(true)}
          onOpenOrderModal={() => openOrderModal(null)}
        />

        <main className="flex-1">
          {typeof children === 'function'
            ? children({ openOrderModal })
            : children}
        </main>

        <Footer />

        <BackToTop />
        <FloatingWhatsApp onOpenOrderModal={() => openOrderModal(null)} />

        {orderModalOpen && (
          <WhatsAppOrderModal
            key={`${selectedProduct?.id ?? 'default'}-${selectedWeightKg}-${selectedQuantity}-${locale}`}
            isOpen={orderModalOpen}
            initialProduct={selectedProduct}
            initialWeightKg={selectedWeightKg}
            initialQuantity={selectedQuantity}
            onClose={() => setOrderModalOpen(false)}
          />
        )}

        <SearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
          onOrderProduct={(product) => openOrderModal(product)}
        />
      </div>
    </LocaleProvider>
  );
}
