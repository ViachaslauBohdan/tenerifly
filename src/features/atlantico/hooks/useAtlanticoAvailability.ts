import { useEffect, useMemo, useState } from "react";
import { sessionsForIsoDate, weekdayTimeForIsoDate } from "@/features/atlantico/lib/availability";
import type {
  AtlanticoEventDetails,
  AtlanticoLoadLimitsResponse,
  ParsedPrices,
} from "@/features/atlantico/types";
import type { Locale } from "@/types/locale";

interface UseAtlanticoAvailabilityOptions {
  eventCode: string;
  selectedEvent: AtlanticoEventDetails | undefined;
  locale: Locale | string;
  /** Shown when the availability request fails without its own message. */
  errorMessage: string;
  /** The panel's shared error state: cleared on each load, set on failure. */
  setError: (error: string | null) => void;
}

/**
 * Loads bookable dates for the selected Atlantico event, then the session time
 * and prices for the chosen date.
 */
export function useAtlanticoAvailability({
  eventCode,
  selectedEvent,
  locale,
  errorMessage,
  setError,
}: UseAtlanticoAvailabilityOptions) {
  const [dates, setDates] = useState<string[]>([]);
  const [limits, setLimits] = useState<AtlanticoLoadLimitsResponse | null>(null);
  const [tourDate, setTourDate] = useState("");
  const [sesTime, setSesTime] = useState("00:00");
  const [prices, setPrices] = useState<ParsedPrices | null>(null);
  const [loadingAvailability, setLoadingAvailability] = useState(false);

  const sessions = useMemo(
    () => (tourDate ? sessionsForIsoDate(limits, tourDate) : []),
    [limits, tourDate]
  );

  useEffect(() => {
    if (!eventCode) return;
    let cancelled = false;

    async function loadAvailability() {
      setLoadingAvailability(true);
      setError(null);
      setPrices(null);
      setTourDate("");
      try {
        const res = await fetch(
          `/api/atlantico/availability?code=${encodeURIComponent(eventCode)}&locale=${encodeURIComponent(String(locale))}`
        );
        const data = (await res.json()) as {
          dates?: string[];
          limits?: AtlanticoLoadLimitsResponse;
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || errorMessage);
        }
        if (!cancelled) {
          const nextDates = data.dates ?? [];
          setDates(nextDates);
          setLimits(data.limits ?? null);
          setTourDate(nextDates[0] ?? "");
        }
      } catch (err) {
        if (!cancelled) {
          setDates([]);
          setLimits(null);
          setError(err instanceof Error ? err.message : errorMessage);
        }
      } finally {
        if (!cancelled) setLoadingAvailability(false);
      }
    }

    void loadAvailability();
    return () => {
      cancelled = true;
    };
  }, [errorMessage, eventCode, locale, setError]);

  useEffect(() => {
    if (!eventCode || !tourDate) {
      setPrices(null);
      return;
    }
    let cancelled = false;
    const pProd = selectedEvent?.pProd
      ? `&pProd=${encodeURIComponent(String(selectedEvent.pProd))}`
      : "";

    async function loadPrices() {
      try {
        const res = await fetch(
          `/api/atlantico/prices?code=${encodeURIComponent(eventCode)}&date=${encodeURIComponent(tourDate)}${pProd}`
        );
        const data = (await res.json()) as {
          prices?: ParsedPrices | null;
        };
        if (!cancelled) setPrices(res.ok ? data.prices ?? null : null);
      } catch {
        if (!cancelled) setPrices(null);
      }
    }

    const firstSession = sessionsForIsoDate(limits, tourDate)[0];
    setSesTime(
      firstSession?.time ||
        weekdayTimeForIsoDate(selectedEvent?.times, tourDate) ||
        "00:00"
    );
    void loadPrices();
    return () => {
      cancelled = true;
    };
  }, [eventCode, limits, selectedEvent?.pProd, selectedEvent?.times, tourDate]);

  return {
    dates,
    tourDate,
    setTourDate,
    sesTime,
    setSesTime,
    sessions,
    prices,
    loadingAvailability,
  };
}
