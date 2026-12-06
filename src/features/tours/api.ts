import { cmsLocale } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import { fetchWithCache, fetchWithCacheMaybe } from "@/lib/strapi";
import { normalizeExcursionDocumentToTourCard } from "./lib/strapiExcursionTours";
import type { NormalizedExcursionTour } from "./types";

async function fetchExcursionOrLegacyTourRows(): Promise<unknown[]> {
  const ex = await fetchWithCacheMaybe(
    "/excursions?populate=*&pagination[pageSize]=1000",
    "all-excursions-tour-ui"
  );
  if (ex !== null && Array.isArray(ex)) return ex;

  try {
    const rows = await fetchWithCache(
      "/tours?populate=*&pagination[pageSize]=1000",
      "all-tours-legacy-tour-ui"
    );
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

// Получение всех экскурсий (Strapi `excursion`, или legacy `tour` на старом проде)
export async function getAllTours(): Promise<NormalizedExcursionTour[]> {
  const rows = await fetchExcursionOrLegacyTourRows();
  return rows.map((row: unknown) => normalizeExcursionDocumentToTourCard(row));
}

// Получение экскурсии по documentId (коллекция `excursions` или legacy `tours`)
export async function getTourById(
  id: string,
  locale: Locale | string = "en"
): Promise<NormalizedExcursionTour> {
  const cmsKey = cmsLocale(locale);
  const localized = (await fetchWithCacheMaybe(
    `/excursions/${id}?populate=*&locale=${cmsKey}`,
    `excursion-${id}-${cmsKey}`
  )) as Record<string, unknown> | null;

  if (localized) {
    if (cmsKey === "en") {
      return {
        ...normalizeExcursionDocumentToTourCard(localized),
        descriptionNeedsTranslation: false,
      };
    }
  }

  const fallback = (await fetchWithCacheMaybe(
    `/excursions/${id}?populate=*&locale=en`,
    `excursion-${id}-en`
  )) as Record<string, unknown> | null;

  if (
    localized &&
    String(localized.name ?? "").trim() &&
    String(localized.description ?? "").trim() &&
    (!fallback ||
      String(localized.description).trim() !==
        String(fallback.description ?? "").trim())
  ) {
    return {
      ...normalizeExcursionDocumentToTourCard(localized),
      descriptionNeedsTranslation: false,
    };
  }

  if (localized || fallback) {
    return {
      ...normalizeExcursionDocumentToTourCard({
      ...fallback,
      ...localized,
      name: String(localized?.name ?? "").trim() || fallback?.name,
      description:
        String(localized?.description ?? "").trim() || fallback?.description,
      }),
      descriptionNeedsTranslation:
        cmsKey !== "en" &&
        (!String(localized?.description ?? "").trim() ||
          String(localized?.description).trim() ===
            String(fallback?.description ?? "").trim()),
    };
  }

  const legacyLocalized = (await fetchWithCacheMaybe(
    `/tours/${id}?populate=*&locale=${cmsKey}`,
    `tour-legacy-${id}-${cmsKey}`
  )) as Record<string, unknown> | null;
  if (legacyLocalized && cmsKey === "en") {
    return normalizeExcursionDocumentToTourCard(legacyLocalized);
  }

  const legacyFallback = (await fetchWithCache(
    `/tours/${id}?populate=*&locale=en`,
    `tour-legacy-${id}-en`
  )) as Record<string, unknown>;
  return {
    ...normalizeExcursionDocumentToTourCard({
    ...legacyFallback,
    ...legacyLocalized,
    name: String(legacyLocalized?.name ?? "").trim() || legacyFallback.name,
    description:
      String(legacyLocalized?.description ?? "").trim() ||
      legacyFallback.description,
    }),
    descriptionNeedsTranslation:
      cmsKey !== "en" &&
      (!String(legacyLocalized?.description ?? "").trim() ||
        String(legacyLocalized?.description).trim() ===
          String(legacyFallback.description ?? "").trim()),
  };
}

// Получение всех ID экскурсий для генерации статических путей
export async function getAllTourIds() {
  const ex = await fetchWithCacheMaybe(
    "/excursions?pagination[pageSize]=1000",
    "excursion-ids"
  );
  let rows: unknown[] = [];
  if (ex !== null && Array.isArray(ex)) {
    rows = ex;
  } else {
    try {
      const r = await fetchWithCache(
        "/tours?pagination[pageSize]=1000",
        "tour-ids-legacy"
      );
      if (Array.isArray(r)) rows = r;
    } catch {
      rows = [];
    }
  }
  return rows
    .map((r: unknown) => {
      const row = r as { documentId?: string; id?: number };
      return {
        documentId: String(row?.documentId ?? row?.id ?? ""),
      };
    })
    .filter((x) => x.documentId.length > 0);
}
