import type { Locale } from "@/types/locale";
import { CMS_CACHE_TAGS } from "@/lib/cmsCache";
import { hybridLocalizedRow } from "@/lib/cmsLocalizedContent";
import { API_URL, fetchCacheOptions, fetchWithCache, getAuthHeaders, getCmsDocumentById } from "@/lib/strapi";
import { isCatalogDocument } from "@/lib/cmsDocumentGuard";
import type { CarData } from "@/features/cars/types";
import type { CmsDocument } from "@/types/cms";

// Получение всех автомобилей через Documents API (правильное отображение записей)
export async function getAllCars() {
  const pageSize = 50;
  let page = 1;
  const allItems: unknown[] = [];

  while (true) {
    const params = new URLSearchParams();
    params.set("populate", "*");
    params.set("publicationState", "live");
    params.set("sort", "title:ASC");
    params.set("pagination[page]", String(page));
    params.set("pagination[pageSize]", String(pageSize));

    // Используем обычный API для серверной стороны
    const url = `${API_URL}/api/cars?${params.toString()}`;

    console.log(`🔍 Fetching cars page ${page} via API:`, url);

    const response = await fetch(url, {
      headers: getAuthHeaders(),
      next: fetchCacheOptions([CMS_CACHE_TAGS.carsAll, CMS_CACHE_TAGS.cars]),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const json = await response.json();
    const batch: Array<Record<string, unknown>> = json.data || [];

    console.log(`📊 Page ${page}: got ${batch.length} cars`);
    allItems.push(
      ...batch.filter(
        (car) => String(car?.type ?? "").trim().toLowerCase() !== "sale"
      )
    );

    const pageCount: number | undefined = json?.meta?.pagination?.pageCount;
    const currentPage: number | undefined = json?.meta?.pagination?.page;
    if (!pageCount || !currentPage || currentPage >= pageCount) break;
    page += 1;
  }

  console.log(`✅ Total cars via Documents API: ${allItems.length}`);
  return allItems;
}

// Получение автомобилей для всех поддерживаемых локалей (для SSG предзагрузки)
export async function getAllCarsAllLocales() {
  // Получаем ВСЕ автомобили один раз
  const allCars = await getAllCars();

  // Группируем по локалям на сервере с дедупликацией
  const carsByLocale: Record<string, unknown[]> = {
    en: [],
    ru: [],
    pl: [],
    fr: [],
    uk: [],
    de: [],
    es: [],
  };

  allCars.forEach((car: unknown) => {
    const carData = car as {
      id?: number;
      documentId?: string;
      locale?: string;
      localizations?: Array<{
        id: number;
        locale: string;
        documentId: string;
        title: string;
        description: string;
        [key: string]: unknown;
      }>;
    };

    // Используем documentId для дедупликации (одинаковый для всех локалей одного автомобиля)
    const carDocumentId = carData.documentId;
    const carTitle = (carData as { title?: string }).title;

    // Добавляем основную запись (текущая локаль)
    const mainLocale = carData.locale || "en";
    if (carsByLocale[mainLocale] && carDocumentId) {
      // Проверяем, нет ли уже автомобиля с таким documentId или title в этой локали
      const existingCar = carsByLocale[mainLocale].find(
        (existingCar: unknown) => {
          const existing = existingCar as {
            documentId?: string;
            title?: string;
          };
          return (
            existing.documentId === carDocumentId ||
            (carTitle && existing.title === carTitle)
          );
        }
      );
      if (!existingCar) {
        carsByLocale[mainLocale].push(car);
      }
    }

    // Добавляем локализованные версии ТОЛЬКО для других локалей (не для основной локали)
    // НЕ добавляем локализации для английского языка (en) - только основные записи с locale="en"
    if (carData.localizations && Array.isArray(carData.localizations)) {
      carData.localizations.forEach((localization) => {
        // Пропускаем локализацию, если она для той же локали, что и основная запись
        if (localization.locale === mainLocale) {
          return;
        }

        // НЕ добавляем локализации для английского языка
        // Английский язык должен содержать только записи с основной локалью "en"
        if (localization.locale === "en") {
          return;
        }

        if (carsByLocale[localization.locale] && localization.documentId) {
          // Проверяем, нет ли уже автомобиля с таким documentId или title в этой локали
          // Проверяем как по documentId локализации, так и по основному documentId и title
          const existingCar = carsByLocale[localization.locale].find(
            (existingCar: unknown) => {
              const existing = existingCar as {
                documentId?: string;
                title?: string;
              };
              return (
                existing.documentId === localization.documentId ||
                existing.documentId === carDocumentId ||
                (localization.title && existing.title === localization.title)
              );
            }
          );
          if (!existingCar) {
            const hybridCar = hybridLocalizedRow(car as CmsDocument, {
              title: localization.title,
              description: localization.description,
              locale: localization.locale,
              documentId: localization.documentId,
            });
            carsByLocale[localization.locale].push(hybridCar);
          }
        }
      });
    }
  });

  // ВАЖНО: исключаем "лишние" английские автомобили, у которых нет пары в RU по documentId.
  // Это ровно те записи, которые видны на EN сайте, но "не существуют" в CMS при просмотре RU локали.
  // См. scripts/show-extra-english-cars-by-docid.js
  const ruDocIds = new Set(
    (carsByLocale.ru || [])
      .map((c: unknown) => (c as { documentId?: string }).documentId)
      .filter((id): id is string => Boolean(id))
  );
  if (ruDocIds.size > 0 && Array.isArray(carsByLocale.en)) {
    carsByLocale.en = carsByLocale.en.filter((c: unknown) => {
      const docId = (c as { documentId?: string }).documentId;
      return Boolean(docId) && ruDocIds.has(docId as string);
    });
  }

  // Логируем результат для отладки
  console.log("🚗 Cars by locale summary:");
  Object.entries(carsByLocale).forEach(([locale, cars]) => {
    console.log(`  ${locale}: ${cars.length} cars`);
  });

  return carsByLocale;
}

// Получение машины по ID через Documents API (locale → Strapi; EN text fallback)
export async function getCarById(
  id: string,
  locale?: Locale | string
): Promise<CarData | null> {
  // Only the identifying fields are checked at runtime; the rest is trusted as CarData.
  const document = await getCmsDocumentById("cars", id, locale, [
    CMS_CACHE_TAGS.cars,
    CMS_CACHE_TAGS.carsAll,
  ]);
  if (
    !isCatalogDocument(document) ||
    String((document as { type?: unknown }).type ?? "").trim().toLowerCase() === "sale"
  ) {
    return null;
  }
  return document as unknown as CarData;
}

// Получение всех ID автомобилей для генерации статических путей через Documents API
export async function getAllCarIds() {
  return fetchWithCache("/cars?fields=id&pagination[pageSize]=1000", "car-ids");
}
