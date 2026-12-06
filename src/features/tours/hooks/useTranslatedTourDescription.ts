import { useEffect, useState } from "react";
import type { TourData } from "@/features/tours/types";

/**
 * Returns the tour description, replacing the CMS text with a translated one
 * from the description API when the tour is flagged as needing translation.
 */
export function useTranslatedTourDescription(tour: TourData, locale: string): TourData["description"] {
  const [description, setDescription] = useState(tour.description);

  useEffect(() => {
    setDescription(tour.description);
    if (!tour.descriptionNeedsTranslation || locale === "en") return;

    let cancelled = false;
    fetch(
      `/api/tours/${encodeURIComponent(tour.documentId)}/description?locale=${encodeURIComponent(locale)}`
    )
      .then(async (response) => {
        if (!response.ok) return null;
        return (await response.json()) as { description?: string };
      })
      .then((data) => {
        if (!cancelled && data?.description) setDescription(data.description);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [locale, tour.description, tour.descriptionNeedsTranslation, tour.documentId]);

  return description;
}
