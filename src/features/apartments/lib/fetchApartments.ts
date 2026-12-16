import { cmsLocale } from "@/lib/locale";
import { strapiBrowserHeaders } from "@/lib/strapiBrowser";
import type { PropertyData } from "@/features/apartments/types";

/**
 * Client-side fallback used when the page has no pre-rendered properties.
 * Returns undefined when Strapi responds without a data array; throws on HTTP errors.
 */
export async function fetchApartmentsForLocale(
  locale: string
): Promise<PropertyData[] | undefined> {
  const apiUrl =
    process.env.NEXT_PUBLIC_STRAPI_API_URL ||
    "https://tenerifly-strapi-production.up.railway.app";

  const response = await fetch(
    `${apiUrl}/api/properties?populate=*&pagination[pageSize]=1000&locale=${cmsLocale(locale)}`,
    { headers: strapiBrowserHeaders() }
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data.data)) return undefined;
  return (data.data as PropertyData[]).filter(
    (property) => String(property?.type ?? "").trim().toLowerCase() !== "sale"
  );
}
