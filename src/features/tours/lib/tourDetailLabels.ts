import type { TourData, TourDetailCopy } from "@/features/tours/types";

export function getAllImageUrls(tour: TourData) {
  if (tour.images && tour.images.length > 0) {
    return tour.images.map((img) => {
      // Если URL уже полный (начинается с http), возвращаем как есть
      if (img.url.startsWith("http")) {
        return img.url;
      }
      // Если URL относительный, добавляем базовый URL Strapi
      const apiUrl =
        process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
      return `${apiUrl}${img.url}`;
    });
  }
  return ["/placeholder.svg?height=400&width=600"];
}

export function getPrice(tour: TourData) {
  if (tour.price && tour.price.amount) {
    return tour.price.amount;
  }
  return 0;
}

export function getCurrency(tour: TourData) {
  if (tour.price && tour.price.currency) {
    return tour.price.currency;
  }
  return "EUR";
}

export function getLocation(tour: TourData) {
  if (tour.location) {
    const parts = [];
    if (tour.location.city) parts.push(tour.location.city);
    if (tour.location.region) parts.push(tour.location.region);
    return parts.join(", ") || tour.location.address || "—";
  }
  return "—";
}

export function getLanguageText(tourLanguage: string, t: TourDetailCopy) {
  switch (tourLanguage) {
    case "EN":
      return t.english;
    case "ES":
      return t.spanish;
    case "DE":
      return t.german;
    case "FR":
      return t.french;
    case "RU":
      return t.russian;
    default:
      return tourLanguage;
  }
}

export function getDurationText(duration: string, t: TourDetailCopy) {
  const hours = parseInt(duration);
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return `${days} ${days === 1 ? t.days.slice(0, -1) : t.days}`;
  }
  return `${hours} ${t.hours}`;
}

export function getPriceText(tour: TourData) {
  const price = getPrice(tour);
  const currency = getCurrency(tour);
  return `${currency} ${price}`;
}
