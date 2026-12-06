"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ApartmentCard from "./ApartmentCard";
import ApartmentsFilter from "./ApartmentsFilter";
import { parseUrlParamsExcludingPagination, filtersToUrlParams } from "@/lib/filterUtils";
import type { ApartmentFilterParams } from "@/types/filters";
import { useFilterSync } from "@/hooks/useFilterSync";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle, cmsLocale } from "@/lib/locale";
import { CatalogBackLink } from "@/components/CatalogBackLink";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import { CatalogSearchField } from "@/components/CatalogSearchField";
import { catalogSearchCopy } from "@/lib/catalogSearch";
import translations from "@/i18n/apartments.json";
import type { PropertyData } from "@/features/apartments/types";
import { CatalogPaginationControls } from "@/components/CatalogPaginationControls";
import { apartmentsPaginationLabels } from "@/features/apartments/lib/apartmentsPaginationCopy";
import { DEFAULT_APARTMENT_FILTERS, getLoadingPropertiesText } from "@/features/apartments/lib/apartmentsCatalog";

interface ApartmentsPageClientProps {
  initialProperties?: PropertyData[];
}

export default function ApartmentsPageClient({
  initialProperties,
}: ApartmentsPageClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { locale, createLocaleLink } = useTranslation();

  // Инициализация фильтров из URL параметров
  const [filters, setFilters] = useState<ApartmentFilterParams>(() => {
    if (searchParams) {
      const urlFilters = parseUrlParamsExcludingPagination(searchParams);
      return {
        ...DEFAULT_APARTMENT_FILTERS,
        ...urlFilters,
      };
    }

    return { ...DEFAULT_APARTMENT_FILTERS };
  });

  // Состояния для всех и отфильтрованных апартаментов
  const [allApartments, setAllApartments] = useState<PropertyData[]>(
    initialProperties || []
  );
  const [filteredApartments, setFilteredApartments] = useState<PropertyData[]>(
    initialProperties || []
  );
  const [initialLoadComplete, setInitialLoadComplete] =
    useState(!!initialProperties);

  // Используем хук синхронизации фильтров с URL
  const {
    handleFilterChange: handleFilterChangeSync,
    resetFilters: resetFiltersSync,
  } = useFilterSync({
    pageType: "apartments",
    filters,
    onFiltersChange: (newFilters) => {
      setFilters(newFilters as ApartmentFilterParams);
    },
    onFiltersChanged: () => setFiltersChanged(true),
  });

  const apartmentSearchQueryKey = searchParams?.toString() ?? "";

  useEffect(() => {
    if (!searchParams) return;
    const raw = parseUrlParamsExcludingPagination(searchParams);
    setFilters((prev) => {
      const next = { ...DEFAULT_APARTMENT_FILTERS, ...raw } as ApartmentFilterParams;
      return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
    });
  }, [apartmentSearchQueryKey, searchParams]);

  // Инициализация текущей страницы из URL параметров
  const [currentPage, setCurrentPage] = useState(() => {
    if (searchParams) {
      const page = searchParams.get("page");
      const pageNumber = page ? parseInt(page, 10) : 1;
      return pageNumber >= 1 ? pageNumber : 1;
    }
    return 1;
  });
  const [itemsPerPage] = useState(12); // Show 12 apartments per page
  const [filtersChanged, setFiltersChanged] = useState(false);

  // Функция для создания заголовков с авторизацией
  const getAuthHeaders = () => {
    const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  };

  // SSG data initialization - use server data if available
  useEffect(() => {
    if (initialProperties && initialProperties.length > 0) {
      // Use SSG data - this is the primary path for production
      console.log("🏠 Using SSG data:", initialProperties.length, "properties");
      setAllApartments(initialProperties);
      setInitialLoadComplete(true);
    } else {
      // Fallback: only load on client if no SSG data available
      console.log("⚠️ No SSG data, loading on client as fallback");
      const loadAllApartments = async () => {
        try {
          const apiUrl =
            process.env.NEXT_PUBLIC_STRAPI_API_URL ||
            "https://tenerifly-strapi-production.up.railway.app";

          const response = await fetch(
            `${apiUrl}/api/properties?populate=*&pagination[pageSize]=1000&locale=${cmsLocale(locale)}`,
            { headers: getAuthHeaders() }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (data.data) {
            setAllApartments(data.data);
            setFilteredApartments(data.data);
          }
        } catch (error) {
          console.error("Error loading properties:", error);
        } finally {
          setInitialLoadComplete(true);
        }
      };

      loadAllApartments();
    }
  }, [initialProperties, locale]);

  const t = pickLocaleBundle(translations, locale);

  // Синхронизация текущей страницы с URL при изменении searchParams
  useEffect(() => {
    if (searchParams) {
      const page = searchParams.get("page");
      const newPage = page ? parseInt(page, 10) : 1;
      // Проверяем валидность страницы перед установкой
      const maxPages = Math.max(
        1,
        Math.ceil(filteredApartments.length / itemsPerPage)
      );
      const validPage = newPage >= 1 && newPage <= maxPages ? newPage : 1;
      if (validPage !== currentPage) {
        setCurrentPage(validPage);
      }
    }
  }, [searchParams, currentPage, filteredApartments.length, itemsPerPage]);

  // Функция для обновления URL с пагинацией
  const updateUrlWithPage = useCallback(
    (page: number) => {
      if (page < 1) return;

      const params = filtersToUrlParams(filters);
      if (page > 1) {
        params.set("page", page.toString());
      }
      const queryString = params.toString();
      const path = createLocaleLink("/apartments");
      const url = queryString ? `${path}?${queryString}` : path;
      router.replace(url, { scroll: false });
    },
    [filters, router, createLocaleLink]
  );

  // Дополнительная проверка для корректной работы пагинации
  useEffect(() => {
    const totalPages = Math.ceil(filteredApartments.length / itemsPerPage);
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(1);
      updateUrlWithPage(1);
    }
  }, [filteredApartments.length, currentPage, itemsPerPage, updateUrlWithPage]);

  // Optimized function for updating filtered apartments
  const handleApartmentsUpdate = useCallback(
    (updatedApartments: PropertyData[]) => {
      console.log("🔄 handleApartmentsUpdate called:", {
        updatedLength: updatedApartments.length,
        currentLength: filteredApartments.length,
        filtersChanged,
      });

      // Only update if the data actually changed
      if (
        JSON.stringify(updatedApartments) !== JSON.stringify(filteredApartments)
      ) {
        console.log("📝 Updating filtered apartments");
        setFilteredApartments(updatedApartments);

        // Сбрасываем страницу на первую только при изменении фильтров
        if (filtersChanged) {
          console.log("🔧 Filters changed, resetting to page 1");
          setCurrentPage(1);
          updateUrlWithPage(1);
          setFiltersChanged(false);
        } else {
          // Проверяем, что текущая страница не превышает общее количество страниц
          const newTotalPages = Math.ceil(
            updatedApartments.length / itemsPerPage
          );
          if (currentPage > newTotalPages && newTotalPages > 0) {
            console.log("📄 Current page exceeds total, resetting to page 1");
            setCurrentPage(1);
            updateUrlWithPage(1);
          }
        }
      } else {
        console.log("⏭️ No update needed, data unchanged");
      }
    },
    [
      filteredApartments,
      currentPage,
      itemsPerPage,
      updateUrlWithPage,
      filtersChanged,
    ]
  );

  // Memoized pagination logic for instant updates
  const paginationData = useMemo(() => {
    console.log("🧮 Recalculating pagination:", {
      filteredApartments: filteredApartments.length,
      currentPage,
      itemsPerPage,
    });

    const totalPages = Math.ceil(filteredApartments.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentApartments = filteredApartments.slice(startIndex, endIndex);

    console.log("📊 Pagination result:", {
      totalPages,
      startIndex,
      endIndex,
      currentApartments: currentApartments.length,
    });

    return { totalPages, startIndex, endIndex, currentApartments };
  }, [filteredApartments, currentPage, itemsPerPage]);

  const { totalPages, startIndex, endIndex, currentApartments } =
    paginationData;

  // Optimized pagination handlers for instant updates
  const handlePageChange = useCallback(
    (page: number) => {
      if (page >= 1 && page <= totalPages && page !== currentPage) {
        console.log("🔄 Page change:", currentPage, "->", page);
        const startTime = performance.now();

        setCurrentPage(page);
        updateUrlWithPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });

        const endTime = performance.now();
        console.log("⚡ Page change completed in:", endTime - startTime, "ms");
      }
    },
    [currentPage, totalPages, updateUrlWithPage]
  );

  const handlePreviousPage = useCallback(() => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  }, [currentPage, handlePageChange]);

  const handleNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  }, [currentPage, totalPages, handlePageChange]);

  return (
    <CatalogDetailShell>
        <CatalogBackLink
          href={createLocaleLink("/")}
          label={t.backToHome}
        />

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {t.apartmentsInTenerife}
          </h1>
        </div>

        <CatalogSearchField
          locale={locale}
          value={typeof filters.q === "string" ? filters.q : ""}
          placeholder={catalogSearchCopy(locale).namePlaceholder}
          onChange={(value) => handleFilterChangeSync("q", value)}
        />

        <div className="space-y-6">
          {/* Filters Sidebar - передаем все апартаменты в компонент фильтра */}
          <ApartmentsFilter
            filters={filters}
            onFilterChange={handleFilterChangeSync}
            onResetFilters={resetFiltersSync}
            onApartmentsUpdate={handleApartmentsUpdate}
            translations={t}
            allApartments={allApartments}
          />

          {/* Apartments Grid - показываем отфильтрованные апартаменты */}
          <div className="flex-1">
            {initialLoadComplete ? (
              <>
                <ApartmentCard
                  translations={t}
                  language={locale}
                  apartments={currentApartments}
                  allFilteredApartments={filteredApartments}
                />

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Results info */}
                    <div className="text-sm text-gray-600">
                      {locale === "en"
                        ? `Showing ${startIndex + 1}-${Math.min(endIndex, filteredApartments.length)} of ${filteredApartments.length} properties`
                        : locale === "ru"
                          ? `Показано ${startIndex + 1}-${Math.min(endIndex, filteredApartments.length)} из ${filteredApartments.length} объектов`
                          : locale === "pl"
                            ? `Pokazano ${startIndex + 1}-${Math.min(endIndex, filteredApartments.length)} z ${filteredApartments.length} nieruchomości`
                            : locale === "fr"
                              ? `Affichage de ${startIndex + 1}-${Math.min(endIndex, filteredApartments.length)} sur ${filteredApartments.length} propriétés`
                              : `Показано ${startIndex + 1}-${Math.min(endIndex, filteredApartments.length)} з ${filteredApartments.length} об'єктів`}
                    </div>

                    <CatalogPaginationControls
                      currentPage={currentPage}
                      totalPages={totalPages}
                      previousLabel={apartmentsPaginationLabels(locale).previous}
                      nextLabel={apartmentsPaginationLabels(locale).next}
                      onPageChange={handlePageChange}
                      onPreviousPage={handlePreviousPage}
                      onNextPage={handleNextPage}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">
                  {getLoadingPropertiesText(locale)}
                </span>
              </div>
            )}
          </div>
        </div>

    </CatalogDetailShell>
  );
}
