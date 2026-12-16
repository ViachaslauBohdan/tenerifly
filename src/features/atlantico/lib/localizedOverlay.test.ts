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
});
