import { localeContentKey } from "@/lib/locale";
import type {
  AtlanticoClassification,
  AtlanticoEventDetails,
  AtlanticoTourSummary,
} from "@/features/atlantico/types";
import pl from "@/features/atlantico/i18n/pl.json";
import uk from "@/features/atlantico/i18n/uk.json";

/**
 * Atlántico has no Polish or Ukrainian content (those locales are fetched in
 * English). This overlay replaces supplier text with our own translations,
 * field by field; anything not translated keeps the English supplier text.
 */
type TourText = { name?: string; desc?: string; faq?: string };
type NamedText = { name?: string; desc?: string };

type Overlay = {
  /** Keyed by classification `id` or `code`. */
  classifications?: Record<string, NamedText>;
  /** Keyed by the tour `code` used in the URL (/tours/{code}). */
  tours: Record<string, TourText>;
  /** Keyed by event `id` or `code` for event-specific name & pick-up notes. */
  events?: Record<string, NamedText>;
  /** Supplier event (departure variant) names, keyed by the trimmed English name. */
  eventNames: Record<string, string>;
};

const OVERLAYS: Record<string, Overlay> = { pl, uk };

/** Overrides for classifications that Atlántico leaves in Spanish across non-ES feeds. */
const SHARED_CLASSIFICATIONS: Record<string, Record<string, NamedText>> = {
  "1780307100": {
    en: { name: "Baby Gear Rental" },
    ru: { name: "Аренда детских товаров" },
    de: { name: "Babyausstattung mieten" },
    fr: { name: "Location de matériel bébé" },
    pl: { name: "Wypożyczenie sprzętu dla niemowląt" },
    uk: { name: "Оренда дитячих товарів" },
    es: { name: "Alquiler de Artículos para Bebés" },
  },
};

/** Multilingual labels for supplier event variants left untranslated by Atlántico. */
const SHARED_EVENT_NAMES_BY_ID: Record<string, Record<string, string>> = {
  "1442": {
    en: "Cable Car Ticket + Audioguide",
    ru: "Билет на канатную дорогу + аудиогид",
    uk: "Квиток на канатну дорогу + аудіогід",
    pl: "Bilet na kolejkę linową + audioprzewodnik",
    de: "Seilbahnticket + Audioguide",
    es: "Ticket Teleférico + Audioguía",
    fr: "Billet téléphérique + audioguide",
  },
  "831": {
    en: "Cable Car Sunset Ticket",
    ru: "Билет на закат (канатная дорога)",
    uk: "Квиток на захід сонця (канатна дорога)",
    pl: "Bilet na kolejkę linową o zachodzie słońca",
    de: "Seilbahnticket zum Sonnenuntergang",
    es: "Ticket Teleférico al Atardecer",
    fr: "Billet téléphérique au coucher du soleil",
  },
  "1312": {
    en: "Guided Route to Pico Viejo",
    ru: "Экскурсия с гидом к Пико-Вьехо",
    uk: "Екскурсія з гідом до Піко-В’єхо",
    pl: "Wycieczka z przewodnikiem na Pico Viejo",
    de: "Geführte Wanderung zum Pico Viejo",
    es: "Ruta guiada al Pico Viejo",
    fr: "Randonnée guidée vers Pico Viejo",
  },
  "846": {
    en: "Cable Car Ticket + Teide Tour from the South",
    ru: "Билет + экскурсия на Тейде с юга",
    uk: "Квиток + екскурсія на Тейде з півдня",
    pl: "Bilet + wycieczka na Teide z południa",
    de: "Ticket + Teide-Tour ab dem Süden",
    es: "Ticket + Tour al Teide desde el Sur",
    fr: "Billet + excursion au Teide depuis le Sud",
  },
  "829": {
    en: "Cable Car Ticket + Teide Tour from Puerto de la Cruz",
    ru: "Билет + экскурсия на Тейде из Пуэрто-де-ла-Крус",
    uk: "Квиток + екскурсія на Тейде з Пуерто-де-ла-Крус",
    pl: "Bilet + wycieczka na Teide z Puerto de la Cruz",
    de: "Ticket + Teide-Tour ab Puerto de la Cruz",
    es: "Ticket + Tour al Teide desde Puerto de la Cruz",
    fr: "Billet + excursion au Teide depuis Puerto de la Cruz",
  },
  "1344": {
    en: "Ascent to the Peak with Bus from the South",
    ru: "Подъём на вершину с автобусом с юга",
    uk: "Підйом на вершину з автобусом із півдня",
    pl: "Wejście na szczyt z autobusem z południa",
    de: "Gipfelaufstieg mit Bus ab dem Süden",
    es: "Subida al Pico con bus desde el Sur",
    fr: "Ascension du pic avec bus depuis le Sud",
  },
  "1342": {
    en: "Ascent to the Peak with Bus from Puerto de la Cruz",
    ru: "Подъём на вершину с автобусом из Пуэрто-де-ла-Крус",
    uk: "Підйом на вершину з автобусом із Пуерто-де-ла-Крус",
    pl: "Wejście na szczyt z autobusem z Puerto de la Cruz",
    de: "Gipfelaufstieg mit Bus ab Puerto de la Cruz",
    es: "Subida al Pico con bus desde Puerto de la Cruz",
    fr: "Ascension du pic avec bus depuis Puerto de la Cruz",
  },
  "869": {
    en: "Sunset Ticket + Bus from the South",
    ru: "Билет на закат + автобус с юга",
    uk: "Квиток на захід сонця + автобус із півдня",
    pl: "Bilet na zachód słońca + autobus z południa",
    de: "Sonnenuntergangsticket + Bus ab dem Süden",
    es: "Ticket Atardecer + Bus desde el Sur",
    fr: "Billet coucher du soleil + bus depuis le Sud",
  },
  "1160": {
    en: "Sunset Tour from the South",
    ru: "Тур на закат с юга",
    uk: "Тур на захід сонця з півдня",
    pl: "Wycieczka o zachodzie słońca z południa",
    de: "Sonnenuntergangstour ab dem Süden",
    es: "Tour al Atardecer desde el Sur",
    fr: "Excursion coucher du soleil depuis le Sud",
  },
  "1161": {
    en: "Sunset Tour from Puerto de la Cruz",
    ru: "Тур на закат из Пуэрто-де-ла-Крус",
    uk: "Тур на захід сонця з Пуерто-де-ла-Крус",
    pl: "Wycieczka o zachodzie słońca z Puerto de la Cruz",
    de: "Sonnenuntergangstour ab Puerto de la Cruz",
    es: "Tour al Atardecer desde Puerto de la Cruz",
    fr: "Excursion coucher du soleil depuis Puerto de la Cruz",
  },
  "1057": {
    en: "Cable Car Return Ticket",
    ru: "Билет на канатную дорогу туда и обратно",
    uk: "Квиток на канатну дорогу туди й назад",
    pl: "Bilet na kolejkę linową w obie strony",
    de: "Seilbahnticket Hin- und Rückfahrt",
    es: "Ticket Teleférico ida y vuelta",
    fr: "Billet téléphérique aller-retour",
  },
  "1341": {
    en: "Direct (Without Transport)",
    ru: "Самостоятельно (без трансфера)",
    uk: "Самостійно (без трансферу)",
    pl: "Dojazd własny (bez transportu)",
    de: "Direkt (ohne Transfer)",
    es: "Directo (sin transporte)",
    fr: "Direct (sans transport)",
  },
};

const SEATS_UNIT: Record<string, string> = {
  en: "seats",
  ru: "мест",
  uk: "місць",
  pl: "miejsc",
  de: "Plätze",
  fr: "places",
  es: "plazas",
};

const PLAZAS_RE = /^(\d+)\s*[-–]\s*(\d+)\s*plazas$/i;

const ATLANTICO_TO_CONTENT_LOCALE: Record<string, string> = {
  eng: "en",
  rus: "ru",
  ukr: "uk",
  pol: "pl",
  ale: "de",
  esp: "es",
  fra: "fr",
};

function overlayLocaleKey(locale: string | null | undefined): string {
  const raw = localeContentKey((locale || "en").trim().toLowerCase());
  return ATLANTICO_TO_CONTENT_LOCALE[raw] ?? raw;
}

function overlayFor(locale: string | null | undefined): Overlay | null {
  return OVERLAYS[overlayLocaleKey(locale)] ?? null;
}

export function localizeAtlanticoClassification(
  classification: AtlanticoClassification,
  locale: string | null | undefined
): AtlanticoClassification {
  const localeKey = overlayLocaleKey(locale);
  const idKey = String(classification.id ?? "").trim();
  const codeKey = String(classification.code ?? "").trim();
  const nameKey = String(classification.name ?? "").trim();

  const map = overlayFor(locale)?.classifications;
  const overlayText = map?.[idKey] ?? map?.[codeKey] ?? map?.[nameKey];
  const sharedText =
    SHARED_CLASSIFICATIONS[idKey]?.[localeKey] ??
    SHARED_CLASSIFICATIONS[codeKey]?.[localeKey];
  const text = overlayText ?? sharedText;
  if (!text) return classification;
  return {
    ...classification,
    name: text.name || classification.name,
    desc: text.desc || classification.desc,
  };
}

export function localizeAtlanticoTour<T extends AtlanticoTourSummary & { faq?: string }>(
  tour: T,
  locale: string | null | undefined
): T {
  const text = overlayFor(locale)?.tours[String(tour.code ?? "").trim()];
  if (!text) return tour;
  return {
    ...tour,
    name: text.name || tour.name,
    desc: text.desc || tour.desc,
    ...(text.faq ? { faq: text.faq } : {}),
  };
}

function localizePlazasLabel(name: string, localeKey: string): string | undefined {
  const match = name.match(PLAZAS_RE);
  if (!match) return undefined;
  const unit = SEATS_UNIT[localeKey] ?? SEATS_UNIT.en;
  return `${match[1]}–${match[2]} ${unit}`;
}

export function localizeAtlanticoEvent(
  event: AtlanticoEventDetails,
  locale: string | null | undefined
): AtlanticoEventDetails {
  const localeKey = overlayLocaleKey(locale);
  const overlay = overlayFor(locale);
  const idKey = String(event.id ?? "").trim();
  const codeKey = String(event.code ?? "").trim();
  const rawName = String(event.name ?? "").trim();

  const byId = overlay?.events?.[idKey] ?? overlay?.events?.[codeKey];
  const sharedById =
    SHARED_EVENT_NAMES_BY_ID[idKey]?.[localeKey] ??
    SHARED_EVENT_NAMES_BY_ID[codeKey]?.[localeKey];
  const mappedName =
    byId?.name ||
    overlay?.eventNames[rawName] ||
    sharedById ||
    localizePlazasLabel(rawName, localeKey);
  const mappedDesc = byId?.desc;
  if (!mappedName && !mappedDesc) return event;
  return {
    ...event,
    name: mappedName || event.name,
    ...(mappedDesc ? { desc: mappedDesc } : {}),
  };
}
