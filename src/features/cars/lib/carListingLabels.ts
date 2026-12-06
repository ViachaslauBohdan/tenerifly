import type { CarData, CarsTranslations } from "@/features/cars/types";

export function getImageUrl(car: CarData) {
  if (car.images && car.images.length > 0) {
    // Если URL уже полный (начинается с http), возвращаем как есть
    if (car.images[0].url.startsWith("http")) {
      return car.images[0].url;
    }
    // Если URL относительный, добавляем базовый URL Strapi
    const apiUrl =
      process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
    return `${apiUrl}${car.images[0].url}`;
  }
  return "/placeholder.svg?height=200&width=300";
}

export function getFuelType(car: CarData, translations: CarsTranslations) {
  if (car.specifications && car.specifications.fuel) {
    switch (car.specifications.fuel) {
      case "petrol":
      case "gasoline":
        return translations.petrol;
      case "diesel":
        return translations.diesel;
      case "hybrid":
        return translations.hybrid;
      case "electric":
        return translations.electric;
      default:
        return car.specifications.fuel;
    }
  }
  return "—";
}

export function getSeats(car: CarData) {
  if (car.specifications && car.specifications.seats) {
    return car.specifications.seats;
  }
  return "—";
}

export function getYear(car: CarData) {
  if (car.specifications && car.specifications.year) {
    return car.specifications.year;
  }
  return new Date(car.createdAt).getFullYear();
}

export function getStatusText(status: string, translations: CarsTranslations) {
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

export function getSeatsText(language: string) {
  switch (language) {
    case "en":
      return "seats";
    case "ru":
      return "места";
    case "pl":
      return "miejsca";
    case "fr":
      return "places";
    case "ua":
      return "місця";
    default:
      return "seats";
  }
}
