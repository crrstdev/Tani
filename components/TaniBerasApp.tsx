'use client';

import React from 'react';
import { type Locale } from '@/lib/i18n';
import { SiteShell } from './SiteShell';
import { HeroSection } from './HeroSection';
import { AgricultureGallery } from './AgricultureGallery';
import { ImpactNumbers } from './ImpactNumbers';
import { ProductCatalog } from './ProductCatalog';
import { WhyChooseSection } from './WhyChooseSection';
import { FarmingProcess } from './FarmingProcess';
import { AboutSection } from './AboutSection';
import { LocalSeoSection } from './LocalSeoSection';
import { ArticlesSection } from './ArticlesSection';
import { ServingMalangSection } from './ServingMalangSection';
import { FaqSection } from './FaqSection';
import { ContactSection } from './ContactSection';

export function TaniBerasApp({ locale = 'id' }: { locale?: Locale }) {
  return (
    <SiteShell locale={locale} idPath="/id" enPath="/en" isHomePage>
      {({ openOrderModal }) => (
        <>
          <HeroSection onOpenOrderModal={() => openOrderModal(null)} />
          <AgricultureGallery />
          <ImpactNumbers />
          <ProductCatalog onSelectProductForOrder={openOrderModal} />
          <WhyChooseSection />
          <FarmingProcess />
          <AboutSection onOpenOrderModal={() => openOrderModal(null)} />
          <LocalSeoSection />
          <ArticlesSection />
          <ServingMalangSection onOpenOrderModal={() => openOrderModal(null)} />
          <FaqSection />
          <ContactSection onOpenOrderModal={() => openOrderModal(null)} />
        </>
      )}
    </SiteShell>
  );
}
