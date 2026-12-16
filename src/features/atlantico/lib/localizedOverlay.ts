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

function overlayFor(locale: string | null | undefined): Overlay | null {
  return OVERLAYS[localeContentKey(locale || "en")] ?? null;
}

export function localizeAtlanticoClassification(
  classification: AtlanticoClassification,
  locale: string | null | undefined
): AtlanticoClassification {
  const map = overlayFor(locale)?.classifications;
  if (!map) return classification;
  const text =
    map[String(classification.id ?? "").trim()] ??
    map[String(classification.code ?? "").trim()] ??
    map[String(classification.name ?? "").trim()];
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

export function localizeAtlanticoEvent(
  event: AtlanticoEventDetails,
  locale: string | null | undefined
): AtlanticoEventDetails {
  const overlay = overlayFor(locale);
  if (!overlay) return event;
  const byId =
    overlay.events?.[String(event.id ?? "").trim()] ??
    overlay.events?.[String(event.code ?? "").trim()];
  const mappedName =
    byId?.name || overlay.eventNames[String(event.name ?? "").trim()];
  const mappedDesc = byId?.desc;
  if (!mappedName && !mappedDesc) return event;
  return {
    ...event,
    name: mappedName || event.name,
    ...(mappedDesc ? { desc: mappedDesc } : {}),
  };
}
