"use client";

import type { CarData, CarDetailCopy } from "@/features/cars/types";

interface CarRentalPricesProps {
  car: CarData;
  t: CarDetailCopy;
}

export function CarRentalPrices({
  car,
  t,
}: CarRentalPricesProps) {
  if (car.type !== "rent" || !car.rental_prices) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        {t.rentalPrices}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {car.rental_prices.day_1 && (
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {car.rental_prices.currency}{" "}
              {car.rental_prices.day_1.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">{t.perDay}</div>
          </div>
        )}
        {car.rental_prices.day_3 && (
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {car.rental_prices.currency}{" "}
              {car.rental_prices.day_3.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">{t.per3Days}</div>
          </div>
        )}
        {car.rental_prices.day_7 && (
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {car.rental_prices.currency}{" "}
              {car.rental_prices.day_7.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">{t.perWeek}</div>
          </div>
        )}
        {car.rental_prices.month && (
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {car.rental_prices.currency}{" "}
              {car.rental_prices.month.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">{t.perMonth}</div>
          </div>
        )}
      </div>
    </div>
  );
}
