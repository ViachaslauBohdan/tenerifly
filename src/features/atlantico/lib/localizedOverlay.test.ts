import { describe, expect, it } from "vitest";
import {
  localizeAtlanticoClassification,
  localizeAtlanticoEvent,
  localizeAtlanticoTour,
} from "./localizedOverlay";

const teide = {
  id: "915",
  code: "55",
  name: "Jeep Safari Teide Half Day",
  desc: "English description",
  faq: "English notes",
};

describe("localizeAtlanticoTour", () => {
  it("replaces supplier text for Ukrainian (ua URL locale) and Polish", () => {
    expect(localizeAtlanticoTour(teide, "ua").name).toBe("Джип-сафари на Тейде (пів дня)");
    expect(localizeAtlanticoTour(teide, "pl").name).toBe("Jeep safari na Teide (pół dnia)");
    expect(localizeAtlanticoTour(teide, "pl").desc).not.toBe("English description");
    expect(localizeAtlanticoTour(teide, "pl").faq).not.toBe("English notes");
  });

  it("keeps supplier text for other locales and untranslated tours", () => {
    expect(localizeAtlanticoTour(teide, "en")).toBe(teide);
    expect(localizeAtlanticoTour(teide, "ru")).toBe(teide);
    const untranslated = { id: "1", code: "9999", name: "Untranslated Brand", desc: "EN" };
    expect(localizeAtlanticoTour(untranslated, "pl")).toBe(untranslated);
  });

  it("keeps English fields that have no translation", () => {
    const tour = { id: "1", code: "189", name: "Atlantic Moto - Rent a Moto", desc: "EN", faq: "EN FAQ" };
    const result = localizeAtlanticoTour(tour, "ua");
    expect(result.name).toBe("Atlantic Moto — прокат мотоциклів");
    expect(result.desc).not.toBe("EN");
    expect(result.faq).toBe("EN FAQ");
  });
});

describe("localizeAtlanticoEvent", () => {
  it("translates known departure names, ignoring supplier whitespace", () => {
    const event = { id: "2558", code: "509", name: " Departures from South zone " };
    expect(localizeAtlanticoEvent(event, "pl").name).toBe("Wyjazdy z południa wyspy");
    expect(localizeAtlanticoEvent(event, "en")).toBe(event);
  });

  it("translates event name and pick-up description by event id for tour 340", () => {
    const event = { id: "1920", code: "1920", name: "from the South", desc: "Pick-up in the South Zone" };
    const ua = localizeAtlanticoEvent(event, "ua");
    const pl = localizeAtlanticoEvent(event, "pl");
    expect(ua.name).toContain("півдня");
    expect(ua.desc).toContain("Збір у південній зоні");
    expect(pl.name).toContain("południa");
    expect(pl.desc).toContain("Odbiór w południowej części");
  });
});

describe("localizeAtlanticoClassification", () => {
  it("translates Atlantico categories for Ukrainian and Polish catalogs", () => {
    const coach = { id: "1312481776", code: "20", name: "Coach Tours", desc: "EN desc" };
    const parks = { id: "1265045344", code: "22", name: "Theme parks", desc: "EN desc" };

    expect(localizeAtlanticoClassification(coach, "ua").name).toBe("Автобусні екскурсії");
    expect(localizeAtlanticoClassification(parks, "ua").name).toBe("Тематичні парки");
    expect(localizeAtlanticoClassification(coach, "pl").name).toBe("Wycieczki autokarowe");
    expect(localizeAtlanticoClassification(parks, "pl").name).toBe("Parki rozrywki");
    expect(localizeAtlanticoClassification(coach, "en")).toBe(coach);
  });

  it("translates baby gear rental category out of Spanish on EN/RU/DE/FR", () => {
    const baby = { id: "1780307100", code: "1780307100", name: "Alquiler de Artículos para Bebés" };
    expect(localizeAtlanticoClassification(baby, "en").name).toBe("Baby Gear Rental");
    expect(localizeAtlanticoClassification(baby, "ru").name).toBe("Аренда детских товаров");
    expect(localizeAtlanticoClassification(baby, "de").name).toBe("Babyausstattung mieten");
    expect(localizeAtlanticoClassification(baby, "fr").name).toBe("Location de matériel bébé");
    expect(localizeAtlanticoClassification(baby, "es").name).toBe("Alquiler de Artículos para Bebés");
  });

  it("translates Teide Cable Car options and transfer plazas labels across locales", () => {
    const cable = { id: "1442", code: "1442", name: "Cable Car Ticket + Audioguide" };
    expect(localizeAtlanticoEvent(cable, "ru").name).toBe("Билет на канатную дорогу + аудиогид");
    expect(localizeAtlanticoEvent(cable, "ua").name).toBe("Квиток на канатну дорогу + аудіогід");
    expect(localizeAtlanticoEvent(cable, "pl").name).toBe("Bilet na kolejkę linową + audioprzewodnik");
    expect(localizeAtlanticoEvent(cable, "RUS").name).toBe("Билет на канатную дорогу + аудиогид");

    const seats = { id: "2141", code: "2141", name: "1 - 4 plazas" };
    expect(localizeAtlanticoEvent(seats, "en").name).toBe("1–4 seats");
    expect(localizeAtlanticoEvent(seats, "ru").name).toBe("1–4 мест");
    expect(localizeAtlanticoEvent(seats, "ua").name).toBe("1–4 місць");
    expect(localizeAtlanticoEvent(seats, "pl").name).toBe("1–4 miejsc");
  });
});
