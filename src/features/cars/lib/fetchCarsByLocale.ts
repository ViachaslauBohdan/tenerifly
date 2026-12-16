import { hybridLocalizedRow } from "@/lib/cmsLocalizedContent";
import { strapiBrowserHeaders } from "@/lib/strapiBrowser";


/**
 * Client-side fallback: loads every car document from Strapi (all pages) and
 * groups the rows by locale, deduplicated by documentId/title.
 */
export async function fetchCarsByLocale(): Promise<Record<string, unknown[]>> {
  const apiUrl =
    process.env.NEXT_PUBLIC_STRAPI_API_URL ||
    "https://tenerifly-strapi-production.up.railway.app";

  // Получаем ВСЕ автомобили одним запросом (как в getAllCars)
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

    const response = await fetch(
      `${apiUrl}/api/documents/cars?${params.toString()}`,
      {
        headers: strapiBrowserHeaders(),
      }
    );

    if (!response.ok) {
      console.warn(`Failed to fetch cars page ${page}: ${response.status}`);
      break;
    }

    const data = await response.json();
    const batch = (data.data || []).filter(
      (car: { type?: unknown }) =>
        String(car?.type ?? "").trim().toLowerCase() !== "sale"
    );
    allItems.push(...batch);

    const pageCount = data?.meta?.pagination?.pageCount;
    const currentPage = data?.meta?.pagination?.page;
    if (!pageCount || !currentPage || currentPage >= pageCount) break;
    page += 1;
  }

  console.log(`✅ Total cars from all pages: ${allItems.length}`);

  // Группируем автомобили по локалям
  const carsByLocale: Record<string, unknown[]> = {
    en: [],
    ru: [],
    pl: [],
    fr: [],
    uk: [],
    de: [],
    es: [],
  };

  allItems.forEach((car: unknown) => {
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
                (localization.title &&
                  existing.title === localization.title)
              );
            }
          );
          if (!existingCar) {
            const hybridCar = hybridLocalizedRow(
              car as {
                title?: string | null;
                description?: string | null;
                short_description?: string | null;
                locale?: string | null;
                documentId?: string;
                [key: string]: unknown;
              },
              {
                title: localization.title,
                description: localization.description,
                locale: localization.locale,
                documentId: localization.documentId,
              }
            );
            carsByLocale[localization.locale].push(hybridCar);
          }
        }
      });
    }
  });

  // Логируем результат для отладки
  console.log("🚗 Cars by locale summary (client):");
  Object.entries(carsByLocale).forEach(([locale, cars]) => {
    console.log(`  ${locale}: ${cars.length} cars`);
  });

  // ВАЖНО: исключаем "лишние" английские автомобили, у которых нет пары в RU по documentId.
  // (такие записи часто воспринимаются как "встроенные", потому что не видны в RU локали в CMS)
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

  return carsByLocale;
}
