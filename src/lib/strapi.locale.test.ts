import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  revalidateTag: vi.fn(),
  revalidatePath: vi.fn(),
}));

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify({ data }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("CMS data locale fetch", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("getCarById requests Strapi uk for URL locale ua", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/cars/car-ua-1?") && url.includes("locale=uk")) {
        return jsonResponse({
          documentId: "car-ua-1",
          title: "BMW",
          description: "Український опис авто",
          locale: "uk",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getCarById } = await import("@/features/cars/api");
    const car = await getCarById("car-ua-1", "ua");

    expect(car?.description).toBe("Український опис авто");
    expect(car?.locale).toBe("uk");
    expect(fetchMock.mock.calls.some(([u]) => String(u).includes("locale=uk"))).toBe(
      true
    );
    expect(
      fetchMock.mock.calls.some(([u]) => String(u).includes("locale=en"))
    ).toBe(false);
  });

  it("getCarById falls back to EN when uk localization is missing", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/cars/car-missing-uk?") && url.includes("locale=uk")) {
        return jsonResponse(null, 404);
      }
      if (url.includes("/cars/car-missing-uk?") && url.includes("locale=en")) {
        return jsonResponse({
          documentId: "car-missing-uk",
          title: "BMW EN",
          description: "English description",
          locale: "en",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getCarById } = await import("@/features/cars/api");
    const car = await getCarById("car-missing-uk", "ua");

    expect(car?.description).toBe("English description");
    expect(car?.title).toBe("BMW EN");
  });

  it("getCarById fills empty uk description from EN", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/cars/car-empty-desc?") && url.includes("locale=uk")) {
        return jsonResponse({
          documentId: "car-empty-desc",
          title: "BMW",
          description: "  ",
          locale: "uk",
        });
      }
      if (url.includes("/cars/car-empty-desc?") && url.includes("locale=en")) {
        return jsonResponse({
          documentId: "car-empty-desc",
          title: "BMW",
          description: "English fallback body",
          locale: "en",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getCarById } = await import("@/features/cars/api");
    const car = await getCarById("car-empty-desc", "ua");

    expect(car?.description).toBe("English fallback body");
    expect(car?.locale).toBe("uk");
  });

  it("getPropertyById falls back to EN when property has no uk locale", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (
        url.includes("/properties/prop-no-uk?") &&
        url.includes("locale=uk")
      ) {
        return jsonResponse(null, 404);
      }
      if (
        url.includes("/properties/prop-no-uk?") &&
        url.includes("locale=en")
      ) {
        return jsonResponse({
          documentId: "prop-no-uk",
          title: "Sunny Duplex",
          description: "English apartment description",
          locale: "en",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getPropertyById } = await import("@/features/apartments/api");
    const property = await getPropertyById("prop-no-uk", "ua");

    expect(property?.title).toBe("Sunny Duplex");
    expect(property?.description).toBe("English apartment description");
  });

  it("getTourById requests the requested locale for excursion content", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/excursions/tour-pl-1?") && url.includes("locale=pl")) {
        return jsonResponse({
          documentId: "tour-pl-1",
          name: "Wycieczka z delfinami",
          description: "Polski opis wycieczki",
          locale: "pl",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getTourById } = await import("@/features/tours/api");
    const tour = await getTourById("tour-pl-1", "pl");

    expect(tour.title).toBe("Wycieczka z delfinami");
    expect(tour.description).toBe("Polski opis wycieczki");
    expect(tour.descriptionNeedsTranslation).toBe(false);
    expect(fetchMock.mock.calls.some(([url]) => String(url).includes("locale=pl"))).toBe(
      true
    );
  });

  it("getTourById fills missing localized description from English", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/excursions/tour-empty-pl?") && url.includes("locale=pl")) {
        return jsonResponse({
          documentId: "tour-empty-pl",
          name: "Rejs z delfinami",
          description: " ",
          locale: "pl",
        });
      }
      if (url.includes("/excursions/tour-empty-pl?") && url.includes("locale=en")) {
        return jsonResponse({
          documentId: "tour-empty-pl",
          name: "Dolphin Watching Cruise",
          description: "Sail in search of whales and dolphins.",
          locale: "en",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getTourById } = await import("@/features/tours/api");
    const tour = await getTourById("tour-empty-pl", "pl");

    expect(tour.title).toBe("Rejs z delfinami");
    expect(tour.description).toBe("Sail in search of whales and dolphins.");
    expect(tour.descriptionNeedsTranslation).toBe(true);
  });

  it("marks an unchanged English CMS description for translation", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/excursions/tour-copy-pl?") && url.includes("locale=pl")) {
        return jsonResponse({
          documentId: "tour-copy-pl",
          name: "Rejs z delfinami",
          description: "Sail in search of whales and dolphins.",
          locale: "pl",
        });
      }
      if (url.includes("/excursions/tour-copy-pl?") && url.includes("locale=en")) {
        return jsonResponse({
          documentId: "tour-copy-pl",
          name: "Dolphin Watching Cruise",
          description: "Sail in search of whales and dolphins.",
          locale: "en",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getTourById } = await import("@/features/tours/api");
    const tour = await getTourById("tour-copy-pl", "pl");

    expect(tour.title).toBe("Rejs z delfinami");
    expect(tour.descriptionNeedsTranslation).toBe(true);
  });

  it("getAllProperties keeps EN catalog size when ru has only a stub", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/properties?") && url.includes("locale=en")) {
        return jsonResponse([
          {
            documentId: "a",
            title: "Apt A",
            description: "EN A",
            locale: "en",
          },
          {
            documentId: "b",
            title: "Apt B",
            description: "EN B",
            locale: "en",
          },
        ]);
      }
      if (url.includes("/properties?") && url.includes("locale=ru")) {
        return jsonResponse([
          {
            documentId: "a",
            title: "Квартира A",
            description: "RU A",
            locale: "ru",
          },
        ]);
      }
      return jsonResponse([]);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getAllProperties } = await import("@/features/apartments/api");
    const properties = await getAllProperties("ru");

    expect(properties).toHaveLength(2);
    expect(properties[0]).toMatchObject({
      documentId: "a",
      title: "Квартира A",
      description: "RU A",
    });
    expect(properties[1]).toMatchObject({
      documentId: "b",
      title: "Apt B",
      description: "EN B",
    });
  });

  it("getHomePageData overlays PL title from full catalog onto EN home preview", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/cars?")) return jsonResponse([]);
      if (url.includes("/blog-posts?")) return jsonResponse([]);
      if (url.includes("/transfers?")) return jsonResponse([]);
      if (
        url.includes("/properties?") &&
        url.includes("locale=en") &&
        url.includes("pageSize]=6")
      ) {
        return jsonResponse([
          {
            documentId: "feat",
            title: "Fantastic View Los Gigantes Apartment",
            description: "English preview",
            locale: "en",
            price: { amount: 70, currency: "EUR", period: "day" },
            location: { city: "Los Gigantes" },
          },
        ]);
      }
      if (
        url.includes("/properties?") &&
        url.includes("locale=pl") &&
        url.includes("pageSize]=6")
      ) {
        return jsonResponse([
          {
            documentId: "other",
            title: "Inny apartament",
            description: "PL other",
            locale: "pl",
          },
        ]);
      }
      if (url.includes("/properties?") && url.includes("locale=pl")) {
        return jsonResponse([
          {
            documentId: "other",
            title: "Inny apartament",
            description: "PL other",
            locale: "pl",
          },
          {
            documentId: "feat",
            title: "Apartament z widokiem Los Gigantes",
            description: "Polski opis",
            locale: "pl",
          },
        ]);
      }
      return jsonResponse([]);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getHomePageData } = await import("@/features/home/api");
    const data = await getHomePageData("pl");

    expect(data.properties[0].title).toBe(
      "Apartament z widokiem Los Gigantes"
    );
    expect(data.properties[0].description).toBe("Polski opis");
    expect(
      fetchMock.mock.calls.some(
        ([u]) =>
          String(u).includes("/properties?") &&
          String(u).includes("locale=pl") &&
          String(u).includes("pageSize]=1000")
      )
    ).toBe(true);
  });

  it("getAllProperties overlays PL copy onto the full EN catalog", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/properties?") && url.includes("locale=en")) {
        return jsonResponse([
          {
            documentId: "feat",
            title: "Fantastic View Los Gigantes Apartment",
            description: "English preview",
            locale: "en",
          },
          {
            documentId: "other",
            title: "Other EN",
            description: "EN other",
            locale: "en",
          },
        ]);
      }
      if (url.includes("/properties?") && url.includes("locale=pl")) {
        return jsonResponse([
          {
            documentId: "feat",
            title: "Apartament z widokiem Los Gigantes",
            description: "Polski opis",
            locale: "pl",
          },
        ]);
      }
      return jsonResponse([]);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getAllProperties } = await import("@/features/apartments/api");
    const properties = await getAllProperties("pl");

    expect(properties).toHaveLength(2);
    expect(properties[0]).toMatchObject({
      documentId: "feat",
      title: "Apartament z widokiem Los Gigantes",
      description: "Polski opis",
      locale: "pl",
    });
    expect(properties[1]).toMatchObject({
      documentId: "other",
      title: "Other EN",
    });
    expect(
      fetchMock.mock.calls.every(
        ([u]) =>
          !String(u).includes("/properties?") ||
          String(u).includes("pageSize]=1000")
      )
    ).toBe(true);
  });

  it("getAllProperties requests Strapi uk for URL locale ua", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/properties?") && url.includes("locale=en")) {
        return jsonResponse([
          {
            documentId: "a",
            title: "Apt A EN",
            description: "EN A",
            locale: "en",
          },
        ]);
      }
      if (url.includes("/properties?") && url.includes("locale=uk")) {
        return jsonResponse([
          {
            documentId: "a",
            title: "Квартира A",
            description: "UA A",
            locale: "uk",
          },
        ]);
      }
      return jsonResponse([]);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getAllProperties } = await import("@/features/apartments/api");
    const properties = await getAllProperties("ua");

    expect(properties[0].title).toBe("Квартира A");
    expect(
      fetchMock.mock.calls.some(([u]) => String(u).includes("locale=uk"))
    ).toBe(true);
    expect(
      fetchMock.mock.calls.some(
        ([u]) =>
          String(u).includes("/properties?") && String(u).includes("locale=ua")
      )
    ).toBe(false);
  });

  it("getTransferById requests Strapi uk for URL locale ua", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/transfers/sprinter-8?") && url.includes("locale=uk")) {
        return jsonResponse({
          documentId: "sprinter-8",
          title: "Mercedes Sprinter 8 місць",
          description: "Приватний трансфер з аеропорту",
          locale: "uk",
          seats: 8,
          price_south_airport: 50,
          price_north_airport: 100,
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getTransferById } = await import("@/features/transfers/api");
    const transfer = await getTransferById("sprinter-8", "ua");

    expect(transfer.title).toBe("Mercedes Sprinter 8 місць");
    expect(transfer.description).toBe("Приватний трансфер з аеропорту");
    expect(
      fetchMock.mock.calls.some(([u]) => String(u).includes("locale=uk"))
    ).toBe(true);
    expect(
      fetchMock.mock.calls.some(([u]) => String(u).includes("locale=ua"))
    ).toBe(false);
  });

  it("getTransferById falls back to EN when uk localization is missing", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (
        url.includes("/transfers/sprinter-8?") &&
        url.includes("locale=uk")
      ) {
        return jsonResponse(null, 404);
      }
      if (
        url.includes("/transfers/sprinter-8?") &&
        url.includes("locale=en")
      ) {
        return jsonResponse({
          documentId: "sprinter-8",
          title: "Mercedes Sprinter 8 seats airport transfer",
          description: "Private airport transfer in Tenerife",
          locale: "en",
        });
      }
      return jsonResponse(null, 404);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getTransferById } = await import("@/features/transfers/api");
    const transfer = await getTransferById("sprinter-8", "ua");

    expect(transfer.title).toBe(
      "Mercedes Sprinter 8 місць — трансфер з аеропорту"
    );
    expect(transfer.description).toMatch(/до 8 пасажирів/);
  });

  it("getHomePageData overlays PL transfer copy onto the EN catalog", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/cars?")) return jsonResponse([]);
      if (url.includes("/blog-posts?")) return jsonResponse([]);
      if (url.includes("/properties?")) return jsonResponse([]);
      if (url.includes("/transfers?") && url.includes("locale=en")) {
        return jsonResponse([
          {
            documentId: "sprinter-8",
            title: "Mercedes Sprinter 8 seats airport transfer",
            description: "Private airport transfer in Tenerife",
            locale: "en",
            seats: 8,
            price_south_airport: 50,
            price_north_airport: 100,
            currency: "EUR",
          },
          {
            documentId: "sprinter-13",
            title: "Mercedes Sprinter 13 seats airport transfer",
            description: "English 13-seat description",
            locale: "en",
            seats: 13,
            price_south_airport: 50,
            price_north_airport: 100,
            currency: "EUR",
          },
        ]);
      }
      if (url.includes("/transfers?") && url.includes("locale=pl")) {
        return jsonResponse([
          {
            documentId: "sprinter-8",
            title: "Mercedes Sprinter 8 miejsc",
            description: "Prywatny transfer z lotniska",
            locale: "pl",
            seats: 8,
            price_south_airport: 50,
            price_north_airport: 100,
            currency: "EUR",
          },
        ]);
      }
      return jsonResponse([]);
    });
    vi.stubGlobal("fetch", fetchMock);

    const { getHomePageData } = await import("@/features/home/api");
    const data = await getHomePageData("pl");

    expect(data.transfers).toHaveLength(2);
    expect(data.transfers[0]).toMatchObject({
      documentId: "sprinter-8",
      title: "Mercedes Sprinter 8 miejsc",
      description: "Prywatny transfer z lotniska",
    });
    expect(data.transfers[1]).toMatchObject({
      documentId: "sprinter-13",
      title: "Mercedes Sprinter 13 miejsc — transfer z lotniska",
    });
    expect(
      fetchMock.mock.calls.some(
        ([u]) =>
          String(u).includes("/transfers?") && String(u).includes("locale=pl")
      )
    ).toBe(true);
  });

  it("revalidateCmsCache busts localized apartment catalog paths", async () => {
    const { revalidateTag, revalidatePath } = await import("next/cache");
    vi.mocked(revalidateTag).mockClear();
    vi.mocked(revalidatePath).mockClear();

    const { revalidateCmsCache } = await import("./strapi");
    await revalidateCmsCache("apartments");

    expect(revalidateTag).toHaveBeenCalledWith("apartments");
    expect(revalidatePath).toHaveBeenCalledWith("/apartments", "page");
    expect(revalidatePath).toHaveBeenCalledWith("/pl/apartments", "page");
    expect(revalidatePath).toHaveBeenCalledWith("/ua/apartments", "page");
  });
});

