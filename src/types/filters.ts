
export interface UseFilterSyncOptions {
  pageType: "apartments" | "cars" | "tours";
  filters: BaseFilterParams;
  onFiltersChange: (filters: BaseFilterParams) => void;
  onFiltersChanged?: () => void;
}

// Утилиты для работы с фильтрами и URL параметрами

// Базовый интерфейс для фильтров
export interface BaseFilterParams {
  [key: string]: string | string[] | number | boolean | undefined;
}

// Интерфейс для фильтров апартаментов
export interface ApartmentFilterParams {
  propertyType: string;
  rooms: string;
  areaFrom: string;
  areaTo: string;
  priceFrom: string;
  priceTo: string;
  floorFrom: string;
  floorTo: string;
  yearBuiltFrom: string;
  yearBuiltTo: string;
  condition: string;
  city: string;
  district: string;
  balcony: boolean;
  terrace: boolean;
  garden: boolean;
  parking: boolean;
  furnished: boolean;
  airConditioner: boolean;
  wifi: boolean;
  washingMachine: boolean;
  dishwasher: boolean;
  type: string;
  propertyStatus: string;
  q: string;
  [key: string]: string | string[] | number | boolean | undefined;
}

// Интерфейс для фильтров автомобилей
export interface CarFilterParams {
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
  bluetooth: boolean;
  gps: boolean;
  type: string;
  carStatus: string;
  q: string;
  [key: string]: string | string[] | number | boolean | undefined;
}

// Интерфейс для фильтров туров
export interface TourFilterParams {
  location: string;
  tourType: string;
  priceFrom: string;
  priceTo: string;
  duration: string;
  durationType: string;
  availableFrom: string;
  language: string;
  category: string;
  groupSize: string;
  difficulty: string;
  rating: string;
  transport: boolean;
  meals: boolean;
  tickets: boolean;
  [key: string]: string | string[] | number | boolean | undefined;
}

// Общий тип для всех фильтров
export type FilterParams =
  | ApartmentFilterParams
  | CarFilterParams
  | TourFilterParams;
