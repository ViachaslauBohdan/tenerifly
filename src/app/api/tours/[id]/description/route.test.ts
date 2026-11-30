import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  unstable_cache: (callback: (...args: unknown[]) => unknown) => callback,
}));
vi.mock("@/services/ssgDataService", () => ({
  getTourById: vi.fn(),
}));
vi.mock("../../../../../../scripts/lib/cmsTranslate.mjs", () => ({
  translateText: vi.fn(),
}));

import { getTourById } from "@/services/ssgDataService";
import { translateText } from "../../../../../../scripts/lib/cmsTranslate.mjs";
import { GET } from "./route";

describe("GET /api/tours/[id]/description", () => {
  beforeEach(() => {
    vi.mocked(getTourById).mockReset();
    vi.mocked(translateText).mockReset();
  });

  it("translates the English fallback when a CMS locale is missing", async () => {
    vi.mocked(getTourById).mockResolvedValue({
      description: "English excursion description",
      descriptionNeedsTranslation: true,
    } as never);
    vi.mocked(translateText).mockResolvedValue("Polski opis wycieczki");

    const response = await GET(
      new Request("http://localhost/api/tours/tour-1/description?locale=pl"),
      { params: Promise.resolve({ id: "tour-1" }) }
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      description: "Polski opis wycieczki",
      translated: true,
    });
    expect(translateText).toHaveBeenCalledWith(
      "English excursion description",
      "pl",
      "en",
      { delayMs: 0 }
    );
  });

  it("does not translate an existing localized description", async () => {
    vi.mocked(getTourById).mockResolvedValue({
      description: "Opis redakcyjny",
      descriptionNeedsTranslation: false,
    } as never);

    const response = await GET(
      new Request("http://localhost/api/tours/tour-1/description?locale=pl"),
      { params: Promise.resolve({ id: "tour-1" }) }
    );

    expect(await response.json()).toEqual({
      description: "Opis redakcyjny",
      translated: false,
    });
    expect(translateText).not.toHaveBeenCalled();
  });
});