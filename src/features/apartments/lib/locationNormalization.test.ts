import { describe, expect, it } from "vitest";
import {
  normalizeApartmentCity,
  sanitizeApartmentRegion,
} from "./locationNormalization";
import {
  apartmentFilterOptions,
  filterApartments,
} from "./apartmentFilters";
import { filterCars } from "@/features/cars/lib/carFilters";
import { getLocation } from "./apartmentListingLabels";
import type { PropertyData } from "@/features/apartments/types";

describe("locationNormalization", () => {
  it("strips Test District and placeholder regions", () => {
    expect(sanitizeApartmentRegion("Test District")).toBe("");
    expect(sanitizeApartmentRegion(" test district ")).toBe("");
    expect(sanitizeApartmentRegion("Tenerife")).toBe("");
    expect(sanitizeApartmentRegion("Costa Adeje")).toBe("Costa Adeje");
  });

  it("strips postal codes, merges duplicates, and drops noise cities", () => {
    expect(normalizeApartmentCity("Playa de las Americas")).toBe("Playa de las Américas");
    expect(normalizeApartmentCity("Playa de las Américas")).toBe("Playa de las Américas");
    expect(normalizeApartmentCity("Playa San Juan")).toBe("Playa de San Juan");
    expect(normalizeApartmentCity("38683 Acantilados de Los Gigantes")).toBe("Los Gigantes");
    expect(normalizeApartmentCity("Apartment")).toBe("");
    expect(normalizeApartmentCity("Tenerife")).toBe("");
  });

  it("removes Test District and duplicates from filter options and matches normalized cities", () => {
    const props = [
      {
        id: 1,
        title: "Apt 1",
        location: { city: "Playa de las Americas", region: "Test District" },
      },
      {
        id: 2,
        title: "Apt 2",
        location: { city: "Playa de las Américas", region: "Costa Adeje" },
      },
      {
        id: 3,
        title: "Apt 3",
        location: { city: "38683 Acantilados de Los Gigantes", region: "Santiago del Teide" },
      },
    ];

    const opts = apartmentFilterOptions(props);
    expect(opts.districts).toEqual(["Costa Adeje", "Santiago del Teide"]);
    expect(opts.cities).toEqual(["Los Gigantes", "Playa de las Américas"]);

    const matched = filterApartments(props, {
      q: "",
      type: "",
      propertyType: "",
      city: "Playa de las Américas",
      district: "",
      rooms: "",
      areaFrom: "",
      areaTo: "",
      priceFrom: "",
      priceTo: "",
      floorFrom: "",
      floorTo: "",
      yearBuiltFrom: "",
      yearBuiltTo: "",
      propertyStatus: "",
      condition: "",
      balcony: false,
      terrace: false,
      garden: false,
      parking: false,
      furnished: false,
      airConditioner: false,
      wifi: false,
      washingMachine: false,
      dishwasher: false,
    });
    expect(matched.map((p) => p.title)).toEqual(["Apt 1", "Apt 2"]);
  });

  it("omits Test District from apartment card location labels", () => {
    const property = {
      location: { city: "Playa de las Americas", region: "Test District" },
    } as PropertyData;
    expect(getLocation(property)).toBe("Playa de las Américas");
  });

  it("excludes type=sale cars in filterCars", () => {
    const matched = filterCars(
      [
        { id: 1, title: "Opel Corsa", type: "rent" },
        { id: 2, title: "Sale Car", type: "sale" },
      ],
      {
        brand: "",
        model: "",
        yearFrom: "",
        yearTo: "",
        mileageFrom: "",
        mileageTo: "",
        priceFrom: "",
        priceTo: "",
        fuel: "",
        transmission: "",
        doors: "",
        seats: "",
        bodyType: "",
        powerFrom: "",
        powerTo: "",
        color: "",
        type: "",
        carStatus: "",
        location: "",
        airConditioner: false,
        rearCamera: false,
        multimedia: false,
        availableFrom: "",
        q: "",
      }
    );
    expect(matched.map((c) => c.title)).toEqual(["Opel Corsa"]);
  });
});
