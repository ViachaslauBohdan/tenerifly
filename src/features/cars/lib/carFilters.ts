import { catalogSearchQuery, matchesCatalogSearch } from "@/lib/catalogSearch";
import type { CarFilterRecord, FilterOptions, FilterState } from "@/features/cars/types";

/** Returns the cars that match every active catalog filter. */
export function filterCars<T extends CarFilterRecord>(cars: T[], filterState: FilterState): T[] {
  const query = catalogSearchQuery(filterState.q);
  return cars.filter((car) => {
    if ((car.type ?? "").trim().toLowerCase() === "sale") {
      return false;
    }
    if (
      !matchesCatalogSearch(query, [
        car.title,
        car.description,
        car.specifications?.make,
        car.specifications?.model,
        car.location?.city,
        car.location?.region,
      ])
    ) {
      return false;
    }

    // Фильтр по марке
    if (
      filterState.brand &&
      car.specifications?.make !== filterState.brand
    ) {
      return false;
    }

    // Фильтр по модели
    if (
      filterState.model &&
      car.specifications?.model !== filterState.model
    ) {
      return false;
    }

    // Фильтр по году
    if (
      filterState.yearFrom &&
      car.specifications?.year &&
      car.specifications.year < parseInt(filterState.yearFrom)
    ) {
      return false;
    }
    if (
      filterState.yearTo &&
      car.specifications?.year &&
      car.specifications.year > parseInt(filterState.yearTo)
    ) {
      return false;
    }

    // Фильтр по пробегу
    if (
      filterState.mileageFrom &&
      car.specifications?.mileage &&
      car.specifications.mileage < parseInt(filterState.mileageFrom)
    ) {
      return false;
    }
    if (
      filterState.mileageTo &&
      car.specifications?.mileage &&
      car.specifications.mileage > parseInt(filterState.mileageTo)
    ) {
      return false;
    }

    // Фильтр по цене за день
    if (
      filterState.priceFrom &&
      car.rental_prices?.day_1 &&
      car.rental_prices.day_1 < parseInt(filterState.priceFrom)
    ) {
      return false;
    }
    if (
      filterState.priceTo &&
      car.rental_prices?.day_1 &&
      car.rental_prices.day_1 > parseInt(filterState.priceTo)
    ) {
      return false;
    }

    // Фильтр по топливу
    if (filterState.fuel && car.specifications?.fuel !== filterState.fuel) {
      return false;
    }

    // Фильтр по коробке передач
    if (
      filterState.transmission &&
      car.specifications?.transmission !== filterState.transmission
    ) {
      return false;
    }

    if (
      filterState.seats &&
      String(car.specifications?.seats ?? "") !== String(filterState.seats)
    ) {
      return false;
    }

    // Фильтр по типу кузова
    if (
      filterState.bodyType &&
      car.specifications?.body_type !== filterState.bodyType
    ) {
      return false;
    }

    // Фильтр по цвету
    if (
      filterState.color &&
      car.specifications?.color !== filterState.color
    ) {
      return false;
    }

    // Фильтр по количеству дверей
    if (
      filterState.doors &&
      car.specifications?.doors &&
      car.specifications.doors.toString() !== filterState.doors
    ) {
      return false;
    }

    // Фильтр по мощности
    if (
      filterState.powerFrom &&
      car.specifications?.power &&
      car.specifications.power < parseInt(filterState.powerFrom)
    ) {
      return false;
    }
    if (
      filterState.powerTo &&
      car.specifications?.power &&
      car.specifications.power > parseInt(filterState.powerTo)
    ) {
      return false;
    }

    // Фильтр по типу (аренда/продажа)
    if (filterState.type && car.type !== filterState.type) {
      return false;
    }

    // Фильтр по статусу автомобиля
    if (filterState.carStatus && car.car_status !== filterState.carStatus) {
      return false;
    }

    // Фильтр по городу
    if (
      filterState.location &&
      car.location?.city !== filterState.location
    ) {
      return false;
    }

    // Фильтры по функциям
    if (filterState.airConditioner && !car.features?.air_conditioning) {
      return false;
    }
    if (filterState.rearCamera && !car.features?.parking_sensors) {
      return false;
    }
    if (filterState.multimedia && !car.features?.bluetooth) {
      return false;
    }

    return true;
  });
}

/** Distinct select options (brands, models, fuels, transmissions, seats) found in the catalog. */
export function carFilterOptions(cars: CarFilterRecord[]): FilterOptions {
  const active = cars.filter(
    (car) => (car.type ?? "").trim().toLowerCase() !== "sale"
  );

  // Извлекаем уникальные значения для фильтров
  const brands: string[] = [
    ...new Set(
      active
        .map((car) => car.specifications?.make)
        .filter(
          (value): value is string =>
            Boolean(value) && typeof value === "string"
        )
    ),
  ].sort();

  const models: string[] = [
    ...new Set(
      active
        .map((car) => car.specifications?.model)
        .filter(
          (value): value is string =>
            Boolean(value) && typeof value === "string"
        )
    ),
  ].sort();

  const fuels: string[] = [
    ...new Set(
      active
        .map((car) => car.specifications?.fuel)
        .filter(
          (value): value is string =>
            Boolean(value) && typeof value === "string"
        )
    ),
  ].sort();

  const transmissions: string[] = [
    ...new Set(
      active
        .map((car) => car.specifications?.transmission)
        .filter(
          (value): value is string =>
            Boolean(value) && typeof value === "string"
        )
    ),
  ].sort();

  const seats: string[] = [
    ...new Set(
      active
        .map((car) => car.specifications?.seats)
        .filter((value): value is number => typeof value === "number")
        .map((value) => String(value))
    ),
  ].sort((left, right) => Number(left) - Number(right));

  return {
    brands,
    models,
    fuels,
    transmissions,
    seats,
  };
}
