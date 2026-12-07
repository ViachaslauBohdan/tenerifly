"use client";

import { AtlanticoTourCatalog } from "@/features/atlantico/components/AtlanticoTourCatalog";
import { PanaferaRecommendationsSection } from "@/features/tours/components/PanaferaRecommendationsSection";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle } from "@/lib/locale";
import { CatalogBackLink } from "@/components/CatalogBackLink";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import translations from "@/i18n/tours.json";
import mainJson from "@/i18n/main.json";
import type { MainBundle } from "@/features/tours/types";

export default function ToursPageClient() {
  const { locale, createLocaleLink } = useTranslation();
  const language = locale;

  const t = pickLocaleBundle(translations, language);
  const mainT = pickLocaleBundle(mainJson as Record<string, MainBundle>, language);
  const excursionSection = mainT?.sections?.excursions;
  const notice =
    excursionSection?.intermediaryNotice ?? t.intermediaryNotice ?? "";

  return (
    <CatalogDetailShell>
      <CatalogBackLink href={createLocaleLink("/")} label={t.backToHome} />
      <PanaferaRecommendationsSection
        language={language}
        toursHref="#tour-catalog"
      />
      {notice ? (
        <p className="mb-8 text-center text-sm text-gray-500">{notice}</p>
      ) : null}
      <div id="tour-catalog">
        <AtlanticoTourCatalog locale={language} />
      </div>
    </CatalogDetailShell>
  );
}
