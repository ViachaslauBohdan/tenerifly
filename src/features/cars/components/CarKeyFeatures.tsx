"use client";

import type { CarData } from "@/features/cars/types";

interface CarKeyFeaturesProps {
  car: CarData;
}

export function CarKeyFeatures({
  car,
}: CarKeyFeaturesProps) {
  if (!car.features) return null;

  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
      <div className="space-y-2">
        {car.features.air_conditioning && (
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
            <span className="text-gray-700">Air Conditioning</span>
          </div>
        )}
        {car.features.bluetooth && (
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
            <span className="text-gray-700">Bluetooth</span>
          </div>
        )}
        {car.features.navigation && (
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
            <span className="text-gray-700">Navigation</span>
          </div>
        )}
        {car.features.parking_sensors && (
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
            <span className="text-gray-700">Parking Sensors</span>
          </div>
        )}
      </div>
    </div>
  );
}
