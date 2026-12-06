import { describe, expect, it } from "vitest";
import { metaDescription, tourPageTitle } from "./tourSeo";

describe("tourPageTitle", () => {
  it("adds a localized excursion suffix", () => {
    expect(tourPageTitle("Siam Park", "en")).toBe("Siam Park — Tenerife excursion");
    expect(tourPageTitle("Siam Park", "ru")).toBe("Siam Park — экскурсия на Тенерифе");
  });

  it("does not repeat Tenerife when the name already has it", () => {
    expect(tourPageTitle("Tenerife whale watching", "en")).toBe("Tenerife whale watching");
    expect(tourPageTitle("Тур по Тенерифе", "ru")).toBe("Тур по Тенерифе");
  });

  it("falls back to English for unknown locales", () => {
    expect(tourPageTitle("Teide", "xx")).toBe("Teide — Tenerife excursion");
  });
});

describe("metaDescription", () => {
  it("keeps short text and collapses whitespace", () => {
    expect(metaDescription("  A   short\n text ")).toBe("A short text");
  });

  it("clips long text at a word boundary with an ellipsis", () => {
    const long = "word ".repeat(60);
    const result = metaDescription(long);
    expect(result.length).toBeLessThanOrEqual(155);
    expect(result.endsWith("word…")).toBe(true);
  });
});
