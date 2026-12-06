"use client";

import type { CarData, CarDetailCopy } from "@/features/cars/types";

interface CarEquipmentProps {
  t: CarDetailCopy;
  car: CarData;
}

export function CarEquipment({
  t,
  car,
}: CarEquipmentProps) {
  const getFeatures = () => {
    const features: string[] = [];
    if (car?.features) {
      if (car.features.air_conditioning) features.push(t.airConditioning);
      if (car.features.bluetooth) features.push(t.bluetooth);
      if (car.features.navigation) features.push(t.navigation);
      if (car.features.parking_sensors) features.push(t.parkingSensors);
    }
    return features;
  };

  const features = getFeatures();
  if (features.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">{t.equipment}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {features.map((item, index) => (
          <div key={index} className="flex items-center">
            <svg
              className="w-5 h-5 text-green-600 mr-3"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
