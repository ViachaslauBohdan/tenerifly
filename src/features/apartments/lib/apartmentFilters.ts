import { catalogSearchQuery, matchesCatalogName } from "@/lib/catalogSearch";
import {
  normalizeApartmentCity,
  sanitizeApartmentRegion,
} from "@/features/apartments/lib/locationNormalization";
import type { ApartmentFilterRecord, FilterOptions, FilterState } from "@/features/apartments/types";

/** Returns the apartments that match every active catalog filter. */
export function filterApartments<T extends ApartmentFilterRecord>(
  apartments: T[],
  filterState: FilterState
): T[] {
  const query = catalogSearchQuery(filterState.q);
  return apartments.filter((property) => {
    if ((property.type ?? "").trim().toLowerCase() === "sale") {
      return false;
    }
    if (!matchesCatalogName(query, property.title)) {
      return false;
    }

    // Фильтр по типу недвижимости
    if (
      filterState.propertyType &&
      filterState.propertyType !== "" &&
      property.category !== filterState.propertyType
    ) {
      return false;
    }

    // Фильтр по количеству комнат
    if (
      filterState.rooms &&
      filterState.rooms !== "" &&
      property.specifications?.bedrooms?.toString() !== filterState.rooms
    ) {
      return false;
    }

    // Фильтр по площади
    if (
      filterState.areaFrom &&
      property.specifications?.total_area &&
      property.specifications.total_area < parseInt(filterState.areaFrom)
    ) {
      return false;
    }
    if (
      filterState.areaTo &&
      property.specifications?.total_area &&
      property.specifications.total_area > parseInt(filterState.areaTo)
    ) {
      return false;
    }

    // Фильтр по цене
    if (
      filterState.priceFrom &&
      property.price?.amount &&
      property.price.amount < parseInt(filterState.priceFrom)
    ) {
      return false;
    }
    if (
      filterState.priceTo &&
      property.price?.amount &&
      property.price.amount > parseInt(filterState.priceTo)
    ) {
      return false;
    }

    // Фильтр по этажу
    if (
      filterState.floorFrom &&
      property.specifications?.floor &&
      property.specifications.floor < parseInt(filterState.floorFrom)
    ) {
      return false;
    }
    if (
      filterState.floorTo &&
      property.specifications?.floor &&
      property.specifications.floor > parseInt(filterState.floorTo)
    ) {
      return false;
    }

    // Фильтр по году постройки
    if (
      filterState.yearBuiltFrom &&
      property.specifications?.year_built &&
      property.specifications.year_built <
        parseInt(filterState.yearBuiltFrom)
    ) {
      return false;
    }
    if (
      filterState.yearBuiltTo &&
      property.specifications?.year_built &&
      property.specifications.year_built > parseInt(filterState.yearBuiltTo)
    ) {
      return false;
    }

    // Фильтр по типу (аренда/продажа)
    if (
      filterState.type &&
      filterState.type !== "" &&
      property.type !== filterState.type
    ) {
      return false;
    }

    // Фильтр по статусу недвижимости
    if (
      filterState.propertyStatus &&
      filterState.propertyStatus !== "" &&
      property.property_status !== filterState.propertyStatus
    ) {
      return false;
    }

    // Фильтр по городу
    if (filterState.city && filterState.city !== "") {
      const normalizedCity = normalizeApartmentCity(property.location?.city);
      const targetCity = normalizeApartmentCity(filterState.city) || filterState.city;
      if (normalizedCity !== targetCity) {
        return false;
      }
    }

    // Фильтр по району
    if (filterState.district && filterState.district !== "") {
      const normalizedRegion = sanitizeApartmentRegion(property.location?.region);
      const targetRegion =
        sanitizeApartmentRegion(filterState.district) || filterState.district;
      if (normalizedRegion !== targetRegion) {
        return false;
      }
    }

    // Фильтры по функциям
    if (filterState.balcony && !property.features?.has_terrace) {
      return false;
    }
    if (filterState.terrace && !property.features?.has_terrace) {
      return false;
    }
    if (filterState.garden && !property.features?.has_garden) {
      return false;
    }
    if (filterState.parking && !property.features?.has_garage) {
      return false;
    }
    if (filterState.furnished && !property.features?.furnished) {
      return false;
    }
    if (
      filterState.airConditioner &&
      !property.features?.has_air_conditioning
    ) {
      return false;
    }
    if (filterState.wifi && !property.features?.has_internet) {
      return false;
    }
    // Исправляем логику для washingMachine и dishwasher
    if (filterState.washingMachine && !property.features?.has_heating) {
      return false;
    }
    if (filterState.dishwasher && !property.features?.has_security) {
      return false;
    }

    return true;
  });
}

/** Distinct select options (cities, districts, property types) found in the catalog. */
export function apartmentFilterOptions(
  properties: ApartmentFilterRecord[]
): FilterOptions {
  const active = properties.filter(
    (property) => (property.type ?? "").trim().toLowerCase() !== "sale"
  );

  // Извлекаем уникальные значения для фильтров
  const cities: string[] = [
    ...new Set(
      active
        .map((property) => normalizeApartmentCity(property.location?.city))
        .filter((value) => value.length > 0)
    ),
  ].sort();

  const districts: string[] = [
    ...new Set(
      active
        .map((property) => sanitizeApartmentRegion(property.location?.region))
        .filter((value) => value.length > 0)
    ),
  ].sort();

  const propertyTypes: string[] = [
    ...new Set(
      active
        .map((property) => property.category)
        .filter(
          (value): value is string =>
            Boolean(value) && typeof value === "string"
        )
    ),
  ].sort();

  const conditions = ["new", "good", "needs_repair"]; // Фиксированные значения состояния

  return {
    cities,
    districts,
    propertyTypes,
    conditions,
  };
}
