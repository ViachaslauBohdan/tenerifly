import { describe, expect, it } from "vitest";
import {
  carMetaDescription,
  carPageTitle,
  looksLikeEnglishCarCopy,
} from "./carSeo";

const SAMPLE_CAR = {
  title: "Opel Corsa",
  description: "Reliable small car for rent at Tenerife Los Gigantes!",
  rental_prices: { day_1: 35, currency: "EUR" },
  specifications: {
    make: "Opel",
    model: "Corsa",
    year: 2022,
    fuel: "petrol",
    transmission: "manual",
    power: 75,
    seats: 5,
    doors: 5,
    color: "white",
    body_type: "hatchback",
    drive_type: "fwd",
  },
  location: { city: "Los Gigantes", region: "Tenerife", address: "" },
};

describe("carSeo", () => {
  it("produces unique localized titles across all 7 locales", () => {
    const locales = ["en", "ru", "ua", "pl", "de", "es", "fr"] as const;
    const titles = locales.map((loc) => carPageTitle("Opel Corsa", loc));
    expect(new Set(titles).size).toBe(7);
    expect(carPageTitle("Opel Corsa", "ua")).toBe("Оренда Opel Corsa на Тенеріфе");
    expect(carPageTitle("Opel Corsa", "pl")).toBe("Wynajem Opel Corsa na Teneryfie");
  });

  it("detects English boilerplate descriptions on non-English locales", () => {
    expect(looksLikeEnglishCarCopy(SAMPLE_CAR.description, "en")).toBe(false);
    expect(looksLikeEnglishCarCopy(SAMPLE_CAR.description, "ru")).toBe(true);
    expect(looksLikeEnglishCarCopy(SAMPLE_CAR.description, "ua")).toBe(true);
    expect(looksLikeEnglishCarCopy(SAMPLE_CAR.description, "pl")).toBe(true);
    expect(looksLikeEnglishCarCopy("Зручне авто для подорожей Тенеріфе.", "ua")).toBe(false);
    expect(looksLikeEnglishCarCopy("Ekonomiczne auto miejskie na Teneryfę.", "pl")).toBe(false);
  });

  it("replaces English car boilerplate with localized <=160 char descriptions across all 7 locales", () => {
    const locales = ["en", "ru", "ua", "pl", "de", "es", "fr"] as const;
    const descs = locales.map((loc) => carMetaDescription(SAMPLE_CAR, loc));
    for (const d of descs) {
      expect(d.length).toBeGreaterThan(50);
      expect(d.length).toBeLessThanOrEqual(160);
    }
    expect(new Set(descs).size).toBe(7);
    expect(carMetaDescription(SAMPLE_CAR, "ua")).toMatch(/Оренда Opel Corsa/);
    expect(carMetaDescription(SAMPLE_CAR, "pl")).toMatch(/Wynajem Opel Corsa/);
    expect(carMetaDescription(SAMPLE_CAR, "ru")).toMatch(/Аренда Opel Corsa/);
  });

  it("preserves real localized CMS descriptions when present", () => {
    const localized = {
      ...SAMPLE_CAR,
      description: "Компактний і надійний автомобіль для поїздок островом Тенеріфе.",
    };
    expect(carMetaDescription(localized, "ua")).toBe(
      "Компактний і надійний автомобіль для поїздок островом Тенеріфе."
    );
  });
});
