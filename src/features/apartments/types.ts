import type apartmentDetailTranslations from "@/i18n/apartmentDetail.json";
import type { ApartmentFilterParams } from "@/types/filters";

// Используем ApartmentFilterParams из utils
export type FilterState = ApartmentFilterParams;

export interface ApartmentFilterRecord {
  id: number;
  title: string;
  category?: string;
  type?: string;
  property_status?: string;
  price?: { amount?: number } | null;
  specifications?: {
    bedrooms?: number;
    total_area?: number;
    floor?: number;
    year_built?: number | null;
  } | null;
  location?: { city?: string; region?: string } | null;
  features?: {
    has_terrace?: boolean;
    has_garden?: boolean;
    has_garage?: boolean;
    furnished?: boolean;
    has_air_conditioning?: boolean;
    has_internet?: boolean;
    has_heating?: boolean;
    has_security?: boolean;
  } | null;
}

export interface FilterOptions {
  cities: string[];
  districts: string[];
  propertyTypes: string[];
  conditions: string[];
}

// Определяем интерфейс для недвижимости
export interface PropertyData {
  id: number;
  documentId: string;
  title: string;
  slug: string | null;
  description: string;
  type: "rent" | "sale";
  property_status: "available" | "reserved" | "rented" | "sold";
  featured: boolean;
  category: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  images: Array<{
    id: number;
    url: string;
    width?: number;
    height?: number;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
    };
  }>;
  price?: {
    amount: number;
    currency: string;
    period: string;
  } | null;
  location?: {
    address: string;
    city: string;
    region: string;
    postal_code: string;
    latitude: number;
    longitude: number;
  } | null;
  features?: {
    has_pool: boolean;
    has_garden: boolean;
    has_garage: boolean;
    has_terrace: boolean;
    has_security: boolean;
    has_air_conditioning: boolean;
    has_heating: boolean;
    has_internet: boolean;
    furnished: boolean;
    additional_features?: string | null;
  } | null;
  specifications?: {
    total_area: number;
    living_area: number;
    bedrooms: number;
    bathrooms: number;
    floor: number;
    total_floors: number;
    year_built?: number | null;
    parking_spaces?: number | null;
  } | null;
  contact?: {
    name: string;
    email: string;
    phone: string;
    whatsapp?: string;
    telegram?: string;
    preferred_contact: string;
  } | null;
  rental_terms?: {
    minimum_stay: number;
    maximum_stay: number;
    deposit_amount: number;
    utilities_included: boolean;
    pets_allowed: boolean;
    smoking_allowed: boolean;
    additional_terms?: string | null;
  } | null;
  sale_terms?: {
    price: number;
    currency: string;
    payment_terms?: string;
    additional_terms?: string;
  } | null;
}

export type PropertyDescriptionBlock =
  | { type: "paragraph"; lines: string[] }
  | { type: "list"; ordered: boolean; items: string[] };

export type PropertyMapPoint = {
  lat: number;
  lng: number;
  zoom: number;
  label: string;
  precision: PropertyMapPrecision;
  radiusMeters: number;
};

export type NominatimHit = {
  lat?: string;
  lon?: string;
  type?: string;
  address?: { postcode?: string };
};

export type PropertyMapPrecision = "address" | "city" | "district";

export type PropertyMapLocation = {
  address?: string | null;
  city?: string | null;
  region?: string | null;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
};

export type PropertyMapSearch = {
  query: string;
  /** Street queries, most specific first. The geocoder stops at the first hit. */
  queries: string[];
  precision: PropertyMapPrecision;
  label: string;
  /** Town or district to show when a street cannot be placed. */
  areaLabel: string;
  /** Accent-free key used to find a known town center. */
  placeKey: string;
};

export type PropertyDetailCopy = (typeof apartmentDetailTranslations)["en"];

/** Strapi-supplied labels used by the apartment results grid. */
export interface ApartmentCardTranslations {
  available: string;
  viewDetails: string;
  bookNow: string;
  contact: string;
  apartmentDescription: string;
  apartment: string;
  house: string;
  plot: string;
  studio: string;
  room: string;
  rooms: string;
  sqm: string;
  perMonth: string;
  perDay: string;
  perTotal: string;
  balcony: string;
  terrace: string;
  garden: string;
  parking: string;
  furnished: string;
  airConditioner: string;
  wifi: string;
  washingMachine: string;
  dishwasher: string;
  pool: string;
  garage: string;
  heating: string;
  internet: string;
  security: string;
  from: string;
}
