"use client";

import { carTransmissionLabel } from "@/features/cars/lib/carSpecLabels";
import type { CarData, CarDetailCopy } from "@/features/cars/types";
import type { Locale } from "@/types/locale";

interface CarTechnicalSpecsProps {
  car: CarData;
  t: CarDetailCopy;
  locale: Locale;
}

export function CarTechnicalSpecs({
  car,
  t,
  locale,
}: CarTechnicalSpecsProps) {
  const getFuelText = (fuel: string) => {
    switch (fuel) {
      case "petrol":
      case "gasoline":
        return t.petrol;
      case "diesel":
        return t.diesel;
      case "hybrid":
        return t.hybrid;
      case "electric":
        return t.electric;
      default:
        return fuel;
    }
  };
  const getTransmissionText = (transmission: string) =>
    carTransmissionLabel(transmission, locale);

  if (!car.specifications) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        {t.technicalSpecs}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">{t.brand}:</span>
          <span className="font-medium text-gray-900">
            {car.specifications.make || t.noData}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">{t.model}:</span>
          <span className="font-medium text-gray-900">
            {car.specifications.model || t.noData}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">{t.year}:</span>
          <span className="font-medium text-gray-900">
            {car.specifications.year || t.noData}
          </span>
        </div>
        {car.specifications.mileage && (
          <div className="flex justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">{t.mileage}:</span>
            <span className="font-medium text-gray-900">
              {car.specifications.mileage
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, " ")}{" "}
              {t.km}
            </span>
          </div>
        )}
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">{t.fuel}:</span>
          <span className="font-medium text-gray-900">
            {getFuelText(car.specifications.fuel) || t.noData}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">{t.transmission}:</span>
          <span className="font-medium text-gray-900">
            {getTransmissionText(car.specifications.transmission) || t.noData}
          </span>
        </div>
        {/*<div className="flex justify-between py-2 border-b border-gray-100">*/}
        {/*  <span className="text-gray-600">{t.power}:</span>*/}
        {/*  <span className="font-medium text-gray-900">*/}
        {/*    {car.specifications.power*/}
        {/*      ? `${car.specifications.power} ${t.hp}`*/}
        {/*      : t.noData}*/}
        {/*  </span>*/}
        {/*</div>*/}
        {/*<div className="flex justify-between py-2 border-b border-gray-100">*/}
        {/*  <span className="text-gray-600">{t.doors}:</span>*/}
        {/*  <span className="font-medium text-gray-900">*/}
        {/*    {car.specifications.doors || t.noData}*/}
        {/*  </span>*/}
        {/*</div>*/}
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">{t.seats}:</span>
          <span className="font-medium text-gray-900">
            {car.specifications.seats || t.noData}
          </span>
        </div>
        {/*<div className="flex justify-between py-2 border-b border-gray-100">*/}
        {/*  <span className="text-gray-600">{t.color}:</span>*/}
        {/*  <span className="font-medium text-gray-900">*/}
        {/*    {car.specifications.color || t.noData}*/}
        {/*  </span>*/}
        {/*</div>*/}
        {/*<div className="flex justify-between py-2 border-b border-gray-100">*/}
        {/*  <span className="text-gray-600">{t.bodyType}:</span>*/}
        {/*  <span className="font-medium text-gray-900">*/}
        {/*    {car.specifications.body_type || t.noData}*/}
        {/*  </span>*/}
        {/*</div>*/}
        {/*<div className="flex justify-between py-2 border-b border-gray-100">*/}
        {/*  <span className="text-gray-600">{t.driveType}:</span>*/}
        {/*  <span className="font-medium text-gray-900">*/}
        {/*    {car.specifications.drive_type || t.noData}*/}
        {/*  </span>*/}
        {/*</div>*/}
      </div>
    </div>
  );
}
