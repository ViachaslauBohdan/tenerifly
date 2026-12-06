"use client";

import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle } from "@/lib/locale";
import { CatalogBackLink } from "@/components/CatalogBackLink";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import { DeferredSimpleBookingPopup } from "@/features/booking/components/DeferredSimpleBookingPopup";
import { bookingDistrict } from "@/features/booking/lib/bitrix24Lead";
import translations from "@/i18n/apartmentDetail.json";
import { formatPropertyPriceWithCurrency } from "@/features/apartments/lib/propertyPrice";
import { ApartmentManagerContactPopup } from "@/features/booking/components/ApartmentManagerContactPopup";
import { PropertyDescriptionBody } from "@/features/apartments/components/PropertyDescriptionBody";
import type { PropertyData } from "@/features/apartments/types";
import { PropertyDetailSidebar } from "./PropertyDetailSidebar";
import { PropertyRentalTerms } from "./PropertyRentalTerms";
import { PropertyFeatures } from "./PropertyFeatures";
import { PropertyLocationSection } from "./PropertyLocationSection";
import { PropertySpecifications } from "./PropertySpecifications";
import { PropertyGallery } from "./PropertyGallery";

export default function PropertyDetailPage({
  property,
}: {
  property: PropertyData;
}) {
  const { locale, createLocaleLink } = useTranslation();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isManagerContactOpen, setIsManagerContactOpen] = useState(false);

  const t = pickLocaleBundle(translations, locale);

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <CatalogDetailShell>
        <CatalogBackLink
          href={createLocaleLink("/apartments")}
          label={t.backToProperties}
        />

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-3 order-2 xl:order-1">
            {/* Image Gallery with Carousel */}
            <PropertyGallery property={property} />

            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {t.description}
              </h2>
              <PropertyDescriptionBody text={property.description} />
            </div>

            {/* Specifications */}
            <PropertySpecifications property={property} t={t} />

            {/* Location */}
            <PropertyLocationSection property={property} t={t} />

            {/* Features */}
            <PropertyFeatures property={property} t={t} />

            {/* Rental Terms */}
            <PropertyRentalTerms property={property} t={t} />
          </div>

          {/* Sidebar */}
          <PropertyDetailSidebar property={property} locale={locale} t={t} onOpenBookingModal={handleOpenBookingModal} onOpenManagerContact={() => setIsManagerContactOpen(true)} />
        </div>

        {property && isBookingModalOpen && (
          <DeferredSimpleBookingPopup
            opened={isBookingModalOpen}
            onClose={handleCloseBookingModal}
            item={{
              name: property.title,
              price: property.price
                ? formatPropertyPriceWithCurrency({
                    amount: property.price.amount,
                    currency: property.price.currency,
                    period: property.price.period,
                    language: locale,
                  })
                : undefined,
              currency: property.price?.currency,
              contactEmail: property.contact?.email,
              district: bookingDistrict(property.location),
            }}
            variant="apartment"
            currentLocale={locale}
          />
        )}

        {isManagerContactOpen && (
          <ApartmentManagerContactPopup
            opened={isManagerContactOpen}
            onClose={() => setIsManagerContactOpen(false)}
            propertyTitle={property.title}
            locale={locale}
          />
        )}
    </CatalogDetailShell>
  );
}
