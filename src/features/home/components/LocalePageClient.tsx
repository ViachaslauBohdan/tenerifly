"use client";

import type { MouseEvent } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useDataLoader } from "@/features/home/hooks/useDataLoader";
import { DeferredSimpleBookingPopup } from "@/features/booking/components/DeferredSimpleBookingPopup";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeHeroSection } from "@/features/home/components/HomeHeroSection";
import { HomeAccommodationSection } from "@/features/home/components/HomeAccommodationSection";
import { HomeCarsSection } from "@/features/home/components/HomeCarsSection";
import { HomeTransfersSection } from "@/features/home/components/HomeTransfersSection";
import { HomeExcursionsSection } from "@/features/home/components/HomeExcursionsSection";
import { HomeWorldToursSection } from "@/features/home/components/HomeWorldToursSection";
import { HomeAuthorToursSection } from "@/features/home/components/HomeAuthorToursSection";
import { HomeBlogSection } from "@/features/home/components/HomeBlogSection";
import { BLOG_ENABLED } from "@/lib/siteFeatures";
import { HomeFaqSection } from "@/features/home/components/HomeFaqSection";
import { HomeFooter } from "@/features/home/components/HomeFooter";
import { cookiePolicyCopy } from "@/features/cookie-consent/lib/cookiePolicyCopy";
import { useBookingModal } from "@/features/home/hooks/useBookingModal";
import { useHeroSearch } from "@/features/home/hooks/useHeroSearch";
import type {
  HomeBlogPost,
  HomeCar,
  HomeProperty,
  LanguageCode,
  LocalePageInitialData,
} from "@/features/home/types";
import translationsJson from "@/i18n/main.json";
import payJson from "@/i18n/pay.json";
import { pickLocaleBundle } from "@/lib/locale";
import type { Locale } from "@/types/locale";

type LocalePageClientProps = {
  initialData?: LocalePageInitialData;
  locale?: Locale;
};

export function LocalePageClient({
  initialData,
  locale: localeFromServer,
}: LocalePageClientProps) {
  const { locale, switchLocale, createLocaleLink } = useTranslation();
  const language = (localeFromServer || locale || "en") as LanguageCode;

  const {
    mounted,
    activeTab,
    dates,
    guests,
    setGuests,
    carType,
    setCarType,
    tourLanguage,
    setTourLanguage,
    onHeroTabChange,
    handleCheckInChange,
    handleCheckOutChange,
    handleSearch,
  } = useHeroSearch({ createLocaleLink });

  const { isOpen, bookingItem, bookingType, openBookingModal, closeBookingModal } =
    useBookingModal();

  const t = pickLocaleBundle(translationsJson, language);
  const payLabels = pickLocaleBundle(payJson, language);
  const excursionsIntermediaryNotice =
    (t.sections.excursions as { intermediaryNotice?: string })
      .intermediaryNotice ?? "";
  const legalPageTitle = (t as { legalPage?: { title?: string } }).legalPage
    ?.title;

  const dataFromHook = useDataLoader(mounted, language, {
    enabled: !initialData,
  });
  const cars: HomeCar[] = initialData
    ? initialData.cars || []
    : (dataFromHook.cars as HomeCar[]);
  const accommodation: HomeProperty[] = initialData
    ? initialData.properties || []
    : (dataFromHook.accommodation as HomeProperty[]);
  const blogPosts: HomeBlogPost[] = initialData
    ? initialData.blogs || []
    : (dataFromHook.blogPosts as HomeBlogPost[]);
  const transfers = initialData
    ? initialData.transfers || []
    : dataFromHook.transfers;
  const passengerCar = initialData
    ? initialData.passengerCar ?? null
    : dataFromHook.passengerCar;
  const dataLoading = initialData ? false : dataFromHook.dataLoading;

  const handleLanguageChange = (langCode: LanguageCode) => {
    switchLocale(langCode);
  };

  const scrollToSection =
    (sectionId: string) => (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

  return (
    <main>
      <SiteHeader
        language={language}
        onLanguageChange={handleLanguageChange}
        selectLanguageLabel={t.selectLanguage}
        tabLabels={{
          accommodation: t.hero.tabs.accommodation,
          cars: t.hero.tabs.cars,
          excursions: t.hero.tabs.excursions,
          blog: t.hero.tabs.blog,
        }}
        variant="home"
        showTransfers={transfers.length > 0}
        payByCardLabel={payLabels.navLabel}
        createLocaleLink={createLocaleLink}
        onScrollToSection={scrollToSection}
      />

      <HomeHeroSection
        language={language}
        hero={t.hero}
        excursionsIntermediaryNotice={excursionsIntermediaryNotice}
        activeTab={activeTab}
        dates={dates}
        guests={guests}
        carType={carType}
        tourLanguage={tourLanguage}
        onHeroTabChange={onHeroTabChange}
        onGuestsChange={setGuests}
        onCarTypeChange={setCarType}
        onTourLanguageChange={setTourLanguage}
        onCheckInChange={handleCheckInChange}
        onCheckOutChange={handleCheckOutChange}
        onSearch={handleSearch}
      />

      <div className="cv-auto">
        <HomeAccommodationSection
          items={accommodation}
          dataLoading={dataLoading}
          copy={t.sections.accommodation}
          common={t.common}
          language={language}
          apartmentsHref={createLocaleLink("/apartments")}
          createLocaleLink={createLocaleLink}
          onBook={(item) => openBookingModal("accommodation", item)}
        />
      </div>

      <div className="cv-auto">
        <HomeCarsSection
          items={cars}
          dataLoading={dataLoading}
          language={language}
          copy={t.sections.cars}
          common={t.common}
          carsHref={createLocaleLink("/cars")}
          createLocaleLink={createLocaleLink}
          onBook={(item) => openBookingModal("car", item)}
        />
      </div>

      <div className="cv-auto">
        <HomeTransfersSection
          transfers={transfers}
          cars={cars}
          passengerCar={passengerCar}
          language={language}
          createLocaleLink={createLocaleLink}
          onBook={(item) => openBookingModal("transfer", item)}
        />
      </div>

      <div className="cv-auto">
        <HomeExcursionsSection
          language={language}
          copy={t.sections.excursions}
          intermediaryNotice={excursionsIntermediaryNotice}
          toursHref={createLocaleLink("/tours")}
        />
      </div>

      <div className="cv-auto">
        <HomeWorldToursSection
          hero={t.hero}
          href={createLocaleLink("/world-tours")}
        />
      </div>

      <div className="cv-auto">
        <HomeAuthorToursSection
          language={language}
          onBook={(item) => openBookingModal("package", item)}
        />
      </div>

      {BLOG_ENABLED ? (
        <div className="cv-auto">
          <HomeBlogSection
            items={blogPosts}
            dataLoading={dataLoading}
            copy={t.sections.blog}
            common={t.common}
            blogHref={createLocaleLink("/blog")}
            createLocaleLink={createLocaleLink}
          />
        </div>
      ) : null}

      <div className="cv-auto">
        <HomeFaqSection copy={t.faq} />
      </div>

      <div className="cv-auto">
        <HomeFooter
          footer={t.footer}
          excursionsTitle={t.sections.excursions.title}
          legalPageTitle={legalPageTitle}
          cookiePolicyTitle={cookiePolicyCopy(language).title}
          createLocaleLink={createLocaleLink}
        />
      </div>

      {bookingItem && isOpen && (
        <DeferredSimpleBookingPopup
          opened={isOpen}
          onClose={closeBookingModal}
          item={{
            name: bookingItem.title,
            price: bookingItem.price,
            currency: bookingItem.currency,
            contactEmail: bookingItem.contact?.email,
            district: bookingItem.district,
          }}
          mode="contact"
          variant={
            bookingType === "package"
              ? "package"
              : bookingType === "car"
                ? "car"
                : bookingType === "accommodation"
                  ? "apartment"
                  : "default"
          }
          currentLocale={locale as Locale}
        />
      )}
    </main>
  );
}
