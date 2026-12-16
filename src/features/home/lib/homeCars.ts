import type { HomeCar } from "@/features/home/types";
import { carFuelLabel, carTransmissionLabel } from "@/features/cars/lib/carSpecLabels";
import type { CarsCurrencyMap } from "@/features/home/types";

export function getHomeCarPrice(car: HomeCar): number {
  const raw = car.rental_prices?.day_1 ?? car.price ?? 0;
  return Number(raw) || 0;
}

export function getHomeCarCurrency(
  car: HomeCar,
  currencyMap: CarsCurrencyMap = {}
): string {
  const currency = car.rental_prices?.currency || "€";
  if (currencyMap[currency]) return currencyMap[currency];
  const symbols: Record<string, string> = { EUR: "€", USD: "$", GBP: "£" };
  return symbols[currency] || currency;
}

export function getHomeCarFeatures(car: HomeCar, locale = "en"): string {
  const fuel = carFuelLabel(car.specifications?.fuel, locale);
  const parts = [
    car.specifications?.make,
    car.specifications?.model,
    fuel || undefined,
    car.specifications?.transmission
      ? carTransmissionLabel(car.specifications.transmission, locale)
      : undefined,
  ].filter(Boolean);
  return parts.join(" • ") || "—";
}
