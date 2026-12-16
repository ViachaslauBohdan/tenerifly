"use client";

import { PropertyLocationMap } from "@/features/apartments/components/PropertyLocationMap";
import {
  normalizeApartmentCity,
  sanitizeApartmentRegion,
} from "@/features/apartments/lib/locationNormalization";
import { googleMapsSearchUrl } from "@/features/apartments/lib/propertyMapQuery";
import type { PropertyData, PropertyDetailCopy } from "@/features/apartments/types";

interface PropertyLocationSectionProps {
  property: PropertyData;
  t: PropertyDetailCopy;
}

export function PropertyLocationSection({
  property,
  t,
}: PropertyLocationSectionProps) {
  const city = normalizeApartmentCity(property.location?.city) || property.location?.city;
  const region = sanitizeApartmentRegion(property.location?.region);

  return (
    <>
      {property.location && (
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t.location}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.address}:</span>
              <span className="font-medium text-gray-900">
                {property.location.address}
              </span>
            </div>
            {city ? (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">{t.city}:</span>
                <span className="font-medium text-gray-900">{city}</span>
              </div>
            ) : null}
            {region ? (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">{t.region}:</span>
                <span className="font-medium text-gray-900">{region}</span>
              </div>
            ) : null}
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">{t.postalCode}:</span>
              <span className="font-medium text-gray-900">
                {property.location.postal_code}
              </span>
            </div>
          </div>
          <PropertyLocationMap
            address={property.location.address}
            city={city}
            region={region || undefined}
            postalCode={property.location.postal_code}
            latitude={property.location.latitude}
            longitude={property.location.longitude}
          />
          {googleMapsSearchUrl({
            address: property.location.address,
            city,
            region: region || undefined,
            postalCode: property.location.postal_code,
            latitude: property.location.latitude,
            longitude: property.location.longitude,
          }) ? (
            <a
              href={googleMapsSearchUrl({
                address: property.location.address,
                city,
                region: region || undefined,
                postalCode: property.location.postal_code,
                latitude: property.location.latitude,
                longitude: property.location.longitude,
              })!}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-blue-700 hover:bg-slate-50"
            >
              {t.viewOnGoogleMaps}
            </a>
          ) : null}
        </div>
      )}
    </>
  );
}
