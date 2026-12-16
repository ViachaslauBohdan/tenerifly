import type { CarData } from "@/features/cars/types";
import type { Locale } from "@/types/locale";

const MAX_DESCRIPTION_LENGTH = 160;

const TITLE_TEMPLATES: Record<Locale, (car: string) => string> = {
  en: (car) => `Rent ${car} in Tenerife`,
  ru: (car) => `Аренда ${car} на Тенерифе`,
  ua: (car) => `Оренда ${car} на Тенеріфе`,
  pl: (car) => `Wynajem ${car} na Teneryfie`,
  de: (car) => `${car} auf Teneriffa mieten`,
  es: (car) => `Alquiler de ${car} en Tenerife`,
  fr: (car) => `Location ${car} à Tenerife`,
};

const FALLBACK_TRANSMISSION: Record<Locale, Record<string, string>> = {
  en: { automatic: "automatic", manual: "manual" },
  ru: { automatic: "автомат", manual: "механика" },
  ua: { automatic: "автомат", manual: "механіка" },
  pl: { automatic: "automat", manual: "manualna" },
  de: { automatic: "Automatik", manual: "Schaltgetriebe" },
  es: { automatic: "automático", manual: "manual" },
  fr: { automatic: "automatique", manual: "manuelle" },
};

const ENGLISH_CAR_BOILERPLATE =
  /\b(rental car|for your adventures in tenerife|for your journey in tenerife|perfect for tenerife|easy to drive|comfortable driving around tenerife|small car for rent|reliable car for)\b/i;

function normalizeLocale(locale: Locale | string): Locale {
  const key = String(locale || "en").trim().toLowerCase();
  if (key === "uk") return "ua";
  return (key in TITLE_TEMPLATES ? key : "en") as Locale;
}

function cleanDescriptionText(text: string): string {
  return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function trimToMax(text: string, max = MAX_DESCRIPTION_LENGTH): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

export function carPageTitle(carTitle: string, locale: Locale | string): string {
  const loc = normalizeLocale(locale);
  const name = carTitle.trim() || "Car";
  return TITLE_TEMPLATES[loc](name);
}

export function looksLikeEnglishCarCopy(
  text: string,
  locale: Locale | string
): boolean {
  const loc = normalizeLocale(locale);
  const clean = cleanDescriptionText(text);
  if (!clean || loc === "en") return false;
  if (loc === "ru" || loc === "ua") {
    return !/[а-яА-ЯёЁіїєґІЇЄҐ]/.test(clean);
  }
  return ENGLISH_CAR_BOILERPLATE.test(clean);
}

function localizeTransmission(
  raw: string | undefined,
  locale: Locale
): string {
  const value = (raw || "").trim().toLowerCase();
  if (!value) return "";
  if (value.includes("auto")) return FALLBACK_TRANSMISSION[locale].automatic;
  if (value.includes("man") || value.includes("mech")) {
    return FALLBACK_TRANSMISSION[locale].manual;
  }
  return "";
}

export function carMetaDescription(
  car: Pick<CarData, "title" | "description" | "rental_prices" | "specifications" | "location">,
  locale: Locale | string
): string {
  const loc = normalizeLocale(locale);
  const raw = cleanDescriptionText(car.description || "");
  if (raw && !looksLikeEnglishCarCopy(raw, loc)) {
    return trimToMax(raw);
  }

  const name =
    car.title?.trim() ||
    `${car.specifications?.make || ""} ${car.specifications?.model || ""}`.trim() ||
    "Tenerife Car";
  const dayPrice =
    typeof car.rental_prices?.day_1 === "number" && car.rental_prices.day_1 > 0
      ? Math.round(car.rental_prices.day_1)
      : null;
  const seats =
    typeof car.specifications?.seats === "number" && car.specifications.seats > 0
      ? car.specifications.seats
      : null;
  const gearbox = localizeTransmission(car.specifications?.transmission, loc);
  const city = car.location?.city?.trim() || "Tenerife";

  const specsEn = [seats ? `${seats} seats` : "", gearbox].filter(Boolean).join(", ");
  const specsRu = [seats ? `${seats} мест` : "", gearbox].filter(Boolean).join(", ");
  const specsUa = [seats ? `${seats} місць` : "", gearbox].filter(Boolean).join(", ");
  const specsPl = [seats ? `${seats} miejsc` : "", gearbox].filter(Boolean).join(", ");
  const specsDe = [seats ? `${seats} Sitze` : "", gearbox].filter(Boolean).join(", ");
  const specsEs = [seats ? `${seats} plazas` : "", gearbox].filter(Boolean).join(", ");
  const specsFr = [seats ? `${seats} places` : "", gearbox].filter(Boolean).join(", ");

  const templates: Record<Locale, string> = {
    en: `Rent ${name} in ${city}${dayPrice ? ` from €${dayPrice}/day` : ""}${specsEn ? ` (${specsEn})` : ""}. Direct booking in Tenerife with transparent terms and delivery across the island.`,
    ru: `Аренда ${name} на Тенерифе (${city})${dayPrice ? ` от €${dayPrice}/день` : ""}${specsRu ? ` — ${specsRu}` : ""}. Прямое бронирование, доставка к отелю или в аэропорт.`,
    ua: `Оренда ${name} на Тенеріфе (${city})${dayPrice ? ` від €${dayPrice}/день` : ""}${specsUa ? ` — ${specsUa}` : ""}. Пряме бронювання без прихованих доплат, доставка по острову.`,
    pl: `Wynajem ${name} na Teneryfie (${city})${dayPrice ? ` od €${dayPrice}/dzień` : ""}${specsPl ? ` — ${specsPl}` : ""}. Bezpośrednia rezerwacja z dostawą do hotelu lub na lotnisko.`,
    de: `${name} auf Teneriffa (${city}) mieten${dayPrice ? ` ab €${dayPrice}/Tag` : ""}${specsDe ? ` — ${specsDe}` : ""}. Direkte Buchung mit Lieferung zum Hotel oder Flughafen.`,
    es: `Alquiler de ${name} en Tenerife (${city})${dayPrice ? ` desde €${dayPrice}/día` : ""}${specsEs ? ` — ${specsEs}` : ""}. Reserva directa con entrega en hotel o aeropuerto.`,
    fr: `Location ${name} à Tenerife (${city})${dayPrice ? ` dès €${dayPrice}/jour` : ""}${specsFr ? ` — ${specsFr}` : ""}. Réservation directe avec livraison à l'hôtel ou à l'aéroport.`,
  };

  return trimToMax(templates[loc]);
}
