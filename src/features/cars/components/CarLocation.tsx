"use client";

import type { CarData } from "@/features/cars/types";

interface CarLocationProps {
  car: CarData;
}

export function CarLocation({
  car,
}: CarLocationProps) {
  if (!car.location) return null;

  return (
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
        {car.location.region
          ? `${car.location.city}, ${car.location.region}`
          : car.location.city}
      </span>
    </div>
  );
}
