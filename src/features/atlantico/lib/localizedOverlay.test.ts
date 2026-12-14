import { describe, expect, it } from "vitest";
import {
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
    const brand = { id: "1", code: "14", name: "Siam Park", desc: "EN" };
    expect(localizeAtlanticoTour(brand, "pl")).toBe(brand);
  });

  it("keeps English fields that have no translation", () => {
    const tour = { id: "1", code: "97", name: "Sunset and Stars on Teide", desc: "EN" };
    const result = localizeAtlanticoTour(tour, "ua");
    expect(result.name).toBe("Захід сонця і зорі на Тейде");
    expect(result.desc).toBe("EN");
  });
});

describe("localizeAtlanticoEvent", () => {
  it("translates known departure names, ignoring supplier whitespace", () => {
    const event = { id: "2558", code: "509", name: " Departures from South zone " };
    expect(localizeAtlanticoEvent(event, "pl").name).toBe("Wyjazdy z południa wyspy");
    expect(localizeAtlanticoEvent(event, "en")).toBe(event);
  });
});
