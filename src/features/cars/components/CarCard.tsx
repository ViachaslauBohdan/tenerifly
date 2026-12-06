"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { DeferredSimpleBookingPopup } from "@/features/booking/components/DeferredSimpleBookingPopup";
import { bookingDistrict } from "@/features/booking/lib/bitrix24Lead";
import { ApartmentManagerContactPopup } from "@/features/booking/components/ApartmentManagerContactPopup";
import type { CarsTranslations } from "@/features/cars/types";
import type { CarData } from "@/features/cars/types";
import { getFoundCarsText, getFilterActiveText } from "@/features/cars/lib/carsCatalog";
import { CarListItem } from "./CarListItem";

interface CarCardProps {
  // Переводы приходят из Strapi и могут меняться по структуре
  translations: CarsTranslations;
  language: string;
  cars?: CarData[]; // Добавляем пропс для отфильтрованных машин
}

const CarCard = ({
  translations,
  language,
  cars: filteredCars,
}: CarCardProps) => {
  const [cars, setCars] = useState<CarData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isManagerContactOpen, setIsManagerContactOpen] = useState(false);
  const [managerCarTitle, setManagerCarTitle] = useState("");
  const [selectedCar, setSelectedCar] = useState<CarData | null>(null);

  // Функция для создания заголовков с авторизацией
  const getAuthHeaders = () => {
    const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  };

  useEffect(() => {
    // Если есть отфильтрованные машины, используем их
    if (filteredCars) {
      setCars(filteredCars);
      setLoading(false);
      return;
    }

    // Если нет отфильтрованных машин, загружаем все
    const fetchCars = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
        console.log("CarCard API URL:", apiUrl); // Для отладки

        const response = await fetch(
          `${apiUrl}/api/documents/cars?populate=*`,
          {
            headers: getAuthHeaders(),
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch cars: ${response.status}`);
        }

        const data = await response.json();
        setCars(data.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error("Error fetching cars:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [filteredCars]);

  // Обновляем машины при изменении отфильтрованного списка
  useEffect(() => {
    if (filteredCars) {
      setCars(filteredCars);
      setLoading(false);
    }
  }, [filteredCars]);
  const { createLocaleLink, locale } = useTranslation();

  const handleOpenBookingModal = (car: CarData) => {
    setSelectedCar(car);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedCar(null);
  };

  const formatDailyRent = (car: CarData): string | null => {
    const raw = car.rental_prices?.day_1;
    const amount = typeof raw === "number" ? raw : Number(raw);
    if (!Number.isFinite(amount) || amount <= 0) return null;
    const code = car.rental_prices?.currency || "EUR";
    const symbol =
      ({ EUR: "€", USD: "$", GBP: "£" } as Record<string, string>)[code] ||
      code;
    const perDay: Record<string, string> = {
      en: "/day",
      ru: "/день",
      ua: "/день",
      uk: "/день",
      pl: "/dzień",
      de: "/Tag",
      es: "/día",
      fr: "/jour",
    };
    return `${symbol}${amount}${perDay[language] || perDay.en}`;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-sm border overflow-hidden animate-pulse"
          >
            <div className="aspect-video bg-gray-200"></div>
            <div className="p-6">
              <div className="h-6 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-4 w-2/3"></div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="h-4 bg-gray-200 rounded"></div>
                ))}
              </div>
              <div className="flex gap-3">
                <div className="flex-1 h-10 bg-gray-200 rounded"></div>
                <div className="flex-1 h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 mb-2">Error loading cars</div>
        <div className="text-red-500 text-sm">{error}</div>
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
        <div className="text-gray-500 text-lg mb-2">
          {filteredCars !== undefined
            ? "Нет автомобилей, соответствующих выбранным фильтрам"
            : "No cars available"}
        </div>
        {filteredCars !== undefined && (
          <div className="text-gray-400 text-sm">
            Попробуйте изменить параметры фильтрации
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Счетчик результатов */}
      <div className="flex items-center justify-between">
        <div className="text-gray-600">
          {getFoundCarsText(language)}:{" "}
          <span className="font-semibold text-gray-900">{cars.length}</span>
        </div>
        {filteredCars !== undefined && (
          <div className="text-sm text-blue-600">
            {getFilterActiveText(language)}
          </div>
        )}
      </div>

      {/* Сетка автомобилей */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cars.map((car) => (
          <CarListItem
            key={car.id}
            car={car} formatDailyRent={formatDailyRent} onOpenBookingModal={handleOpenBookingModal} onContactManager={(carTitle) => {
              setManagerCarTitle(carTitle);
              setIsManagerContactOpen(true);
            }} language={language} createLocaleLink={createLocaleLink} translations={translations} />
        ))}
      </div>

      {/* Booking Modal — lazy-loaded when opened */}
      {selectedCar && isBookingModalOpen && (
        <DeferredSimpleBookingPopup
          opened={isBookingModalOpen}
          onClose={handleCloseBookingModal}
          item={{
            name: selectedCar.title,
            price: formatDailyRent(selectedCar) ?? undefined,
            contactEmail: selectedCar.contact?.email,
            district: bookingDistrict(selectedCar.location),
          }}
          variant="car"
          currentLocale={locale}
        />
      )}

      {isManagerContactOpen && (
        <ApartmentManagerContactPopup
          opened={isManagerContactOpen}
          onClose={() => setIsManagerContactOpen(false)}
          propertyTitle={managerCarTitle}
          locale={language}
        />
      )}
    </div>
  );
};

export default CarCard;
