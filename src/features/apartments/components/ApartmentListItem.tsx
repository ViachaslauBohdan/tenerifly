"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { apartmentListingTypeLabel } from "@/features/apartments/lib/apartmentCardCopy";
import { getApartmentBookingCopy } from "@/features/booking/lib/apartmentBookingCopy";
import { propertyDescriptionPlainText } from "@/features/apartments/lib/propertyDescription";
import { IconBrandTelegram, IconBrandWhatsapp } from "@tabler/icons-react";
import { managerContactButtonClass, managerTelegramIconClass, managerWhatsappIconClass, priceRequestButtonClass } from "@/features/booking/components/requestActionButton";
import type { ApartmentCardTranslations, PropertyData } from "@/features/apartments/types";
import { getImageUrl, getCurrency, getLocation, getPropertyType, getRoomsText, getArea, getFloor, getStatusText, getStatusColor, getFeatures, getFloorText } from "@/features/apartments/lib/apartmentListingLabels";

interface ApartmentListItemProps {
  property: PropertyData;
  language: string;
  translations: ApartmentCardTranslations;
  getPrice: (property: PropertyData) => string;
  onBookNow: (property: PropertyData) => void;
  onContactManager: (propertyTitle: string) => void;
}

export function ApartmentListItem({
  property,
  language,
  translations,
  getPrice,
  onBookNow,
  onContactManager,
}: ApartmentListItemProps) {
  const apartmentBooking = getApartmentBookingCopy(language);
  const router = useRouter();
  const { createLocaleLink } = useTranslation();
  const handleViewDetails = (propertyDocumentId: string) => {
    router.push(createLocaleLink(`/apartments/${propertyDocumentId}`));
  };

  return (
    <div
      key={property.id}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="aspect-video relative bg-gray-100">
        <Image
          src={getImageUrl(property)}
          alt={property.title}
          fill
          className="object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => handleViewDetails(property.documentId)}
        />
        <div className="absolute top-2 right-2 z-10">
          <button
            onClick={() => handleViewDetails(property.documentId)}
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all duration-200 sm:hidden"
          >
            <svg
              className="w-4 h-4 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="mb-3">
          <h3 className="mb-1 line-clamp-2 text-lg font-semibold text-slate-900">
            {property.title}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            {apartmentListingTypeLabel(property.type, language)}
          </p>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {propertyDescriptionPlainText(property.description)}
          </p>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            {getPropertyType(property, translations)}
          </div>
          <div className="flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
              />
            </svg>
            {getRoomsText(property, translations)}
          </div>
          <div className="flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
            {getArea(property, translations)}
          </div>
          <div className="flex items-center">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5"
              />
            </svg>
            {getFloor(property) === "—"
              ? "—"
              : `${getFloor(property)} ${getFloorText(language)}`}
          </div>
          <div className="flex items-center col-span-2">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {getLocation(property)}
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 mb-4">
          {getFeatures(property, translations)
            .slice(0, 3)
            .map((feature, index) => (
              <span
                key={index}
                className={`px-2 py-1 rounded-full text-xs ${
                  feature === "—"
                    ? "bg-gray-100 text-gray-500"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {feature}
              </span>
            ))}
        </div>

        {/* Availability and Price */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(property.property_status)}`}
          >
            {getStatusText(property.property_status, translations)}
          </span>
          <div className="text-right">
            {property.type === "rent" ? (
              <div className="flex flex-col items-end gap-1">
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {translations.from} {getPrice(property)}
                </span>
                <span className="max-w-[14rem] text-right text-[11px] leading-snug text-gray-500">
                  {apartmentBooking.priceDisclaimer}
                </span>
              </div>
            ) : (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {getCurrency(property)}
                {getPrice(property)}
              </span>
            )}
          </div>
        </div>

        {(property.property_status === "available" ||
          property.property_status === "reserved") && (
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onBookNow(property)}
              className={priceRequestButtonClass}
            >
              {apartmentBooking.checkPrice}
            </button>
            <button
              type="button"
              onClick={() => {
                onContactManager(property.title);
              }}
              className={managerContactButtonClass}
            >
              <IconBrandWhatsapp className={managerWhatsappIconClass} stroke={2} />
              <IconBrandTelegram className={managerTelegramIconClass} stroke={2} />
              {apartmentBooking.contactManager}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
