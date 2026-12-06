"use client";

import type { PropertyData, PropertyDetailCopy } from "@/features/apartments/types";

interface PropertySpecificationsProps {
  property: PropertyData;
  t: PropertyDetailCopy;
}

export function PropertySpecifications({
  property,
  t,
}: PropertySpecificationsProps) {
  const getPropertyTypeText = (category: string) => {
    switch (category) {
      case "apartment":
        return t.apartment;
      case "house":
        return t.house;
      case "plot":
        return t.plot;
      default:
        return category;
    }
  };

  return (
    <>
      {property.specifications && (
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t.specifications}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.propertyType}:</span>
              <span className="font-medium text-gray-900">
                {getPropertyTypeText(property.category)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.bedrooms}:</span>
              <span className="font-medium text-gray-900">
                {property.specifications.bedrooms}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.bathrooms}:</span>
              <span className="font-medium text-gray-900">
                {property.specifications.bathrooms}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.totalArea}:</span>
              <span className="font-medium text-gray-900">
                {property.specifications.total_area} {t.sqm}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.livingArea}:</span>
              <span className="font-medium text-gray-900">
                {property.specifications.living_area} {t.sqm}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.floor}:</span>
              <span className="font-medium text-gray-900">
                {property.specifications.floor}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.totalFloors}:</span>
              <span className="font-medium text-gray-900">
                {property.specifications.total_floors}
              </span>
            </div>
            {property.specifications.year_built && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">{t.yearBuilt}:</span>
                <span className="font-medium text-gray-900">
                  {property.specifications.year_built}
                </span>
              </div>
            )}
            {property.specifications.parking_spaces && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">{t.parkingSpaces}:</span>
                <span className="font-medium text-gray-900">
                  {property.specifications.parking_spaces}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
