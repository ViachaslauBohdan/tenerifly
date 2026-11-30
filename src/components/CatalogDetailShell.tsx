"use client";

import { useEffect, useState } from "react";
import { SiteHeader, type SiteHeaderLanguage } from "@/components/SiteHeader";
import { useTranslation } from "@/hooks/useTranslation";
import payJson from "@/i18n/pay.json";
import { pickLocaleBundle } from "@/types/locale";

type CatalogDetailShellProps = {
  children: React.ReactNode;
  /** Editorial pages set their own column and let photographs run wider. */
  width?: "contained" | "full";
};

export function CatalogDetailShell({
  children,
  width = "contained",
}: CatalogDetailShellProps) {
  const { locale, switchLocale, createLocaleLink, t } = useTranslation();
  const payLabels = pickLocaleBundle(payJson, locale);
  const [language, setLanguage] = useState<SiteHeaderLanguage>(
    locale as SiteHeaderLanguage
  );

  useEffect(() => {
    setLanguage(locale as SiteHeaderLanguage);
  }, [locale]);

  return (
    <div className={width === "full" ? "min-h-screen bg-white" : "min-h-screen bg-gray-50"}>
      <SiteHeader
        language={language}
        onLanguageChange={switchLocale}
        selectLanguageLabel={t.selectLanguage}
        tabLabels={{
          accommodation: t.hero.tabs.accommodation,
          cars: t.hero.tabs.cars,
          excursions: t.hero.tabs.excursions,
          blog: t.hero.tabs.blog,
        }}
        variant="standalone"
        payByCardLabel={payLabels.navLabel}
        createLocaleLink={createLocaleLink}
      />
      <div className="pt-[6.25rem] min-[400px]:pt-[6.5rem] sm:pt-[6.25rem] md:pt-16">
        <div
          className={
            width === "full" ? "pb-4" : "mx-auto max-w-7xl px-4 py-6"
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
}
