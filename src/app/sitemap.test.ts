import { describe, expect, it, vi } from "vitest";

const getAllBlogIds = vi.fn(async () => {
  throw new Error("hidden blog catalog must not be loaded");
});

vi.mock("@/features/atlantico/lib/resolveTour", () => ({
  listAtlanticoTourCodes: async () => [],
}));

vi.mock("@/features/apartments/api", () => ({
  getAllPropertyIds: async () => [],
}));
vi.mock("@/features/cars/api", () => ({
  getAllCarIds: async () => [],
}));
vi.mock("@/features/tours/api", () => ({
  getAllTourIds: async () => [],
}));
vi.mock("@/features/blog/api", () => ({
  getAllBlogIds: () => getAllBlogIds(),
}));
vi.mock("@/features/transfers/api", () => ({
  getAllTransferIds: async () => [{ documentId: "van-1" }],
}));

import sitemap from "./sitemap";

describe("sitemap without blog", () => {
  it("lists the editorial blog and does not fetch the hidden CMS catalog", async () => {
    const urls = (await sitemap()).map((entry) => entry.url);

    expect(urls.some((url) => url.includes("/guides"))).toBe(false);
    expect(urls.some((url) => url.endsWith("/en/blog"))).toBe(true);
    expect(
      urls.some((url) =>
        url.endsWith("/en/blog/best-things-to-do-in-tenerife")
      )
    ).toBe(true);
    expect(
      urls.some((url) =>
        url.endsWith("/ua/blog/best-things-to-do-in-tenerife")
      )
    ).toBe(true);
    expect(urls.some((url) => url.includes("/transfers/van-1"))).toBe(true);
    expect(urls.some((url) => url.includes("/cookies"))).toBe(true);
    expect(getAllBlogIds).not.toHaveBeenCalled();
  });
});
