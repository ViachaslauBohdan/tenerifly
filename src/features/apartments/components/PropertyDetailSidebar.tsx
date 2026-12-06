"use client";

import { getPropertyPeriodLabel } from "@/features/apartments/lib/propertyPrice";
import { getApartmentBookingCopy } from "@/features/booking/lib/apartmentBookingCopy";
import { managerContactButtonClass, managerTelegramIconClass, managerWhatsappIconClass, priceRequestButtonClass } from "@/features/booking/components/requestActionButton";
import type { PropertyData, PropertyDetailCopy } from "@/features/apartments/types";
import type { Locale } from "@/types/locale";

interface PropertyDetailSidebarProps {
  property: PropertyData;
  locale: Locale;
  t: PropertyDetailCopy;
  onOpenBookingModal: () => void;
  onOpenManagerContact: () => void;
}

export function PropertyDetailSidebar({
  property,
  locale,
  t,
  onOpenBookingModal,
  onOpenManagerContact,
}: PropertyDetailSidebarProps) {
  const apartmentBooking = getApartmentBookingCopy(locale);
  const getStatusText = (status: string) => {
    switch (status) {
      case "available":
        return t.available;
      case "reserved":
        return t.reserved;
      case "rented":
        return t.rented;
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
      case "rented":
        return "bg-red-100 text-red-800";
      case "sold":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const getTypeText = (type: string) => {
    return type === "rent" ? t.rent : t.sale;
  };
  const getTypeColor = (type: string) => {
    return type === "rent"
      ? "bg-blue-100 text-blue-800"
      : "bg-purple-100 text-purple-800";
  };

  return (
    <div className="xl:col-span-1 order-1 xl:order-2">
      <div className="bg-white rounded-lg shadow-sm border p-6 xl:sticky xl:top-6">
        {/* Status and Type */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(property.property_status)}`}
          >
            {getStatusText(property.property_status)}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(property.type)}`}
          >
            {getTypeText(property.type)}
          </span>
        </div>

        {/* Price */}
        {property.price && (
          <div className="mb-6 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3.5">
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="text-sm font-medium text-amber-800/80">
                ≈
              </span>
              {property.price.currency.toUpperCase() === "EUR" ? (
                <span className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  €{property.price.amount.toLocaleString()}
                </span>
              ) : (
                <span className="inline-flex items-baseline gap-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {property.price.currency}
                  </span>
                  <span className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    {property.price.amount.toLocaleString()}
                  </span>
                </span>
              )}
              <span className="text-sm font-medium text-slate-500">
                / {getPropertyPeriodLabel(property.price.period, locale)}
              </span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              {apartmentBooking.priceDisclaimer}
            </p>
          </div>
        )}

        {/* Location */}
        {property.location && (
          <div className="flex items-center text-gray-600 mb-6">
            <svg
              className="w-4 h-4 mr-2"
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
            <span className="text-sm">
              {property.location.city}, {property.location.region}
            </span>
          </div>
        )}

        {/* Key Amenities */}
        {property.features && (
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">
              {t.keyAmenities}
            </h3>
            <div className="space-y-2">
              {property.features.has_pool && (
                <div className="flex items-center text-sm">
                  <svg
                    className="w-4 h-4 text-blue-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">{t.hasPool}</span>
                </div>
              )}
              {property.features.has_garden && (
                <div className="flex items-center text-sm">
                  <svg
                    className="w-4 h-4 text-green-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">{t.hasGarden}</span>
                </div>
              )}
              {property.features.has_terrace && (
                <div className="flex items-center text-sm">
                  <svg
                    className="w-4 h-4 text-orange-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">{t.hasTerrace}</span>
                </div>
              )}
              {property.features.has_air_conditioning && (
                <div className="flex items-center text-sm">
                  <svg
                    className="w-4 h-4 text-blue-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">
                    {t.hasAirConditioning}
                  </span>
                </div>
              )}
              {property.features.has_internet && (
                <div className="flex items-center text-sm">
                  <svg
                    className="w-4 h-4 text-purple-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">{t.hasInternet}</span>
                </div>
              )}
              {property.features.furnished && (
                <div className="flex items-center text-sm">
                  <svg
                    className="w-4 h-4 text-brown-600 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-700">{t.furnished}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {property.property_status === "available" && (
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={onOpenBookingModal}
              className={priceRequestButtonClass}
            >
              {apartmentBooking.checkPrice}
            </button>
            <button
              type="button"
              onClick={onOpenManagerContact}
              className={managerContactButtonClass}
            >
              <svg
                className={managerWhatsappIconClass}
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
              </svg>
              <svg
                className={managerTelegramIconClass}
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              {apartmentBooking.contactManager}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
