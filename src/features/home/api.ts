import { cmsLocale } from "@/lib/locale";
import { CMS_CACHE_TAGS, type CmsCacheTag } from "@/lib/cmsCache";
import { mergeLocalizedCatalog } from "@/lib/cmsLocalizedContent";
import { BLOG_ENABLED } from "@/lib/siteFeatures";
import { API_URL, fetchWithCache } from "@/lib/strapi";
import type { CmsDocument } from "@/types/cms";
import { fetchPropertiesForCmsLocale } from "@/features/apartments/api";
import { formatPropertyPriceLabel } from "@/features/apartments/lib/propertyPrice";
import { fetchTransfersQuiet } from "@/features/transfers/api";
import { localizeTransfer, passengerRenaultCarsPath, pickPassengerRenault } from "@/features/transfers/lib/transfers";
import type { Transfer } from "@/features/transfers/types";
import {
  HOME_CARS_FETCH_LIMIT,
  HOME_PREVIEW_LIMIT,
  homeListQuery,
  homePopulateQuery,
  pickHomeCarsByLocale,
} from "./lib/homeListing";
import type { HomeCarStrapiRow } from "./types";

// Функция для получения URL изображения
const getImageUrl = (item: {
  images?: Array<{ url: string }>;
  image?: { url: string } | string;
}): string => {
  if (item.images && item.images.length > 0) {
    if (item.images[0].url.startsWith("http")) {
      return item.images[0].url;
    }
    return `${API_URL}${item.images[0].url}`;
  }

  if (typeof item.image === "string") {
    return item.image;
  }

  if (item.image?.url) {
    if (item.image.url.startsWith("http") || item.image.url.startsWith("/")) {
      return item.image.url;
    }
    return `${API_URL}${item.image.url}`;
  }

  return "https://res.cloudinary.com/dlnvckilf/image/upload/v1745023888/532825115_v6u0nl.jpg";
};

// Функция для локализации текста
const getLocalizedText = (language: string, textKey: string): string => {
  const texts: Record<string, Record<string, string>> = {
    max: {
      en: "Max",
      ru: "Макс",
      pl: "Maks",
      fr: "Max",
      uk: "Макс",
      de: "Max",
      es: "Máx",
    },
    people: {
      en: "people",
      ru: "человек",
      pl: "osób",
      fr: "personnes",
      uk: "осіб",
      de: "Personen",
      es: "personas",
    },
    day: {
      en: "day",
      ru: "день",
      pl: "dzień",
      fr: "jour",
      uk: "день",
      de: "Tag",
      es: "día",
    },
    seats: {
      en: "seats",
      ru: "мест",
      pl: "miejsc",
      fr: "places",
      uk: "місць",
      de: "Sitze",
      es: "asientos",
    },
    automatic: {
      en: "Automatic",
      ru: "Автомат",
      pl: "Automatyczna",
      fr: "Automatique",
      uk: "Автомат",
      de: "Automatik",
      es: "Automático",
    },
    manual: {
      en: "Manual",
      ru: "Механика",
      pl: "Manualna",
      fr: "Manuelle",
      uk: "Механіка",
      de: "Manuell",
      es: "Manual",
    },
    airConditioning: {
      en: "AC",
      ru: "Кондиционер",
      pl: "Klimatyzacja",
      fr: "Climatisation",
      uk: "Кондиціонер",
      de: "Klimaanlage",
      es: "Aire acondicionado",
    },
    bedrooms: {
      en: "bedrooms",
      ru: "спальни",
      pl: "sypialnie",
      fr: "chambres",
      uk: "спальні",
      de: "Schlafzimmer",
      es: "dormitorios",
    },
    bathrooms: {
      en: "bathrooms",
      ru: "ванные",
      pl: "łazienki",
      fr: "salles de bain",
      uk: "ванні",
      de: "Badezimmer",
      es: "baños",
    },
    minRead: {
      en: "min read",
      ru: "мин чтения",
      pl: "min czytania",
      fr: "min de lecture",
      uk: "хв читання",
      de: "Min. Lesezeit",
      es: "min de lectura",
    },
    night: {
      en: "night",
      ru: "ночь",
      pl: "noc",
      fr: "nuit",
      uk: "ніч",
      de: "Nacht",
      es: "noche",
    },
    month: {
      en: "month",
      ru: "месяц",
      pl: "miesiąc",
      fr: "mois",
      uk: "місяць",
      de: "Monat",
      es: "mes",
    },
  };

  return texts[textKey]?.[language] || texts[textKey]?.["en"] || "";
};

function toHomeCar(car: HomeCarStrapiRow) {
  const firstImage = car.images?.[0];
  return {
    id: car.id,
    documentId: car.documentId,
    title:
      car.title ||
      `${car.specifications?.make || "Car"} ${car.specifications?.model || ""}`.trim(),
    description: car.description || "",
    images: firstImage?.url ? [firstImage] : [],
    specifications: car.specifications,
    type: car.type,
    rental_prices: car.rental_prices,
  };
}

async function getHomeCars(language: string) {
  const key = cmsLocale(language);
  const listQuery = `${homePopulateQuery()}&${homeListQuery(HOME_CARS_FETCH_LIMIT)}&sort=title:ASC`;
  const tags = [
    CMS_CACHE_TAGS.home,
    CMS_CACHE_TAGS.cars,
    CMS_CACHE_TAGS.carsAll,
  ] as CmsCacheTag[];

  let rows = await fetchWithCache(
    `/cars?${listQuery}&locale=${key}`,
    `home-cars-list-${key}`,
    tags
  );
  if (key !== "en" && (!Array.isArray(rows) || rows.length === 0)) {
    rows = await fetchWithCache(
      `/cars?${listQuery}&locale=en`,
      "home-cars-list-en",
      tags
    );
  }
  if (!Array.isArray(rows)) return [];
  return pickHomeCarsByLocale(rows as HomeCarStrapiRow[], language).map(
    (car) => toHomeCar(car)
  );
}

async function getHomeProperties(language: string = "en"): Promise<unknown[]> {
  const key = cmsLocale(language);
  const listQuery = `${homePopulateQuery()}&${homeListQuery(HOME_PREVIEW_LIMIT)}&sort=updatedAt:DESC`;
  const tags = [
    CMS_CACHE_TAGS.home,
    CMS_CACHE_TAGS.properties,
    CMS_CACHE_TAGS.apartments,
  ] as CmsCacheTag[];

  const enRows = await fetchWithCache(
    `/properties?${listQuery}&locale=en`,
    "home-properties-en",
    tags
  );
  const enList = Array.isArray(enRows) ? (enRows as CmsDocument[]) : [];
  if (key === "en") return enList;

  // Overlay from the full locale catalog. Fetching only the latest N localized
  // rows misses the EN preview IDs (those “latest” rows are a different set).
  let localized: CmsDocument[] = [];
  try {
    const rows = await fetchPropertiesForCmsLocale(key);
    localized = Array.isArray(rows) ? (rows as CmsDocument[]) : [];
  } catch {
    localized = [];
  }

  return mergeLocalizedCatalog(enList, localized);
}

async function getHomeBlogs(language: string): Promise<unknown[]> {
  const endpoint = `/blog-posts?${homePopulateQuery()}&${homeListQuery(HOME_PREVIEW_LIMIT)}&sort=publishedAt:DESC`;
  const rows = await fetchWithCache(endpoint, `home-blogs-${language}`, [
    CMS_CACHE_TAGS.home,
    CMS_CACHE_TAGS.blogs,
  ]);
  return Array.isArray(rows) ? rows : [];
}

async function getHomeTransfers(language: string = "en"): Promise<unknown[]> {
  const key = cmsLocale(language);
  const listQuery = `${homePopulateQuery()}&${homeListQuery(HOME_PREVIEW_LIMIT)}`;
  try {
    const enRows = await fetchTransfersQuiet(
      `/transfers?${listQuery}&locale=en`
    );
    const enList = Array.isArray(enRows) ? (enRows as CmsDocument[]) : [];
    if (key === "en") return enList;

    let localized: CmsDocument[] = [];
    try {
      const rows = await fetchTransfersQuiet(
        `/transfers?${homePopulateQuery()}&pagination[pageSize]=100&publicationState=live&locale=${key}`
      );
      localized = Array.isArray(rows) ? (rows as CmsDocument[]) : [];
    } catch {
      localized = [];
    }

    return mergeLocalizedCatalog(enList, localized);
  } catch {
    return [];
  }
}

// Получение данных для главной страницы с трансформацией
export async function getHomePageData(language: string = "en") {
  try {
    const [carsResult, propertiesResult, blogsResult, transfersResult, renaultResult] =
      await Promise.allSettled([
        getHomeCars(language),
        getHomeProperties(language),
        BLOG_ENABLED ? getHomeBlogs(language) : Promise.resolve([]),
        getHomeTransfers(language),
        fetchWithCache(
          passengerRenaultCarsPath(cmsLocale(language)),
          `home-passenger-renault-${cmsLocale(language)}`,
          [CMS_CACHE_TAGS.home, CMS_CACHE_TAGS.cars]
        ),
      ]);

    const cars =
      carsResult.status === "fulfilled" ? carsResult.value : [];

    // Трансформация недвижимости
    const properties =
      propertiesResult.status === "fulfilled"
        ? (propertiesResult.value as Array<{
              id: number;
              documentId: string;
              title?: string;
              description?: string;
              type?: string;
              location?: { city?: string };
              category?: string;
              specifications?: { bedrooms?: number; bathrooms?: number };
              price?: { amount: number; currency?: string; period?: string };
              contact?: { name?: string; email?: string; phone?: string };
              images?: Array<{ url: string }>;
            }>).map((property) => ({
              id: property.id,
              documentId: property.documentId,
              title: property.title || "Property",
              description:
                property.description || "Beautiful stay in Tenerife",
              image: getImageUrl(property),
              price: formatPropertyPriceLabel({
                amount: property.price?.amount || 0,
                currency: property.price?.currency,
                period: property.price?.period,
                language,
              }),
              location: property.location?.city || "Tenerife",
              amenities: [
                "WiFi",
                getLocalizedText(language, "airConditioning"),
                property.specifications?.bedrooms &&
                  `${property.specifications.bedrooms} ${getLocalizedText(language, "bedrooms")}`,
                property.specifications?.bathrooms &&
                  `${property.specifications.bathrooms} ${getLocalizedText(language, "bathrooms")}`,
              ]
                .filter(Boolean)
                .join(", "),
              rating: 4.5,
              contact: property.contact,
            })
          )
        : [];

    // Трансформация блогов
    const blogs =
      blogsResult.status === "fulfilled"
        ? (blogsResult.value as Array<{
              id: number;
              documentId: string;
              title?: string;
              excerpt?: string;
              description?: string;
              author?: string;
              readTime?: number;
              read_time?: number;
              publishedAt?: string;
              images?: Array<{ url: string }>;
            }>).map((blog) => ({
              id: blog.id,
              documentId: blog.documentId,
              title: blog.title || "Blog Post",
              description:
                blog.excerpt ||
                blog.description ||
                "Interesting article about Tenerife",
              image: getImageUrl(blog),
              author: blog.author || "Admin",
              readTime: `${blog.readTime || blog.read_time || 5} ${getLocalizedText(language, "minRead")}`,
              publishedDate: blog.publishedAt
                ? new Date(blog.publishedAt).toLocaleDateString()
                : new Date().toLocaleDateString(),
              rating: 4.7,
            })
          )
        : [];

    const normalizeTransfer = (transfer: Transfer) => ({
      id: transfer.id,
      documentId: transfer.documentId,
      title: transfer.title || "Airport transfer",
      description:
        transfer.description || "Private airport transfer in Tenerife",
      seats: Number(transfer.seats || 0),
      price_south_airport: Number(transfer.price_south_airport || 50),
      price_north_airport: Number(transfer.price_north_airport || 100),
      currency: transfer.currency || "EUR",
      image:
        typeof transfer.image === "string" && transfer.image.length > 0
          ? transfer.image
          : undefined,
      images: transfer.images,
      contact: transfer.contact,
    });

    const transfers =
      transfersResult.status === "fulfilled" &&
      Array.isArray(transfersResult.value)
        ? (transfersResult.value as Transfer[])
            .map(normalizeTransfer)
            .map((transfer) => localizeTransfer(transfer, language))
        : [];

    let renaultRows =
      renaultResult.status === "fulfilled" && Array.isArray(renaultResult.value)
        ? (renaultResult.value as HomeCarStrapiRow[])
        : [];
    let passengerRenault = pickPassengerRenault(renaultRows);
    if (!passengerRenault && cmsLocale(language) !== "en") {
      const englishRows = await fetchWithCache(
        passengerRenaultCarsPath("en"),
        "home-passenger-renault-en",
        [CMS_CACHE_TAGS.home, CMS_CACHE_TAGS.cars]
      );
      renaultRows = Array.isArray(englishRows)
        ? (englishRows as HomeCarStrapiRow[])
        : [];
      passengerRenault = pickPassengerRenault(renaultRows);
    }

    return {
      properties,
      cars,
      blogs,
      transfers,
      passengerCar: passengerRenault ? toHomeCar(passengerRenault) : null,
    };
  } catch (error) {
    console.error("Error loading home page data:", error);
    return {
      properties: [],
      cars: [],
      blogs: [],
      transfers: [],
      passengerCar: null,
    };
  }
}
