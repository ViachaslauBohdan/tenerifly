import {
  normalizeApartmentCity,
  sanitizeApartmentRegion,
} from "@/features/apartments/lib/locationNormalization";
import type { ApartmentCardTranslations, PropertyData } from "@/features/apartments/types";

export function getImageUrl(property: PropertyData) {
  if (property.images && property.images.length > 0) {
    // Если URL уже полный (начинается с http), возвращаем как есть
    if (property.images[0].url.startsWith("http")) {
      return property.images[0].url;
    }
    // Если URL относительный, добавляем базовый URL Strapi
    const apiUrl =
      process.env.NEXT_PUBLIC_STRAPI_API_URL ||
      "https://tenerifly-strapi-production.up.railway.app";
    return `${apiUrl}${property.images[0].url}`;
  }
  return "/placeholder.svg?height=200&width=300";
}

export function getCurrency(property: PropertyData) {
  // Price label already includes currency symbol when using formatPropertyPriceLabel.
  if (property.price && property.price.amount) {
    return "";
  }
  return "EUR";
}

export function getLocation(property: PropertyData) {
  if (property.location) {
    const parts = [];
    const city = normalizeApartmentCity(property.location.city);
    const region = sanitizeApartmentRegion(property.location.region);
    if (city) parts.push(city);
    if (region) parts.push(region);
    return parts.join(", ") || "—";
  }
  return "—";
}

export function getPropertyType(property: PropertyData, translations: ApartmentCardTranslations) {
  if (property.category) {
    switch (property.category) {
      case "apartment":
        return translations.apartment;
      case "house":
        return translations.house;
      case "plot":
        return translations.plot;
      default:
        return property.category;
    }
  }
  return "—";
}

export function getRoomsText(property: PropertyData, translations: ApartmentCardTranslations) {
  if (
    property.specifications &&
    property.specifications.bedrooms !== undefined
  ) {
    const rooms = property.specifications.bedrooms;
    if (rooms === 0) return translations.studio;
    return `${rooms} ${rooms === 1 ? translations.room : translations.rooms}`;
  }
  return "—";
}

export function getArea(property: PropertyData, translations: ApartmentCardTranslations) {
  if (property.specifications && property.specifications.total_area) {
    return `${property.specifications.total_area} ${translations.sqm}`;
  }
  return "—";
}

export function getFloor(property: PropertyData) {
  if (property.specifications && property.specifications.floor) {
    return property.specifications.floor;
  }
  return "—";
}

export function getStatusText(status: string, translations: ApartmentCardTranslations) {
  switch (status) {
    case "available":
      return translations.available;
    case "reserved":
      return "RESERVED";
    case "rented":
      return "RENTED";
    case "sold":
      return "SOLD";
    default:
      return status.toUpperCase();
  }
}

export function getStatusColor(status: string) {
  switch (status) {
    case "available":
      return "bg-green-100 text-green-800";
    case "reserved":
      return "bg-yellow-100 text-yellow-800";
    case "rented":
      return "bg-red-100 text-red-800";
    case "sold":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export function getFeatures(property: PropertyData, translations: ApartmentCardTranslations) {
  const features = [];
  if (property.features) {
    if (property.features.has_pool) features.push(translations.pool);
    if (property.features.has_garden) features.push(translations.garden);
    if (property.features.has_garage) features.push(translations.garage);
    if (property.features.has_terrace) features.push(translations.terrace);
    if (property.features.has_air_conditioning)
      features.push(translations.airConditioner);
    if (property.features.has_heating) features.push(translations.heating);
    if (property.features.has_internet) features.push(translations.internet);
    if (property.features.furnished) features.push(translations.furnished);
    if (property.features.has_security) features.push(translations.security);
  }

  if (features.length === 0) {
    return ["—"];
  }

  return features;
}

export function getFloorText(language: string) {
  switch (language) {
    case "en":
      return "Floor";
    case "ru":
      return "Этаж";
    case "pl":
      return "Piętro";
    case "fr":
      return "Étage";
    case "ua":
      return "Поверх";
    default:
      return "Floor";
  }
}
