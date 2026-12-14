import { localeContentKey } from "@/lib/locale";
import type {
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

type Overlay = {
  /** Keyed by the tour `code` used in the URL (/tours/{code}). */
  tours: Record<string, TourText>;
  /** Supplier event (departure variant) names, keyed by the trimmed English name. */
  eventNames: Record<string, string>;
};

const OVERLAYS: Record<string, Overlay> = { pl, uk };

function overlayFor(locale: string | null | undefined): Overlay | null {
  return OVERLAYS[localeContentKey(locale || "en")] ?? null;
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
  const name = overlayFor(locale)?.eventNames[String(event.name ?? "").trim()];
  return name ? { ...event, name } : event;
}
