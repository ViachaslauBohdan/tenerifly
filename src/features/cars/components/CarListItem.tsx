"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { carTransmissionLabel } from "@/features/cars/lib/carSpecLabels";
import { apartmentListingTypeLabel } from "@/features/apartments/lib/apartmentCardCopy";
import { getApartmentBookingCopy } from "@/features/booking/lib/apartmentBookingCopy";
import { IconBrandTelegram, IconBrandWhatsapp } from "@tabler/icons-react";
import { managerContactButtonClass, managerTelegramIconClass, managerWhatsappIconClass, priceRequestButtonClass } from "@/features/booking/components/requestActionButton";
import type { CarData, CarsTranslations } from "@/features/cars/types";
import { getImageUrl, getFuelType, getSeats, getYear, getStatusText, getStatusColor, getSeatsText } from "@/features/cars/lib/carListingLabels";

interface CarListItemProps {
  car: CarData;
  formatDailyRent: (car: CarData) => string | null;
  onOpenBookingModal: (car: CarData) => void;
  onContactManager: (carTitle: string) => void;
  language: string;
  createLocaleLink: (path: string) => string;
  translations: CarsTranslations;
}

export function CarListItem({
  car,
  formatDailyRent,
  onOpenBookingModal,
  onContactManager,
  language,
  createLocaleLink,
  translations,
}: CarListItemProps) {
  const requestCopy = getApartmentBookingCopy(language);
  const router = useRouter();
  const handleViewDetails = (carDocumentId: string) => {
    router.push(createLocaleLink(`/cars/${carDocumentId}`));
  };
  const getTransmission = (car: CarData) =>
    carTransmissionLabel(car.specifications?.transmission, language);

  return (
    <div
      key={car.id}
      className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="aspect-video relative bg-gray-100">
        <Image
          src={getImageUrl(car)}
          alt={car.title}
          fill
          className="object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => handleViewDetails(car.documentId)}
        />
        <div className="absolute top-2 right-2 z-10">
          <button
            onClick={() => handleViewDetails(car.documentId)}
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
      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            {car.title}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            {apartmentListingTypeLabel("rent", language)} •{" "}
            {getYear(car)}
          </p>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {car.description}
          </p>
        </div>

        {/* Car Details */}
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
                  d="M4 3h8a1 1 0 011 1v16H3V4a1 1 0 011-1zm10 2l3 3v8a2 2 0 002 2"
              />
            </svg>
            {getFuelType(car, translations)}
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
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {getTransmission(car)}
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
                  d="M12 14a4 4 0 100-8 4 4 0 000 8zm-7 7a7 7 0 0114 0H5z"
              />
            </svg>
            {getSeats(car) === "—"
                ? "—"
                : `${getSeats(car)} ${getSeatsText(language)}`}
          </div>
          {/*<div className="flex items-center">*/}
          {/*  <svg*/}
          {/*    className="w-4 h-4 mr-1"*/}
          {/*    fill="none"*/}
          {/*    stroke="currentColor"*/}
          {/*    viewBox="0 0 24 24"*/}
          {/*  >*/}
          {/*    <path*/}
          {/*      strokeLinecap="round"*/}
          {/*      strokeLinejoin="round"*/}
          {/*      strokeWidth={2}*/}
          {/*      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"*/}
          {/*    />*/}
          {/*  </svg>*/}
          {/*  {getDoors(car) === "—"*/}
          {/*    ? "—"*/}
          {/*    : `${getDoors(car)} ${getDoorsText()}`}*/}
          {/*</div>*/}
          {/*<div className="flex items-center">*/}
          {/*  <svg*/}
          {/*    className="w-4 h-4 mr-1"*/}
          {/*    fill="none"*/}
          {/*    stroke="currentColor"*/}
          {/*    viewBox="0 0 24 24"*/}
          {/*  >*/}
          {/*    <path*/}
          {/*      strokeLinecap="round"*/}
          {/*      strokeLinejoin="round"*/}
          {/*      strokeWidth={2}*/}
          {/*      d="M13 10V3L4 14h7v7l9-11h-7z"*/}
          {/*    />*/}
          {/*  </svg>*/}
          {/*  {getPower(car) === "—"*/}
          {/*    ? "—"*/}
          {/*    : `${getPower(car)} ${getPowerUnit()}`}*/}
          {/*</div>*/}
          {/*<div className="flex items-center col-span-2">*/}
          {/*  <svg*/}
          {/*    className="w-4 h-4 mr-1"*/}
          {/*    fill="none"*/}
          {/*    stroke="currentColor"*/}
          {/*    viewBox="0 0 24 24"*/}
          {/*  >*/}
          {/*    <path*/}
          {/*      strokeLinecap="round"*/}
          {/*      strokeLinejoin="round"*/}
          {/*      strokeWidth={2}*/}
          {/*      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"*/}
          {/*    />*/}
          {/*    <path*/}
          {/*      strokeLinecap="round"*/}
          {/*      strokeLinejoin="round"*/}
          {/*      strokeWidth={2}*/}
          {/*      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"*/}
          {/*    />*/}
          {/*  </svg>*/}
          {/*  {getLocation(car)}*/}
          {/*</div>*/}
        </div>

        {/* Features */}
        {/*<div className="flex flex-wrap gap-1 mb-4">*/}
        {/*  {getFeatures(car)*/}
        {/*    .slice(0, 3)*/}
        {/*    .map((feature, index) => (*/}
        {/*      <span*/}
        {/*        key={index}*/}
        {/*        className={`px-2 py-1 rounded-full text-xs ${*/}
        {/*          feature === "—"*/}
        {/*            ? "bg-gray-100 text-gray-500"*/}
        {/*            : "bg-blue-100 text-blue-800"*/}
        {/*        }`}*/}
        {/*      >*/}
        {/*        {feature}*/}
        {/*      </span>*/}
        {/*    ))}*/}
        {/*</div>*/}

        {/* Availability and Price */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(car.car_status)}`}
          >
            {getStatusText(car.car_status, translations)}
          </span>
          {car.type === "rent" && formatDailyRent(car) && (
            <div className="text-right">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {formatDailyRent(car)}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          {(car.car_status === "available" ||
            car.car_status === "reserved") && (
            <>
              <button
                type="button"
                onClick={() => onOpenBookingModal(car)}
                className={priceRequestButtonClass}
              >
                {requestCopy.checkPrice}
              </button>
              <button
                type="button"
                onClick={() => {
                  onContactManager(car.title);
                }}
                className={managerContactButtonClass}
              >
                <IconBrandWhatsapp className={managerWhatsappIconClass} stroke={2} />
                <IconBrandTelegram className={managerTelegramIconClass} stroke={2} />
                {requestCopy.contactManager}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
