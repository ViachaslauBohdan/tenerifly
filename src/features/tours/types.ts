import type { Locale } from "@/types/locale";
import type tourDetailTranslations from "@/i18n/tourDetail.json";

export interface TourData {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  descriptionNeedsTranslation?: boolean;
  duration: string;
  language: string;
  available_days: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  images: Array<{
    id: number;
    url: string;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
    };
  }>;
  location?: {
    address: string;
    city: string;
    region: string;
    postal_code: string;
    latitude: number | null;
    longitude: number | null;
  } | null;
  price?: {
    amount: number;
    currency: string;
    period: string;
  } | null;
  contact?: {
    name: string;
    email: string;
    phone: string;
    whatsapp: string;
    telegram: string;
    preferred_contact: string;
  } | null;
}

export type TourLang = Locale;

export type MainBundle = {
  sections?: {
    excursions?: {
      title?: string;
      subtitle?: string;
      intermediaryNotice?: string;
    };
  };
};

/**
 * Map Strapi `excursion` documents to the flat "tour card" shape used by /tours UI.
 */

export type NormalizedExcursionTour = {
  id: number;
  documentId: string;
  name: string;
  title: string;
  slug: string;
  description: string;
  duration: string;
  language: string;
  available_days: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  images: Array<{
    id: number;
    url: string;
    formats?: { thumbnail?: { url: string }; small?: { url: string } };
  }>;
  location: {
    address: string;
    city: string;
    region: string;
    postal_code: string;
    latitude: number | null;
    longitude: number | null;
  } | null;
  price: {
    amount: number;
    currency: string;
    period: string;
  };
  contact: null;
  category?: string;
  descriptionNeedsTranslation?: boolean;
  features?: unknown;
  available?: boolean;
  isPopular?: boolean;
  maxGroupSize?: number;
};

/** Subset of tour filter state for in-memory filtering (legacy `/tours` API). */
export type TourListFilterInput = {
  location?: string;
  priceFrom?: string;
  priceTo?: string;
  duration?: string;
  language?: string;
};

/** Tour detail page copy for one locale. */
export type TourDetailCopy = (typeof tourDetailTranslations)["en"];
