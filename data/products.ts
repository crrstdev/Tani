import { businessConfig } from '@/businessConfig';

export type PriceType = 'market_estimate' | 'confirmed_selling_price';
export type RiceCategory = 'Beras Medium';

export const PACKAGING_WEIGHTS_KG: readonly number[] =
  businessConfig.packagingWeightsKg;

export interface RiceProduct {
  id: string;
  slug: string;
  name: string;
  category: RiceCategory;
  pricePerKg: number;
  priceType: PriceType;
  priceUpdatedAt: string;
  description: string;
  imageBase: string;
  image: string;
  imageAlt: string;
  packagingImageBase: string;
  packagingImage: string;
  packagingImageAlt: string;
}

export const RICE_PRODUCTS: RiceProduct[] =
  businessConfig.products as RiceProduct[];

export const MEDIUM_RICE_PRODUCT: RiceProduct = RICE_PRODUCTS[0];

export function getPriceTypeLabel(priceType: PriceType): string {
  return businessConfig.priceTypeLabels[priceType];
}
