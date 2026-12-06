import { type ApartmentFilterParams } from "@/types/filters";

export const DEFAULT_APARTMENT_FILTERS: ApartmentFilterParams = {
  propertyType: "",
  rooms: "",
  areaFrom: "",
  areaTo: "",
  priceFrom: "",
  priceTo: "",
  floorFrom: "",
  floorTo: "",
  yearBuiltFrom: "",
  yearBuiltTo: "",
  condition: "",
  city: "",
  district: "",
  balcony: false,
  terrace: false,
  garden: false,
  parking: false,
  furnished: false,
  airConditioner: false,
  wifi: false,
  washingMachine: false,
  dishwasher: false,
  type: "",
  propertyStatus: "",
  q: "",
};

export const getLoadingPropertiesText = (locale: string) => {
  const texts: Record<string, string> = {
    en: "Loading properties...",
    ru: "Загрузка недвижимости...",
    pl: "Ładowanie nieruchomości...",
    fr: "Chargement des propriétés...",
    uk: "Завантаження нерухомості...",    ua: "Завантаження нерухомості...",
    de: "Immobilien werden geladen...",
    es: "Cargando inmuebles...",
  };
  return texts[locale] || texts.en;
};

export const getFoundPropertiesText = (locale: string): string => {
  const texts: Record<string, string> = {
    en: "Found properties",
    ru: "Найдено объектов",
    pl: "Znaleziono nieruchomości",
    fr: "Propriétés trouvées",
    uk: "Знайдено об'єктів",    ua: "Знайдено об'єктів",
    de: "Gefundene Immobilien",
    es: "Propiedades encontradas",
  };
  return texts[locale] || texts.en;
};
