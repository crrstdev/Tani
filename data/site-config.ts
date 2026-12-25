import { businessConfig } from '@/businessConfig';

export const siteConfig = {
  brandName: businessConfig.businessName,
  domain: businessConfig.domain,
  tagline: businessConfig.tagline,
  whatsapp: {
    adminPhone: businessConfig.whatsapp.internationalNumber,
    localPhone: businessConfig.whatsapp.localNumber,
    displayPhone: businessConfig.whatsapp.displayNumber,
    baseUrl: businessConfig.whatsapp.baseUrl,
    defaultGreeting: businessConfig.whatsapp.orderButtonGreeting,
    adminGreeting: businessConfig.whatsapp.adminGreetingMessage,
  },
  serviceArea: businessConfig.serviceArea,
  contact: {
    locationLabel: businessConfig.serviceArea.shortLocation,
    coverageText: businessConfig.serviceArea.coverageAreas.join(' & '),
    mapsEmbedUrl: businessConfig.serviceArea.mapsEmbedUrl,
    mapsDirectionsUrl: businessConfig.serviceArea.mapsViewUrl,
  },
};
