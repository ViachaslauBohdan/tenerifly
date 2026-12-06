import { describe, expect, it } from "vitest";
import { googleMapsSearchUrl, propertyMapSearch } from "./propertyMapQuery";

describe("propertyMapSearch", () => {
  it("places a street address ahead of the town", () => {
    const search = propertyMapSearch({
      address: "Calle Venezuela (Ponderosa complex)",
      city: "Costa Adeje",
      region: "Tenerife",
    });

    expect(search).toMatchObject({
      precision: "address",
      label: "Calle Venezuela",
      areaLabel: "Costa Adeje",
      placeKey: "costa adeje",
      query: "Calle Venezuela, Costa Adeje, Tenerife",
    });
  });

  it("ties a pasted Google address to the street and the postal code on that line", () => {
    const search = propertyMapSearch({
      address: "C. Venezuela, 18, 38660 Costa Adeje, Santa Cruz de Tenerife",
      city: "Costa Adeje",
      region: "Costa Adeje",
      postalCode: "38670",
    });

    expect(search?.queries[0]).toBe("18 Calle Venezuela, 38660, Tenerife");
    expect(search?.label).toBe("Calle Venezuela");
    expect(search?.precision).toBe("address");
    expect(search?.queries).not.toContain("18 Calle Venezuela, 38670, Tenerife");
  });

  it("keeps the neighbourhood when the street number is a unit inside a complex", () => {
    const search = propertyMapSearch({
      address: "Calle Venezuela, 605 (Ponderosa), San Eugenio Bajo",
      city: "Costa Adeje",
      region: "Tenerife",
      postalCode: "38670",
    });

    expect(search?.queries[0]).toBe(
      "Calle Venezuela, San Eugenio Bajo, Tenerife"
    );
    expect(search?.queries.join(" ")).not.toContain("38670");
  });

  it("cuts an address that was pasted twice", () => {
    const search = propertyMapSearch({
      address:
        "C. la Hondura, 22, 38683 Santiago del Teide, Santa Cruz de Tenerife, SpainC. la Hondura, 22, 38683 Santiago del Teide, Santa Cruz de Tenerif",
      city: "38683 Acantilados de Los Gigantes",
      region: "Tenerife",
    });

    expect(search?.queries[0]).toBe("22 Calle la Hondura, 38683, Tenerife");
    expect(search?.precision).toBe("address");
    expect(search?.placeKey).toBe("acantilados de los gigantes");
  });

  it("uses the town when the address only repeats the town name", () => {
    const search = propertyMapSearch({
      address: "Los Cristianos",
      city: "Los Cristianos",
      region: "Tenerife",
    });

    expect(search).toMatchObject({
      precision: "city",
      label: "Los Cristianos",
      query: "Los Cristianos, Tenerife, Spain",
    });
  });

  it("drops a postal code stuck to the town name", () => {
    const search = propertyMapSearch({
      address: "",
      city: "38683 Acantilados de Los Gigantes",
      region: "Tenerife",
    });

    expect(search).toMatchObject({
      precision: "city",
      label: "Acantilados de Los Gigantes",
      placeKey: "acantilados de los gigantes",
    });
  });

  it("uses a real district when the town is missing", () => {
    const search = propertyMapSearch({
      address: "-",
      city: "",
      region: "Costa Adeje",
    });

    expect(search).toMatchObject({
      precision: "district",
      label: "Costa Adeje",
      query: "Costa Adeje, Tenerife, Spain",
    });
  });

  it("builds a Google Maps link from the street, not a conflicting postal code", () => {
    const url = googleMapsSearchUrl({
      address: "C. Venezuela, 18, 38660 Costa Adeje, Santa Cruz de Tenerife",
      city: "Costa Adeje",
      region: "Costa Adeje",
      postalCode: "38670",
      latitude: 28.08698,
      longitude: -16.7358,
    });

    expect(decodeURIComponent(url || "")).toBe(
      "https://www.google.com/maps/search/?api=1&query=Calle Venezuela, 18, 38660 Costa Adeje, Tenerife, Spain"
    );
    expect(url).not.toContain("38670");
    expect(url).not.toContain("Santa%20Cruz");
  });

  it("keeps the street's own town and drops a different stored town or postal code", () => {
    const callao = googleMapsSearchUrl({
      address: "C. el Callao, 8, 38678 Callao Salvaje, Santa Cruz de Tenerife, Spain",
      city: "38683 Acantilados de Los Gigantes",
      region: "Tenerife",
      postalCode: "38678",
    });
    expect(decodeURIComponent(callao || "")).toContain(
      "Calle el Callao, 8, 38678 Callao Salvaje"
    );
    expect(callao).not.toContain("Acantilados");

    const unit = googleMapsSearchUrl({
      address: "Street la Salvaje, 3-A, Puerto de Santiago",
      city: "Puerto de Santiago",
      region: "Tenerife",
      postalCode: "69108",
    });
    expect(decodeURIComponent(unit || "")).toContain(
      "Street la Salvaje, 3-A, Puerto de Santiago"
    );
    expect(unit).not.toContain("69108");
  });

  it("sends a town or district when there is no street", () => {
    expect(
      googleMapsSearchUrl({
        address: "-",
        city: "Los Gigantes",
        region: "Tenerife",
      })
    ).toBe(
      "https://www.google.com/maps/search/?api=1&query=Los%20Gigantes%2C%20Tenerife%2C%20Spain"
    );
    expect(
      googleMapsSearchUrl({
        address: "",
        city: "",
        region: "Costa Adeje",
      })
    ).toBe(
      "https://www.google.com/maps/search/?api=1&query=Costa%20Adeje%2C%20Tenerife%2C%20Spain"
    );
  });

  it("hides the Google Maps link when no street, town, or district is known", () => {
    expect(
      googleMapsSearchUrl({
        address: "-",
        city: "Tenerife",
        region: "Santa Cruz de Tenerife",
        latitude: 28.07,
        longitude: -16.73,
      })
    ).toBeNull();
    expect(
      googleMapsSearchUrl({
        address: "",
        city: "",
        region: "",
        latitude: 28.07,
        longitude: -16.73,
      })
    ).toBeNull();
  });

  it("hides the map when the only place is the whole island", () => {
    expect(
      propertyMapSearch({
        address: "-",
        city: "Tenerife",
        region: "Santa Cruz de Tenerife",
      })
    ).toBeNull();
  });
});
