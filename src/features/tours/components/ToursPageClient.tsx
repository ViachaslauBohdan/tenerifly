"use client";

import { AtlanticoTourCatalog } from "@/features/atlantico/components/AtlanticoTourCatalog";
import { PanaferaRecommendationsSection } from "@/features/tours/components/PanaferaRecommendationsSection";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle } from "@/lib/locale";
import { CatalogBackLink } from "@/components/CatalogBackLink";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import translations from "@/i18n/tours.json";
import mainJson from "@/i18n/main.json";
import type { AtlanticoClassification } from "@/features/atlantico/types";
import type { MainBundle } from "@/features/tours/types";

type ToursPageClientProps = {
  initialClassifications?: AtlanticoClassification[];
};

export default function ToursPageClient({
  initialClassifications,
}: ToursPageClientProps) {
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
      {notice ? (
        <p className="mb-8 text-center text-sm text-gray-500">{notice}</p>
      ) : null}
      <div id="tour-catalog">
        <AtlanticoTourCatalog
          locale={language}
          initialClassifications={initialClassifications}
        />
      </div>
      <PanaferaRecommendationsSection language={language} />
    </CatalogDetailShell>
  );
}
