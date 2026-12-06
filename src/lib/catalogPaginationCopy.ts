import type { Locale } from "@/types/locale";

const CATALOG_PAGINATION_LABELS: Record<Locale, { previous: string; next: string }> = {
  en: { previous: "Previous", next: "Next" },
  ru: { previous: "Назад", next: "Вперед" },
  pl: { previous: "Poprzednia", next: "Następna" },
  fr: { previous: "Précédent", next: "Suivant" },
  ua: { previous: "Попередня", next: "Наступна" },
  de: { previous: "Zurück", next: "Weiter" },
  es: { previous: "Anterior", next: "Siguiente" },
};

/** Previous/next labels for catalog pagination; unknown locales fall back to English. */
export function catalogPaginationLabels(language: string): { previous: string; next: string } {
  return CATALOG_PAGINATION_LABELS[language as Locale] ?? CATALOG_PAGINATION_LABELS.en;
}
