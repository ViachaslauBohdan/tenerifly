"use client";

import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { CarData, CarDetailCopy } from "@/features/cars/types";

interface CarImageCarouselProps {
  car: CarData;
  t: CarDetailCopy;
}

export function CarImageCarousel({
  car,
  t,
}: CarImageCarouselProps) {
  const getImageUrl = (imageUrl: string) => {
    // Если URL уже полный (начинается с http), возвращаем как есть
    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }
    // Если URL относительный, добавляем базовый URL Strapi
    const apiUrl =
      process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
    return `${apiUrl}${imageUrl}`;
  };

  if (car.images && car.images.length > 0) {
    return (
      <Carousel className="w-full">
        <CarouselContent>
          {car.images.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center min-h-[400px]">
                <Image
                  src={getImageUrl(image.url)}
                  alt={`${car.title} - Image ${index + 1}`}
                  width={800}
                  height={600}
                  className="object-contain max-w-full max-h-[600px] rounded-lg"
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                    maxHeight: "600px",
                  }}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {car.images.length > 1 && (
          <>
            <CarouselPrevious className="left-4 z-10 bg-white/80 hover:bg-white border-2 border-gray-200 shadow-lg" />
            <CarouselNext className="right-4 z-10 bg-white/80 hover:bg-white border-2 border-gray-200 shadow-lg" />
          </>
        )}
      </Carousel>
    );
  }

  return (
    <div className="relative bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center min-h-[400px]">
      <span className="text-gray-400">{t.noImagesAvailable}</span>
    </div>
  );
}
