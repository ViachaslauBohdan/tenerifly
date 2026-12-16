import { cmsLocale } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import { CMS_CACHE_TAGS } from "@/lib/cmsCache";
import { mergeLocalizedCatalog } from "@/lib/cmsLocalizedContent";
import { fetchWithCache, getCmsDocumentById } from "@/lib/strapi";
import { isCatalogDocument } from "@/lib/cmsDocumentGuard";
import type { PropertyData } from "@/features/apartments/types";
import type { CmsDocument } from "@/types/cms";

function isRentListing(item: unknown): boolean {
  return String((item as { type?: unknown })?.type ?? "").trim().toLowerCase() !== "sale";
}

export async function fetchPropertiesForCmsLocale(cmsKey: string) {
  const rows = await fetchWithCache(
    `/properties?populate=*&pagination[pageSize]=1000&locale=${cmsKey}`,
    `all-properties-${cmsKey}`,
    [CMS_CACHE_TAGS.properties, CMS_CACHE_TAGS.apartments]
  );
  return Array.isArray(rows) ? rows.filter(isRentListing) : rows;
}

// Получение всех апартаментов с оптимизированным SSG (locale → Strapi `uk` for `ua`)
export async function getAllProperties(
  locale?: Locale | string
  // Loose Strapi payloads — catalog client expects PropertyData[].
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  try {
    const key = cmsLocale(locale);
    console.log("🔧 SSG: Fetching properties from API...", key);
    const enRows = (await fetchPropertiesForCmsLocale("en")) as CmsDocument[];
    const enList = Array.isArray(enRows) ? enRows : [];
    if (key === "en") return enList;

    let localized: CmsDocument[] = [];
    try {
      const rows = await fetchPropertiesForCmsLocale(key);
      localized = Array.isArray(rows) ? (rows as CmsDocument[]) : [];
    } catch {
      localized = [];
    }

    // Keep full EN catalog; overlay localized title/description when present
    // (avoids RU stub locales shrinking the list to 1 item).
    return mergeLocalizedCatalog(enList, localized);
  } catch (error) {
    console.error("❌ SSG: Error fetching properties:", error);
    // Return empty array as fallback to prevent build failures
    return [];
  }
}

/** Properties bucketed by CMS locale key (`uk` for Ukrainian), EN catalog + overlays. */
export async function getAllPropertiesAllLocales() {
  const cmsKeys = ["en", "ru", "pl", "fr", "uk", "de", "es"] as const;
  const byLocale: Record<string, unknown[]> = {};
  const enRows = (await fetchPropertiesForCmsLocale("en")) as CmsDocument[];
  const enList = Array.isArray(enRows) ? enRows : [];

  byLocale.en = enList;

  await Promise.all(
    cmsKeys
      .filter((k) => k !== "en")
      .map(async (key) => {
        try {
          const rows = await fetchPropertiesForCmsLocale(key);
          const localized = Array.isArray(rows) ? (rows as CmsDocument[]) : [];
          byLocale[key] = mergeLocalizedCatalog(enList, localized);
        } catch {
          byLocale[key] = enList;
        }
      })
  );

  return byLocale;
}

// Получение всех ID апартаментов для генерации статических путей
export async function getAllPropertyIds() {
  return fetchWithCache(
    "/properties?fields=id&pagination[pageSize]=1000",
    "property-ids"
  );
}

// Получение апартамента по ID (locale → Strapi; EN text fallback)
export async function getPropertyById(
  id: string,
  locale?: Locale | string
): Promise<PropertyData | null> {
  // Only the identifying fields are checked at runtime; the rest is trusted as PropertyData.
  const document = await getCmsDocumentById("properties", id, locale, [
    CMS_CACHE_TAGS.properties,
    CMS_CACHE_TAGS.apartments,
  ]);
  if (!isCatalogDocument(document) || !isRentListing(document)) return null;
  return document as unknown as PropertyData;
}
