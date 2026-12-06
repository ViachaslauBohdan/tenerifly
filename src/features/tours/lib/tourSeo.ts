import type { Locale } from "@/types/locale";

const EXCURSION_SUFFIX: Record<Locale, string> = {
  en: "Tenerife excursion",
  ru: "экскурсия на Тенерифе",
  ua: "екскурсія на Тенеріфе",
  pl: "wycieczka na Teneryfie",
  fr: "excursion à Ténérife",
  de: "Ausflug auf Teneriffa",
  es: "excursión en Tenerife",
};

/** Matches "Tenerife" in any of the site's languages, so the suffix is not repeated. */
const MENTIONS_TENERIFE = /teneri|teneryf|тенериф|тенеріф/i;

/**
 * Page title for one excursion, e.g. "Siam Park tickets — Tenerife excursion".
 * The root layout template appends "| Tenerife Joy".
 */
export function tourPageTitle(name: string, locale: string): string {
  const trimmed = name.trim();
  if (MENTIONS_TENERIFE.test(trimmed)) return trimmed;
  const suffix = EXCURSION_SUFFIX[locale as Locale] ?? EXCURSION_SUFFIX.en;
  return `${trimmed} — ${suffix}`;
}

/** Meta description clipped to ~155 characters at a word boundary. */
export function metaDescription(text: string, maxLength = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.replace(/[\s,.;:–—-]+$/, "")}…`;
}
