"use client";

import { useState, useEffect, useRef } from "react";
import { CatalogFilterMoreToggle } from "@/components/CatalogFilterMoreToggle";
import { carSeatsFilterLabel, carTransmissionLabel } from "@/features/cars/lib/carSpecLabels";
import carsTranslations from "@/i18n/cars.json";
import { carFilterOptions, filterCars } from "@/features/cars/lib/carFilters";
import type { CarFilterRecord, CarsTranslationKey, CarsTranslations, FilterOptions, FilterState } from "@/features/cars/types";

function isCarsTranslationKey(key: string): key is CarsTranslationKey {
  return key !== "tenerifeLocations" && key in carsTranslations.en;
}

interface CarsFilterProps<T extends CarFilterRecord> {
  filters: FilterState;
  onFilterChange: (key: string, value: string | boolean) => void;
  onResetFilters: () => void;
  onCarsUpdate: (cars: T[]) => void;
  translations: CarsTranslations;
  locale?: string;
  allCars: T[];
}

export default function CarsFilter<T extends CarFilterRecord>({
  filters,
  onFilterChange,
  onResetFilters,
  onCarsUpdate,
  translations: t,
  locale = "en",
  allCars,
}: CarsFilterProps<T>) {
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    brands: [],
    models: [],
    fuels: [],
    transmissions: [],
    seats: [],
  });
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const activeFilterCount = Object.entries(filters).filter(([key, value]) => {
    if (key === "q") return false;
    if (typeof value === "boolean") return value;
    if (typeof value === "string") return value !== "";
    if (typeof value === "number") return value > 0;
    return false;
  }).length;

  const hasHiddenActiveFilters = Boolean(
    filters.model ||
      filters.yearFrom ||
      filters.yearTo ||
      filters.priceFrom ||
      filters.priceTo ||
      filters.fuel
  );

  useEffect(() => {
    if (hasHiddenActiveFilters) {
      setFiltersExpanded(true);
    }
  }, [hasHiddenActiveFilters]);

  // Загрузка опций фильтров из переданных данных
  useEffect(() => {
    if (allCars && allCars.length > 0) {
      setFilterOptions(carFilterOptions(allCars));
    }
  }, [allCars]);


  const onCarsUpdateRef = useRef(onCarsUpdate);
  onCarsUpdateRef.current = onCarsUpdate;

  useEffect(() => {
    if (!allCars || allCars.length === 0) {
      return;
    }

    onCarsUpdateRef.current(filterCars(allCars, filters));
  }, [filters, allCars]);

  const visibleModels = filters.brand
    ? [
        ...new Set(
          allCars
            .filter((car) => car.specifications?.make === filters.brand)
            .map((car) => car.specifications?.model)
            .filter((value): value is string => Boolean(value))
        ),
      ].sort()
    : filterOptions.models;

  const fieldClass = "min-w-[12.5rem] flex-1";
  const controlClass =
    "h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-900/5";

  const fuelLabel = (value: string) => {
    const key = value.trim().toLowerCase();
    return (isCarsTranslationKey(key) && t[key]) || value;
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-3">
        <div className={fieldClass}>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
            {t.brand}
          </label>
          <select
            value={filters.brand}
            onChange={(e) => onFilterChange("brand", e.target.value)}
            className={controlClass}
          >
            <option value="">{t.allBrands}</option>
            {filterOptions.brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className={fieldClass}>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
            {t.transmission}
          </label>
          <select
            value={filters.transmission}
            onChange={(e) => onFilterChange("transmission", e.target.value)}
            className={controlClass}
          >
            <option value="">{t.any}</option>
            {filterOptions.transmissions.map((transmission) => (
              <option key={transmission} value={transmission}>
                {carTransmissionLabel(transmission, locale)}
              </option>
            ))}
          </select>
        </div>

        <div className={fieldClass}>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
            {carSeatsFilterLabel(locale)}
          </label>
          <select
            value={filters.seats}
            onChange={(e) => onFilterChange("seats", e.target.value)}
            className={controlClass}
          >
            <option value="">{t.any}</option>
            {filterOptions.seats.map((seats) => (
              <option key={seats} value={seats}>
                {seats}
              </option>
            ))}
          </select>
        </div>

        <CatalogFilterMoreToggle
          expanded={filtersExpanded}
          showMoreLabel={t.showMoreFilters ?? ""}
          showLessLabel={t.showLessFilters ?? ""}
          onToggle={() => setFiltersExpanded((open) => !open)}
          className="h-11 shrink-0 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        />

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="h-11 rounded-xl px-3 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            {t.resetFilters}
          </button>
        )}
      </div>

      {filtersExpanded && (
        <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-slate-100 pt-4">
          <div className={fieldClass}>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
              {t.fuelType}
            </label>
            <select
              value={filters.fuel}
              onChange={(e) => onFilterChange("fuel", e.target.value)}
              className={controlClass}
            >
              <option value="">{t.any}</option>
              {filterOptions.fuels.map((fuel) => (
                <option key={fuel} value={fuel}>
                  {fuelLabel(fuel)}
                </option>
              ))}
            </select>
          </div>

          <div className={fieldClass}>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
              {t.pricePerDay}
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                placeholder={t.from}
                value={filters.priceFrom}
                onChange={(e) => onFilterChange("priceFrom", e.target.value)}
                className={controlClass}
              />
              <input
                type="number"
                min="0"
                placeholder={t.to}
                value={filters.priceTo}
                onChange={(e) => onFilterChange("priceTo", e.target.value)}
                className={controlClass}
              />
            </div>
          </div>

          <div className={fieldClass}>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
              {t.yearOfManufacture}
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1990"
                max="2030"
                placeholder={t.from}
                value={filters.yearFrom}
                onChange={(e) => onFilterChange("yearFrom", e.target.value)}
                className={controlClass}
              />
              <input
                type="number"
                min="1990"
                max="2030"
                placeholder={t.to}
                value={filters.yearTo}
                onChange={(e) => onFilterChange("yearTo", e.target.value)}
                className={controlClass}
              />
            </div>
          </div>

          <div className={fieldClass}>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
              {t.model}
            </label>
            <select
              value={filters.model}
              onChange={(e) => onFilterChange("model", e.target.value)}
              className={controlClass}
            >
              <option value="">{t.allModels}</option>
              {visibleModels.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  );
}
