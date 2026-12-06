"use client";

import { useState, useEffect } from "react";
import { cmsLocale } from "@/lib/locale";
import { DeferredSimpleBookingPopup } from "@/features/booking/components/DeferredSimpleBookingPopup";
import { bookingDistrict } from "@/features/booking/lib/bitrix24Lead";
import { ApartmentManagerContactPopup } from "@/features/booking/components/ApartmentManagerContactPopup";
import type { Locale } from "@/types/locale";
import { formatPropertyPriceLabel } from "@/features/apartments/lib/propertyPrice";
import type { ApartmentCardTranslations, PropertyData } from "@/features/apartments/types";
import { getFoundPropertiesText } from "@/features/apartments/lib/apartmentsCatalog";
import { ApartmentListItem } from "./ApartmentListItem";

interface ApartmentCardProps {
  translations: ApartmentCardTranslations;
  language: string;
  apartments?: PropertyData[];
  allFilteredApartments?: PropertyData[];
}

const ApartmentCard = ({
  translations,
  language,
  apartments: providedApartments,
  allFilteredApartments,
}: ApartmentCardProps) => {
  const [apartments, setApartments] = useState<PropertyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isManagerContactOpen, setIsManagerContactOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<PropertyData | null>(
    null
  );
  const [managerPropertyTitle, setManagerPropertyTitle] = useState("");

  // Функция для создания заголовков с авторизацией
  const getAuthHeaders = () => {
    const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  };

  useEffect(() => {
    // Если переданы отфильтрованные апартаменты, используем их
    if (providedApartments !== undefined) {
      setApartments(providedApartments);
      setLoading(false);
      setError(null);
      return;
    }

    // Если нет переданных апартаментов, загружаем все
    const fetchApartments = async () => {
      try {
        setLoading(true);
        setError(null);

        const apiUrl =
          process.env.NEXT_PUBLIC_STRAPI_API_URL ||
          "https://tenerifly-strapi-production.up.railway.app";
        console.log("ApartmentCard API URL:", apiUrl); // Для отладки

        const response = await fetch(
          `${apiUrl}/api/properties?populate=*&pagination[pageSize]=1000&locale=${cmsLocale(language)}`,
          {
            headers: getAuthHeaders(),
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch properties: ${response.status}`);
        }

        const data = await response.json();
        setApartments(data.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error("Error fetching properties:", err);
        setApartments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchApartments();
  }, [providedApartments, language]);

  // Обновляем апартаменты при изменении отфильтрованного списка
  useEffect(() => {
    if (providedApartments) {
      setApartments(providedApartments);
      setLoading(false);
    }
  }, [providedApartments]);

  const handleBookNow = (property: PropertyData) => {
    setSelectedProperty(property);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedProperty(null);
  };

  const getPrice = (property: PropertyData) => {
    if (property.price && property.price.amount) {
      return formatPropertyPriceLabel({
        amount: property.price.amount,
        currency: property.price.currency,
        period: property.price.period,
        language,
      });
    }
    return property.type === "rent" ? "≈ €850/day" : "€250000";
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
        <div className="text-red-600 mb-2">Error loading properties</div>
        <div className="text-red-500 text-sm">{error}</div>
      </div>
    );
  }

  if (apartments.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
        <div className="text-gray-500 text-lg mb-2">
          {allFilteredApartments && allFilteredApartments.length > 0
            ? language === "en"
              ? "No properties available on this page"
              : language === "ru"
                ? "Нет недвижимости на этой странице"
                : language === "pl"
                  ? "Brak nieruchomości na tej stronie"
                  : language === "fr"
                    ? "Aucune propriété disponible sur cette page"
                    : "Немає нерухомості на цій сторінці"
            : language === "en"
              ? "No properties available"
              : language === "ru"
                ? "Нет доступной недвижимости"
                : language === "pl"
                  ? "Brak dostępnych nieruchomości"
                  : language === "fr"
                    ? "Aucune propriété disponible"
                    : "Немає доступної нерухомості"}
        </div>
        {allFilteredApartments && allFilteredApartments.length > 0 && (
          <div className="text-gray-400 text-sm">
            {language === "en"
              ? "Try changing the page or adjusting filters"
              : language === "ru"
                ? "Попробуйте изменить страницу или настройки фильтрации"
                : language === "pl"
                  ? "Spróbuj zmienić stronę lub dostosować filtry"
                  : language === "fr"
                    ? "Essayez de changer la page ou d'ajuster les filtres"
                    : "Спробуйте змінити сторінку або налаштування фільтрів"}
          </div>
        )}
        {(!allFilteredApartments || allFilteredApartments.length === 0) && (
          <div className="text-gray-400 text-sm">
            {language === "en"
              ? "Try adjusting your search filters"
              : language === "ru"
                ? "Попробуйте изменить параметры фильтрации"
                : language === "pl"
                  ? "Spróbuj dostosować filtry wyszukiwania"
                  : language === "fr"
                    ? "Essayez d'ajuster vos filtres de recherche"
                    : "Спробуйте змінити параметри фільтрації"}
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
          {getFoundPropertiesText(language)}:{" "}
          <span className="font-semibold text-gray-900">
            {apartments.length}
          </span>
        </div>
      </div>

      {/* Сетка недвижимости */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {apartments.map((property) => (
          <ApartmentListItem
            key={property.id}
            property={property} language={language} translations={translations} getPrice={getPrice} onBookNow={handleBookNow} onContactManager={(propertyTitle) => {
              setManagerPropertyTitle(propertyTitle);
              setIsManagerContactOpen(true);
            }}
          />
        ))}
      </div>

      {/* Booking Modal — lazy-loaded when opened */}
      {selectedProperty && isBookingModalOpen && (
        <DeferredSimpleBookingPopup
          opened={isBookingModalOpen}
          onClose={handleCloseBookingModal}
          item={{
            name: selectedProperty.title,
            price: selectedProperty.price
              ? getPrice(selectedProperty)
              : undefined,
            currency: selectedProperty.price?.currency,
            contactEmail: selectedProperty.contact?.email,
            district: bookingDistrict(selectedProperty.location),
          }}
          variant="apartment"
          currentLocale={language as Locale}
        />
      )}

      {isManagerContactOpen && (
        <ApartmentManagerContactPopup
          opened={isManagerContactOpen}
          onClose={() => setIsManagerContactOpen(false)}
          propertyTitle={managerPropertyTitle}
          locale={language as Locale}
        />
      )}
    </div>
  );
};

export default ApartmentCard;
