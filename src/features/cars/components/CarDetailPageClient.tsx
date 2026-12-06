"use client";

import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle } from "@/lib/locale";
import { CatalogBackLink } from "@/components/CatalogBackLink";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import { DeferredSimpleBookingPopup } from "@/features/booking/components/DeferredSimpleBookingPopup";
import { bookingDistrict } from "@/features/booking/lib/bitrix24Lead";
import { ApartmentManagerContactPopup } from "@/features/booking/components/ApartmentManagerContactPopup";
import translations from "@/i18n/carsDetail.json";
import type { CarData } from "@/features/cars/types";
import { CarImageCarousel } from "./CarImageCarousel";
import { CarTechnicalSpecs } from "./CarTechnicalSpecs";
import { CarEquipment } from "./CarEquipment";
import { CarRentalPrices } from "./CarRentalPrices";
import { CarLocation } from "./CarLocation";
import { CarKeyFeatures } from "./CarKeyFeatures";
import { CarActionButtons } from "./CarActionButtons";

export default function CarDetailPageClient({ car }: { car: CarData }) {
  const { locale, createLocaleLink } = useTranslation();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isManagerContactOpen, setIsManagerContactOpen] = useState(false);

  const t = pickLocaleBundle(translations, locale);

  const getStatusText = (status: string) => {
    switch (status) {
      case "available":
        return t.available;
      case "reserved":
        return t.reserved;
      case "sold":
        return t.sold;
      default:
        return status.toUpperCase();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800";
      case "reserved":
        return "bg-yellow-100 text-yellow-800";
      case "sold":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <CatalogDetailShell>
        <CatalogBackLink
          href={createLocaleLink("/cars")}
          label={t.backToCars}
        />

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{car.title}</h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-3 order-2 xl:order-1">
            {/* Image Carousel */}
            <div className="mb-8 relative"><CarImageCarousel car={car} t={t} /></div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {t.description}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {car.description || t.noData}
              </p>
            </div>

            {/* Technical Specifications */}
            <CarTechnicalSpecs car={car} t={t} locale={locale} />

            {/* Equipment */}
            <CarEquipment t={t} car={car} />

            {/* Rental Prices */}
            <CarRentalPrices car={car} t={t} />
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 order-1 xl:order-2">
            <div className="bg-white rounded-lg shadow-sm border p-6 xl:sticky xl:top-6">
              {/* Status */}
              <div className="flex gap-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(car.car_status)}`}
                >
                  {getStatusText(car.car_status)}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    car.type === "rent"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {car.type === "rent" ? t.rent : t.sale}
                </span>
              </div>

              {/* Location */}
              <CarLocation car={car} />

              {/* Key Features */}
              <CarKeyFeatures car={car} />

              {/* Action Buttons */}
              <CarActionButtons car={car} onOpenBookingModal={handleOpenBookingModal} onOpenManagerContact={() => setIsManagerContactOpen(true)} locale={locale} />
            </div>
          </div>
        </div>

        {car && isBookingModalOpen && (
          <DeferredSimpleBookingPopup
            opened={isBookingModalOpen}
            onClose={handleCloseBookingModal}
            item={{
              name: car.title,
              price: car.rental_prices
                ? `${car.rental_prices.currency} ${car.rental_prices.day_1.toLocaleString()}/day`
                : undefined,
              currency: car.rental_prices?.currency,
              contactEmail: car.contact?.email,
              district: bookingDistrict(car.location),
            }}
            variant="car"
            currentLocale={locale}
          />
        )}

        {isManagerContactOpen && (
          <ApartmentManagerContactPopup
            opened={isManagerContactOpen}
            onClose={() => setIsManagerContactOpen(false)}
            propertyTitle={car.title}
            locale={locale}
          />
        )}
    </CatalogDetailShell>
  );
}