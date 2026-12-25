/**
 * Gokulraj Templates — Module 9: E-commerce Conversion Patterns
 * Shared TypeScript interfaces. Zero runtime dependencies.
 */

import type { ReactNode } from "react";

export interface MoneyFormatOptions {
  currency?: string;
  locale?: string;
}

export interface StickyActionBarProps {
  title: string;
  price: number;
  currency?: string;
  locale?: string;
  note?: string;
  ctaLabel: string;
  onCtaClick: () => void;
  busy?: boolean;
  confirmed?: boolean;
  disabled?: boolean;
  visible?: boolean;
  className?: string;
}

export interface OnePrimaryButtonProps {
  primaryLabel: string;
  onPrimaryClick?: () => void;
  primaryType?: "button" | "submit";
  busy?: boolean;
  busyLabel?: string;
  confirmed?: boolean;
  confirmedLabel?: string;
  disabled?: boolean;
  secondaryLabel?: string;
  onSecondaryClick?: () => void;
  secondaryHref?: string;
  note?: string;
  className?: string;
}

export interface PriceLineItem {
  label: string;
  amount: number;
  note?: string;
}

export interface TotalPriceUpfrontProps {
  subtotal: number;
  shipping: number;
  shippingLabel?: string;
  tax?: number;
  fees?: PriceLineItem[];
  discount?: PriceLineItem;
  currency?: string;
  locale?: string;
  estimateNote?: string;
  className?: string;
}

export interface ProductSwatch {
  id: string;
  label: string;
  color: string;
  image?: string;
  priceDelta?: number;
}

export interface LivePreviewProps {
  productName: string;
  basePrice: number;
  swatches: ProductSwatch[];
  defaultSwatchId?: string;
  allowMonogram?: boolean;
  monogramLabel?: string;
  monogramMaxLength?: number;
  imageAlt?: string;
  currency?: string;
  locale?: string;
  onChange?: (state: { swatch: ProductSwatch; monogram: string; totalPrice: number }) => void;
  className?: string;
}

export interface SearchCatalogItem {
  id: string;
  title: string;
  category?: string;
  price?: number;
  href?: string;
  keywords?: string[];
}

export interface ForgivingSearchProps {
  items: SearchCatalogItem[];
  synonyms?: Record<string, string[]>;
  placeholder?: string;
  label?: string;
  popularIds?: string[];
  maxResults?: number;
  currency?: string;
  locale?: string;
  onSelect?: (item: SearchCatalogItem) => void;
  onQueryChange?: (query: string) => void;
  className?: string;
}

export interface LabeledIconAction {
  id: string;
  label: string;
  icon: ReactNode;
  activeIcon?: ReactNode;
  active?: boolean;
  badge?: number | string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface LabeledIconsProps {
  actions: LabeledIconAction[];
  orientation?: "horizontal" | "vertical";
  ariaLabel?: string;
  className?: string;
}

export type FieldValidator = (value: string) => string | null;

export interface InlineValidationFieldProps {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "password" | "number";
  value: string;
  onChange: (value: string) => void;
  validate: FieldValidator;
  autoComplete?: string;
  helperText?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}

export interface AddressValue {
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface AddressAutocompleteProps {
  value?: AddressValue;
  onChange?: (next: AddressValue) => void;
  suggestions: AddressValue[];
  label?: string;
  manualFallbackLabel?: string;
  className?: string;
}

export interface SmartDefaultOption {
  id: string;
  label: string;
  value: string;
  sourceNote?: string;
}

export interface SmartDefaultsProps {
  title: string;
  options: SmartDefaultOption[];
  values?: Record<string, string>;
  onChange?: (next: Record<string, string>) => void;
  onResetDefaults?: () => void;
  className?: string;
}

export interface RecentlyViewedItem {
  id: string;
  title: string;
  price: number;
  image?: string;
  imageAlt?: string;
  meta?: string;
  href?: string;
}

export interface RecentlyViewedProps {
  title?: string;
  items: RecentlyViewedItem[];
  currency?: string;
  locale?: string;
  onSelect?: (item: RecentlyViewedItem) => void;
  className?: string;
}

export type BodyShape = "straight" | "balanced" | "broad-shoulder" | "curvy";
export type FitPreference = "tailored" | "regular" | "relaxed";

export interface SizeChartRow {
  size: string;
  minHeightCm: number;
  maxHeightCm: number;
  minWeightKg: number;
  maxWeightKg: number;
  chestCm: string;
  waistCm: string;
}

export interface SizeProfile {
  heightCm: number;
  weightKg: number;
  bodyShape: BodyShape;
  fit: FitPreference;
}

export interface SizeAdvisorProps {
  storageKey?: string;
  sizeChart?: SizeChartRow[];
  onRecommend?: (result: { size: string; matchPercent: number; profile: SizeProfile }) => void;
  className?: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface PremiumProductPageProps {
  brandName: string;
  title: string;
  subtitle: string;
  price: number;
  shippingEstimate?: number;
  currency?: string;
  locale?: string;
  image?: string;
  imageAlt?: string;
  swatches: ProductSwatch[];
  sizes: string[];
  description: string;
  specs: ProductSpecRow[];
  careNote?: string;
  deliveryNote?: string;
  ctaLabel?: string;
  sizeAdvisorChart?: SizeChartRow[];
  recentlyViewed?: RecentlyViewedItem[];
  onAddToBag?: (selection: { swatch: ProductSwatch; size: string }) => void;
  className?: string;
}
