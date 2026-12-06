import { localeContentKey } from "@/lib/locale";
import { type CarFilterParams } from "@/types/filters";
import { parseUrlParamsExcludingPagination } from "@/lib/filterUtils";

export const getLoadingCarsText = (language: string) => {
  const texts: Record<string, string> = {
    en: "Loading cars...",
    ru: "Загрузка автомобилей...",
    pl: "Ładowanie samochodów...",
    fr: "Chargement des voitures...",
    uk: "Завантаження автомобілів...",    ua: "Завантаження автомобілів...",
    de: "Autos werden geladen...",
    es: "Cargando coches...",
  };
  return texts[localeContentKey(language)] || texts.en;
};

export const DEFAULT_CAR_FILTERS: CarFilterParams = {
  brand: "",
  model: "",
  yearFrom: "",
  yearTo: "",
  priceFrom: "",
  priceTo: "",
  mileageFrom: "",
  mileageTo: "",
  fuel: "",
  transmission: "",
  bodyType: "",
  color: "",
  doors: "",
  seats: "",
  powerFrom: "",
  powerTo: "",
  location: "",
  availableFrom: "",
  airConditioner: false,
  rearCamera: false,
  multimedia: false,
  bluetooth: false,
  gps: false,
  type: "",
  carStatus: "",
  q: "",
};

export function carFiltersFromSearchParams(
  params: URLSearchParams | null
): CarFilterParams {
  if (!params) return { ...DEFAULT_CAR_FILTERS };
  const urlFilters = parseUrlParamsExcludingPagination(params);
  return {
    brand: (urlFilters.brand as string) || "",
    model: (urlFilters.model as string) || "",
    yearFrom: (urlFilters.yearFrom as string) || "",
    yearTo: (urlFilters.yearTo as string) || "",
    priceFrom: (urlFilters.priceFrom as string) || "",
    priceTo: (urlFilters.priceTo as string) || "",
    mileageFrom: (urlFilters.mileageFrom as string) || "",
    mileageTo: (urlFilters.mileageTo as string) || "",
    fuel: (urlFilters.fuel as string) || "",
    transmission: (urlFilters.transmission as string) || "",
    bodyType: (urlFilters.bodyType as string) || "",
    color: (urlFilters.color as string) || "",
    doors: (urlFilters.doors as string) || "",
    seats:
      urlFilters.seats === undefined || urlFilters.seats === null
        ? ""
        : String(urlFilters.seats),
    powerFrom: (urlFilters.powerFrom as string) || "",
    powerTo: (urlFilters.powerTo as string) || "",
    location: (urlFilters.location as string) || "",
    availableFrom: (urlFilters.availableFrom as string) || "",
    airConditioner: (urlFilters.airConditioner as boolean) || false,
    rearCamera: (urlFilters.rearCamera as boolean) || false,
    multimedia: (urlFilters.multimedia as boolean) || false,
    bluetooth: (urlFilters.bluetooth as boolean) || false,
    gps: (urlFilters.gps as boolean) || false,
    type: (urlFilters.type as string) || "",
    carStatus: (urlFilters.carStatus as string) || "",
    q: typeof urlFilters.q === "string" ? urlFilters.q : "",
  };
}

export const getFoundCarsText = (locale: string): string => {
  const texts: Record<string, string> = {
    en: "Found cars",
    ru: "Найдено автомобилей",
    pl: "Znaleziono samochodów",
    fr: "Voitures trouvées",
    uk: "Знайдено автомобілів",    ua: "Знайдено автомобілів",
    de: "Gefundene Autos",
    es: "Coches encontrados",
  };
  return texts[locale] || texts.en;
};

export const getFilterActiveText = (locale: string): string => {
  const texts: Record<string, string> = {
    en: "🔍 Filter active",
    ru: "🔍 Фильтр активен",
    pl: "🔍 Filtr aktywny",
    fr: "🔍 Filtre actif",
    uk: "🔍 Фільтр активний",    ua: "🔍 Фільтр активний",
    de: "🔍 Filter aktiv",
    es: "🔍 Filtro activo",
  };
  return texts[locale] || texts.en;
};
