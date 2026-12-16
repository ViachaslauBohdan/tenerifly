import { htmlToPlainText, isAgeDisallowed } from "@/features/atlantico/lib/parse";
import { getTourInfoCopy } from "@/features/atlantico/lib/tourInfoCopy";
import type {
  AtlanticoEventDetails,
  AtlanticoTourDetails,
} from "@/features/atlantico/types";

export type TourDeparture = {
  /** Supplier label for the variant, usually the pick-up zone. */
  label: string;
  /** e.g. ["Mon 08:00", "Thu 08:00"]. */
  slots: string[];
  /** Plain-text pick-up note from the supplier, if any. */
  note: string;
};

export type TourFaqItem = { question: string; answer: string };

const UNAVAILABLE = /no disponible|not available/i;
const TIME = /^\d{1,2}:\d{2}$/;

/** Short weekday names, Monday first (matches the supplier `times` array). Fixed so server and browser render the same text. */
const WEEKDAYS: Record<string, string[]> = {
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  ru: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  ua: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"],
  pl: ["pon.", "wt.", "śr.", "czw.", "pt.", "sob.", "niedz."],
  fr: ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."],
  de: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  es: ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"],
};

function weekdayName(index: number, locale: string): string {
  return (WEEKDAYS[locale] ?? WEEKDAYS.en)[index] ?? "";
}

/** Supplier "what's included / notes" text as readable plain text. */
export function tourInfoText(tour: AtlanticoTourDetails): string {
  return htmlToPlainText(tour.faq)
    .replace(/\t+/g, "")
    .replace(/[  ]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Bookable variants with their weekly departure times and pick-up notes. */
export function tourDepartures(events: AtlanticoEventDetails[], locale: string): TourDeparture[] {
  return events
    .filter((event) => event.name && !UNAVAILABLE.test(event.name))
    .map((event) => ({
      label: event.name.trim(),
      slots: (event.times ?? []).flatMap((time, index) => {
        const value = time?.trim();
        return value && TIME.test(value) && value !== "00:00" ? [`${weekdayName(index, locale)} ${value}`] : [];
      }),
      note: htmlToPlainText(event.desc).replace(/\n{2,}/g, "\n").trim(),
    }))
    .filter((departure) => departure.slots.length > 0 || departure.note);
}

/** FAQ built only from supplier data; questions without an answer are left out. */
export function tourFaq(
  tour: AtlanticoTourDetails,
  events: AtlanticoEventDetails[],
  locale: string
): TourFaqItem[] {
  const copy = getTourInfoCopy(locale);
  const departures = tourDepartures(events, locale);
  const items: TourFaqItem[] = [];

  const schedule = departures
    .filter((departure) => departure.slots.length > 0)
    .map((departure) => `${departure.label}: ${departure.slots.join(", ")}`);
  if (schedule.length) items.push({ question: copy.questionWhen, answer: schedule.join(". ") });

  const pickup = departures
    .filter((departure) => departure.note)
    .map((departure) => `${departure.label}: ${departure.note.replace(/\n/g, " ")}`);
  if (pickup.length) items.push({ question: copy.questionPickup, answer: pickup.join(" ") });

  const ages = [
    tour.childAge
      ? isAgeDisallowed(tour.childAge)
        ? `${copy.children}: ${copy.notAllowed}`
        : `${copy.children}: ${tour.childAge} ${copy.years}`
      : "",
    tour.infantAge
      ? isAgeDisallowed(tour.infantAge)
        ? `${copy.infants}: ${copy.notAllowed}`
        : `${copy.infants}: ${tour.infantAge} ${copy.years}`
      : "",
  ].filter(Boolean);
  if (ages.length) items.push({ question: copy.questionAges, answer: ages.join("; ") });

  const info = tourInfoText(tour);
  if (info) items.push({ question: copy.questionInfo, answer: info.replace(/\s*\n+\s*/g, " ") });

  return items;
}
