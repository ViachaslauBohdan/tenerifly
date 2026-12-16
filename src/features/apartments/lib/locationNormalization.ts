const REJECTED_REGIONS = new Set([
  "test district",
  "test",
  "tenerife",
  "apartment",
  "-",
]);

const REJECTED_CITIES = new Set([
  "apartment",
  "tenerife",
  "test",
  "test district",
  "-",
]);

const CITY_CANONICAL_NAMES: Record<string, string> = {
  "playa de las americas": "Playa de las Américas",
  "playa san juan": "Playa de San Juan",
  "acantilados de los gigantes": "Los Gigantes",
};

/** Removes non-public or overly broad placeholder regions such as `Test District`. */
export function sanitizeApartmentRegion(region?: string | null): string {
  const trimmed = region?.trim() ?? "";
  if (!trimmed) return "";
  if (REJECTED_REGIONS.has(trimmed.toLowerCase())) return "";
  return trimmed;
}

/** Strips leading Spanish postcodes, removes placeholder noise, and merges known duplicates. */
export function normalizeApartmentCity(city?: string | null): string {
  const stripped = (city?.trim() ?? "").replace(/^\d{5}\s+/, "").trim();
  if (!stripped) return "";
  const lower = stripped.toLowerCase();
  if (REJECTED_CITIES.has(lower)) return "";
  return CITY_CANONICAL_NAMES[lower] ?? stripped;
}
