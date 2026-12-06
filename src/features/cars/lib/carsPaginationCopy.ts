/** Pagination button labels for the catalog page (kept exactly as the page rendered them). */
export function carsPaginationLabels(language: string): { previous: string; next: string } {
  return {
    previous: language === "en" ? "Previous" : language === "ru" ? "Назад" : language === "pl" ? "Poprzednia" : language === "fr" ? "Précédent" : language === "ua" ? "Попередня" : language === "de" ? "Zurück" : "Anterior",
    next: language === "en" ? "Next" : language === "ru" ? "Вперед" : language === "pl" ? "Następna" : language === "fr" ? "Suivant" : language === "ua" ? "Наступна" : language === "de" ? "Weiter" : "Siguiente",
  };
}
