import type { BaseFilterParams } from "@/types/filters";


/** URL keys handled outside filter state (pagination, etc.). */
export const NON_FILTER_URL_KEYS = new Set(["page"]);

/** Parse search params into filter fields, excluding pagination-only keys. */
export const parseUrlParamsExcludingPagination = (
  searchParams: URLSearchParams
): BaseFilterParams => {
  const all = parseUrlParams(searchParams);
  const out: BaseFilterParams = {};
  for (const [key, value] of Object.entries(all)) {
    if (!NON_FILTER_URL_KEYS.has(key)) {
      out[key] = value;
    }
  }
  return out;
};

// Парсинг URL параметров в объект фильтров
export const parseUrlParams = (
  searchParams: URLSearchParams
): BaseFilterParams => {
  const filters: BaseFilterParams = {};

  for (const [key, value] of searchParams.entries()) {
    if (key === "q") {
      filters[key] = value;
      continue;
    }
    // Обработка булевых значений
    if (value === "true" || value === "false") {
      filters[key] = value === "true";
    }
    // Обработка чисел
    else if (!isNaN(Number(value))) {
      filters[key] = Number(value);
    }
    // Обработка строк
    else {
      filters[key] = value;
    }
  }

  return filters;
};

// Преобразование фильтров в URL параметры
export const filtersToUrlParams = (
  filters: BaseFilterParams
): URLSearchParams => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      if (typeof value === "boolean") {
        if (value) params.append(key, "true");
      } else if (typeof value === "number") {
        params.append(key, value.toString());
      } else if (typeof value === "string") {
        params.append(key, value);
      }
    }
  });

  return params;
};

// Создание URL с фильтрами
export const createFilteredUrl = (
  basePath: string,
  filters: BaseFilterParams
): string => {
  const params = filtersToUrlParams(filters);
  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
};

// Очистка пустых фильтров
export const cleanEmptyFilters = (
  filters: BaseFilterParams
): BaseFilterParams => {
  const cleaned: BaseFilterParams = {};

  Object.entries(filters).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== "" &&
      value !== false
    ) {
      cleaned[key] = value;
    }
  });

  return cleaned;
};

// Получение активных фильтров (непустых)
export const getActiveFilters = (
  filters: BaseFilterParams
): BaseFilterParams => {
  return cleanEmptyFilters(filters);
};
