"use client";

import type { PropertyData, PropertyDetailCopy } from "@/features/apartments/types";

interface PropertyRentalTermsProps {
  property: PropertyData;
  t: PropertyDetailCopy;
}

export function PropertyRentalTerms({
  property,
  t,
}: PropertyRentalTermsProps) {
  const formatStayDuration = (duration: number) => {
    return `${duration} ${duration === 1 ? t.month : t.months}`;
  };
  const getBooleanText = (value: boolean) => {
    return value ? t.yes : t.no;
  };

  return (
    <>
      {property.rental_terms && property.type === "rent" && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t.rentalTerms}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.minimumStay}:</span>
              <span className="font-medium text-gray-900">
                {formatStayDuration(property.rental_terms.minimum_stay)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.maximumStay}:</span>
              <span className="font-medium text-gray-900">
                {formatStayDuration(property.rental_terms.maximum_stay)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.depositAmount}:</span>
              <span className="font-medium text-gray-900">
                €{property.rental_terms.deposit_amount}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">
                {t.utilitiesIncluded}:
              </span>
              <span className="font-medium text-gray-900">
                {getBooleanText(property.rental_terms.utilities_included)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.petsAllowed}:</span>
              <span className="font-medium text-gray-900">
                {getBooleanText(property.rental_terms.pets_allowed)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.smokingAllowed}:</span>
              <span className="font-medium text-gray-900">
                {getBooleanText(property.rental_terms.smoking_allowed)}
              </span>
            </div>
          </div>
          {property.rental_terms.additional_terms && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <h3 className="font-medium text-gray-900 mb-2">
                {t.additionalTerms}:
              </h3>
              <p className="text-gray-600">
                {property.rental_terms.additional_terms}
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
