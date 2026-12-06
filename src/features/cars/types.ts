import type carDetailTranslations from "@/i18n/carsDetail.json";
import type carsTranslations from "@/i18n/cars.json";

export interface FilterState {
  brand: string;
  model: string;
  yearFrom: string;
  yearTo: string;
  priceFrom: string;
  priceTo: string;
  mileageFrom: string;
  mileageTo: string;
  fuel: string;
  transmission: string;
  bodyType: string;
  color: string;
  doors: string;
  seats: string;
  powerFrom: string;
  powerTo: string;
  location: string;
  availableFrom: string;
  airConditioner: boolean;
  rearCamera: boolean;
  multimedia: boolean;
  type: string; // rent or sale
  carStatus: string; // available, reserved, sold
  q: string;
}

export interface CarFilterRecord {
  id: number;
  title: string;
  description?: string;
  type?: string;
  car_status?: string;
  specifications?: {
    make?: string;
    model?: string;
    color?: string;
    year?: number;
    mileage?: number;
    fuel?: string;
    transmission?: string;
    power?: number;
    doors?: number;
    seats?: number;
    body_type?: string;
  } | null;
  location?: { city?: string; region?: string | null } | null;
  rental_prices?: { day_1?: number } | null;
  features?: {
    air_conditioning?: boolean;
    parking_sensors?: boolean;
    bluetooth?: boolean;
  } | null;
}

export type CarsTranslationKey = Exclude<
  keyof (typeof carsTranslations)["en"],
  "tenerifeLocations"
>;

export type CarsTranslations = Partial<Record<CarsTranslationKey, string>>;

export interface FilterOptions {
  brands: string[];
  models: string[];
  fuels: string[];
  transmissions: string[];
  seats: string[];
}

export interface CarData {
  id: number;
  documentId: string;
  title: string;
  slug: string | null;
  description: string;
  type: "rent" | "sale";
  car_status: "available" | "reserved" | "rented" | "sold";
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale?: string;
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
  rental_prices?: {
    day_1: number;
    day_3?: number;
    day_7?: number;
    month?: number;
    currency: string;
  } | null;
  specifications?: {
    make: string;
    model: string;
    year: number;
    mileage?: number;
    fuel: string;
    transmission: string;
    power: number;
    seats: number;
    doors: number;
    color: string;
    body_type: string;
    drive_type: string;
  } | null;
  features?: {
    air_conditioning: boolean;
    bluetooth: boolean;
    navigation: boolean;
    parking_sensors: boolean;
    backup_camera?: boolean;
    other_features?: string;
  } | null;
  location?: {
    city: string;
    region?: string | null;
    address: string;
  } | null;
  contact?: {
    name: string;
    email: string;
    phone: string;
    whatsapp?: string;
    telegram?: string;
    preferred_contact: string;
  } | null;
}

/** Segments that exist on rentacar.canarias.com (en/de/fr/ru); others fall back to en. */
export type CanariasRentacarPath = "en" | "de" | "fr" | "ru";

export type CarDetailCopy = (typeof carDetailTranslations)["en"];
