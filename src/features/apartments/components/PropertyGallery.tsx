"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselApi } from "@/components/ui/carousel";
import type { PropertyData } from "@/features/apartments/types";

interface PropertyGalleryProps {
  property: PropertyData;
}

export function PropertyGallery({
  property,
}: PropertyGalleryProps) {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeImage, setActiveImage] = useState(0);
  const [thumbsExpanded, setThumbsExpanded] = useState(false);
  useEffect(() => {
    if (!carouselApi) return;
    const syncActiveImage = () => {
      setActiveImage(carouselApi.selectedScrollSnap());
    };
    syncActiveImage();
    carouselApi.on("select", syncActiveImage);
    return () => {
      carouselApi.off("select", syncActiveImage);
    };
  }, [carouselApi]);
  const showImage = (index: number) => {
    const lastIndex = Math.max(0, (property.images?.length ?? 1) - 1);
    const nextIndex = Math.min(Math.max(index, 0), lastIndex);
    setActiveImage(nextIndex);
    carouselApi?.scrollTo(nextIndex);
  };
  const getImageUrl = (imageUrl: string) => {
    // Изображения загружаются динамически без предзагрузки
    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }
    
    const apiUrl = process.env.NEXT_PUBLIC_STRAPI_API_URL || "https://tenerifly-strapi-production.up.railway.app";
    return `${apiUrl}${imageUrl}`;
  };
  const handleImageLoad = (imageId: number) => {
    setLoadedImages((prev) => new Set(prev).add(imageId));
  };

  return (
    <div className="mb-8">
      {property.images && property.images.length > 0 ? (
        <div className="relative">
          <Carousel className="w-full" setApi={setCarouselApi}>
            <CarouselContent>
              {property.images.map((image, index) => (
                <CarouselItem key={image.id}>
                  <div className="relative">
                    <div className="aspect-video relative bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={getImageUrl(image.url)}
                        alt={`${property.title} - Image ${index + 1}`}
                        fill
                        className={`object-cover transition-opacity duration-300 ${
                          loadedImages.has(image.id)
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 66vw"
                        quality={85}
                        placeholder="blur"
                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        onLoad={() => handleImageLoad(image.id)}
                      />
                      {property.images.length > 1 && (
                        <button
                          type="button"
                          className="absolute inset-0 z-[1] cursor-pointer"
                          aria-label="Next photo"
                          onClick={() =>
                            showImage(
                              (index + 1) % property.images.length
                            )
                          }
                        />
                      )}
                    </div>
                    {/* Image counter */}
                    <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {index + 1} / {property.images.length}
                    </div>
                    {/* Loading indicator */}
                    {!loadedImages.has(image.id) && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      </div>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 z-10 bg-white/90 hover:bg-white border-2 border-gray-200 shadow-lg" />
            <CarouselNext className="right-4 z-10 bg-white/90 hover:bg-white border-2 border-gray-200 shadow-lg" />
          </Carousel>

          {/* Thumbnail grid below carousel */}
          {property.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {(thumbsExpanded
                ? property.images
                : property.images.slice(0, 8)
              ).map((image, index) => (
                <button
                  key={`thumb-${image.id}`}
                  type="button"
                  onClick={() => showImage(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={activeImage === index ? "true" : undefined}
                  className={`aspect-square relative bg-gray-100 rounded-md overflow-hidden cursor-pointer hover:opacity-75 transition group ${
                    activeImage === index
                      ? "ring-2 ring-blue-700 ring-offset-2"
                      : ""
                  }`}
                >
                  <Image
                    src={getImageUrl(image.url)}
                    alt={`${property.title} - Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    loading="lazy"
                    sizes="(max-width: 768px) 25vw, (max-width: 1200px) 16vw, 12vw"
                    quality={60}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200"></div>
                </button>
              ))}
              {!thumbsExpanded && property.images.length > 8 && (
                <button
                  type="button"
                  onClick={() => {
                    setThumbsExpanded(true);
                    showImage(8);
                  }}
                  aria-label={`Show ${property.images.length - 8} more photos`}
                  className="aspect-square bg-gray-200 rounded-md flex items-center justify-center cursor-pointer transition hover:bg-gray-300"
                >
                  <span className="text-sm text-gray-700 font-medium">
                    +{property.images.length - 8}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="relative bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <svg
              className="w-16 h-16 text-gray-300 mx-auto mb-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-gray-400">No images available</span>
          </div>
        </div>
      )}
    </div>
  );
}
