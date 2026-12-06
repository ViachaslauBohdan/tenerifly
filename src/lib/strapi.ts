// Shared Strapi CMS access for server-side data loading: authenticated fetch,
// in-process + Next.js data caching, localized document lookup and revalidation.
import { cmsLocale } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import {
  CMS_CACHE_TAGS,
  CMS_FETCH_REVALIDATE,
  CMS_MEMORY_CACHE_MS,
  type CmsCacheTag,
} from "@/lib/cmsCache";
import { needsCmsEnTextFallback, resolveCmsDocument } from "@/lib/cmsLocalizedContent";
import type { CmsDocument } from "@/types/cms";

export const API_URL =
  process.env.NEXT_PUBLIC_STRAPI_API_URL ||
  "https://tenerifly-strapi-production.up.railway.app";

const API_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

// In-process cache for repeated reads during build / warm server
const cache = new Map<string, { data: unknown; timestamp: number }>();

const defaultFetchTags: CmsCacheTag[] = [
  CMS_CACHE_TAGS.properties,
  CMS_CACHE_TAGS.apartments,
  CMS_CACHE_TAGS.cars,
];

export const fetchCacheOptions = (tags: CmsCacheTag[]) => ({
  revalidate: CMS_FETCH_REVALIDATE,
  tags: [...new Set(tags)],
});

// Функция для создания заголовков с авторизацией
export const getAuthHeaders = () => {
  return {
    "Content-Type": "application/json",
    ...(API_TOKEN && { Authorization: `Bearer ${API_TOKEN}` }),
  };
};

export async function fetchWithCache(
  endpoint: string,
  cacheKey: string,
  tags: CmsCacheTag[] = defaultFetchTags
) {
  const now = Date.now();
  const cached = cache.get(cacheKey);

  if (cached && now - cached.timestamp < CMS_MEMORY_CACHE_MS) {
    return cached.data;
  }

  try {
    const url = `${API_URL}/api${endpoint}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(),
      next: fetchCacheOptions(tags),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    const result = data.data || data;

    cache.set(cacheKey, { data: result, timestamp: now });
    return result;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}

/** Like fetchWithCache but returns null on non-OK (no console.error). Used to probe `/excursions` before legacy `/tours`. */
export async function fetchWithCacheMaybe(
  endpoint: string,
  cacheKey: string,
  tags: CmsCacheTag[] = [CMS_CACHE_TAGS.tours, CMS_CACHE_TAGS.excursions]
): Promise<unknown | null> {
  const now = Date.now();
  const cached = cache.get(cacheKey);

  if (cached && now - cached.timestamp < CMS_MEMORY_CACHE_MS) {
    return cached.data;
  }

  try {
    const url = `${API_URL}/api${endpoint}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(),
      next: fetchCacheOptions(tags),
    });

    if (!response.ok) return null;

    const data = await response.json();
    const result = data.data || data;

    cache.set(cacheKey, { data: result, timestamp: now });
    return result;
  } catch {
    return null;
  }
}

/** Fetch a CMS document by id for a locale, falling back to EN text fields. */
export async function getCmsDocumentById(
  collection: "cars" | "properties" | "transfers",
  id: string,
  locale: Locale | string | undefined,
  tags: CmsCacheTag[]
): Promise<CmsDocument | null> {
  const key = cmsLocale(locale);
  const populate = "populate=*";
  const localized = (await fetchWithCacheMaybe(
    `/${collection}/${id}?${populate}&locale=${key}`,
    `${collection}-${id}-${key}`,
    tags
  )) as CmsDocument | null;

  if (key === "en" || !needsCmsEnTextFallback(localized)) {
    return resolveCmsDocument(localized, null, key);
  }

  const en = (await fetchWithCacheMaybe(
    `/${collection}/${id}?${populate}&locale=en`,
    `${collection}-${id}-en`,
    tags
  )) as CmsDocument | null;

  return resolveCmsDocument(localized, en, key);
}

/** Bust Next.js data cache after a CMS publish (call from /api/revalidate). */
export async function revalidateCmsCache(tag?: CmsCacheTag | "all") {
  const { revalidateTag, revalidatePath } = await import("next/cache");
  const tags =
    !tag || tag === "all"
      ? (Object.values(CMS_CACHE_TAGS) as CmsCacheTag[])
      : [tag];

  for (const t of tags) {
    revalidateTag(t);
  }

  if (!tag || tag === "all" || tag === CMS_CACHE_TAGS.home) {
    revalidatePath("/", "page");
    const { LOCALES } = await import("@/lib/locale");
    for (const { code } of LOCALES) {
      revalidatePath(`/${code}`, "page");
    }
  }

  if (
    !tag ||
    tag === "all" ||
    tag === CMS_CACHE_TAGS.properties ||
    tag === CMS_CACHE_TAGS.apartments
  ) {
    const { LOCALES } = await import("@/lib/locale");
    revalidatePath("/apartments", "page");
    for (const { code } of LOCALES) {
      revalidatePath(`/${code}/apartments`, "page");
    }
  }

  console.log("🔄 CMS cache revalidated:", tags.join(", "));
}

/** @deprecated Use revalidateCmsCache — kept for existing webhook payloads. */
export async function revalidateProperties() {
  await revalidateCmsCache(CMS_CACHE_TAGS.properties);
}
