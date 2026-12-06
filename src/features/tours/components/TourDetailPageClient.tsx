"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle } from "@/lib/locale";
import { CatalogBackLink } from "@/components/CatalogBackLink";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { DeferredSimpleBookingPopup } from "@/features/booking/components/DeferredSimpleBookingPopup";
import { ExcursionsIntermediaryNotice } from "@/components/ExcursionsIntermediaryNotice";
import translations from "@/i18n/tourDetail.json";
import type { TourData, TourLang } from "@/features/tours/types";
import { PARTNER_OFFERS_FALLBACK } from "@/features/tours/lib/partnerOffers";
import { getAllImageUrls, getLocation, getLanguageText, getDurationText, getPriceText } from "@/features/tours/lib/tourDetailLabels";
import { useTranslatedTourDescription } from "@/features/tours/hooks/useTranslatedTourDescription";
import { TourDetailSidebar } from "./TourDetailSidebar";

export default function TourDetailPageClient({ tour }: { tour: TourData }) {
  const { locale, createLocaleLink } = useTranslation();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const description = useTranslatedTourDescription(tour, locale);

  const t = pickLocaleBundle(translations, locale);
  type TourStringsWithPartners = (typeof translations)["en"] & {
    partnerOffersTitle?: string;
    partnerOffersSubtitle?: string;
    intermediaryNotice?: string;
  };
  const tw = t as TourStringsWithPartners;
  const partnerFb = PARTNER_OFFERS_FALLBACK[locale as TourLang];
  const partnerOffersTitle = tw.partnerOffersTitle ?? partnerFb.title;
  const partnerOffersSubtitle = tw.partnerOffersSubtitle ?? partnerFb.subtitle;
  const intermediaryNotice = tw.intermediaryNotice ?? "";

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <CatalogDetailShell>
        <CatalogBackLink
          href={createLocaleLink("/tours")}
          label={t.backToTours}
        />

        {/* Page Title */}
        <div className="mb-6">
          {intermediaryNotice ? (
            <ExcursionsIntermediaryNotice
              text={intermediaryNotice}
              as="h1"
              variant="card"
              className="mb-3"
            />
          ) : null}
          <h1 className="text-3xl font-bold text-gray-900">{tour.title}</h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-3 order-2 xl:order-1">
            {/* Image Carousel */}
            <div className="mb-8 relative">
              <Carousel className="w-full">
                <CarouselContent>
                  {getAllImageUrls(tour).map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="aspect-video relative bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={image}
                          alt={`${tour.title} - Image ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4 z-10 bg-white/80 hover:bg-white border-2 border-gray-200 shadow-lg" />
                <CarouselNext className="right-4 z-10 bg-white/80 hover:bg-white border-2 border-gray-200 shadow-lg" />
              </Carousel>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {t.description}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {partnerOffersTitle}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {partnerOffersSubtitle}
              </p>
              <p className="mt-4 text-base font-semibold text-gray-900">
                Atlántico Excursiones
              </p>
            </div>

            {/* Tour Details */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {t.tourDetails}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">{t.duration}:</span>
                  <span className="font-medium text-gray-900">
                    {getDurationText(tour.duration, t)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">{t.location}:</span>
                  <span className="font-medium text-gray-900">
                    {getLocation(tour)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">{t.guideLanguage}:</span>
                  <span className="font-medium text-gray-900">
                    {getLanguageText(tour.language, t)}
                  </span>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {t.pricing}
              </h2>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {getPriceText(tour)}
                </div>
                <div className="text-gray-600 mb-4">
                  {tour.price?.period || "total"}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <TourDetailSidebar t={t} tour={tour} onOpenBookingModal={handleOpenBookingModal} />
        </div>

        {tour && isBookingModalOpen && (
          <DeferredSimpleBookingPopup
            opened={isBookingModalOpen}
            onClose={handleCloseBookingModal}
            item={{
              name: tour.title,
              details: getDurationText(tour.duration, t),
              price: tour.price
                ? `${tour.price.currency} ${tour.price.amount.toLocaleString()}/${tour.price.period || "total"}`
                : undefined,
              currency: tour.price?.currency,
              contactEmail: tour.contact?.email,
            }}
            variant="excursion"
            currentLocale={locale}
          />
        )}
    </CatalogDetailShell>
  );
}