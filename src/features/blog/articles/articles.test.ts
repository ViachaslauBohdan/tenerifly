import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { GUIDE_SLUG, getArticle, listArticles } from "@/features/blog/articles/catalog";
import { articleWordCount } from "@/features/blog/articles/wordCount";
import { buildArticleMetadata, buildGuideIndexMetadata } from "@/features/blog/lib/articleMetadata";
import { hreflangAlternates } from "@/lib/seo";
import { LOCALES } from "@/lib/locale";

const INTERNAL = new Set([
  "/apartments",
  "/cars",
  "/tours",
  "/author-tours/tenerife-8-days",
  "/author-tours/seven-beaches",
]);

describe("best things to do in Tenerife", () => {
  const article = getArticle(GUIDE_SLUG);

  it("is registered once for every site locale", () => {
    expect(article).not.toBeNull();
    expect(listArticles()).toHaveLength(1);
    for (const locale of LOCALES) {
      expect(article?.copies[locale.code]).toBeTruthy();
    }
  });

  it("keeps fifteen places, three days and a full FAQ in every language", () => {
    for (const locale of LOCALES) {
      const copy = article!.copies[locale.code];
      expect(copy.places).toHaveLength(15);
      expect(copy.days).toHaveLength(3);
      expect(copy.faq.length).toBeGreaterThanOrEqual(6);
      expect(copy.metaTitle.trim().length).toBeGreaterThan(10);
      expect(copy.metaDescription.length).toBeGreaterThan(80);
      expect(copy.metaDescription.length).toBeLessThan(180);
      for (const image of article!.images) {
        expect(copy.imageText[image.id].alt.length).toBeGreaterThan(8);
        expect(copy.imageText[image.id].caption.length).toBeGreaterThan(8);
      }
    }
  });

  it("uses a distinct title and description per locale", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const locale of LOCALES) {
      const copy = article!.copies[locale.code];
      titles.add(copy.metaTitle);
      descriptions.add(copy.metaDescription);
    }
    expect(titles.size).toBe(LOCALES.length);
    expect(descriptions.size).toBe(LOCALES.length);
  });

  it("stays inside the editorial length band", () => {
    for (const locale of LOCALES) {
      const words = articleWordCount(article!.copies[locale.code]);
      expect(words, locale.code).toBeGreaterThanOrEqual(1400);
      expect(words, locale.code).toBeLessThanOrEqual(2100);
    }
  });

  it("points canonicals and hreflang at the same locale-prefixed path", () => {
    const path = `/blog/${GUIDE_SLUG}`;
    const languages = hreflangAlternates(path);
    expect(Object.keys(languages).sort()).toEqual(
      [
        ...LOCALES.map((locale) =>
          locale.code === "ua" ? "uk-UA" : locale.code
        ),
        "x-default",
      ].sort()
    );
    expect(languages["x-default"]).toBe(languages.en);
    for (const locale of LOCALES) {
      const metadata = buildArticleMetadata(locale.code, GUIDE_SLUG);
      const hreflang = locale.code === "ua" ? "uk-UA" : locale.code;
      const canonical = metadata.alternates?.canonical;
      expect(canonical).toBe(languages[hreflang]);
      expect(canonical).toContain(`/${locale.code}/blog/${GUIDE_SLUG}`);
      expect(metadata.alternates?.languages).toEqual(languages);
    }
    const index = buildGuideIndexMetadata("es");
    expect(index.alternates?.canonical).toContain("/es/blog");
    expect(String(index.alternates?.canonical)).not.toContain(GUIDE_SLUG);
  });

  it("only links to routes that already exist", () => {
    for (const locale of LOCALES) {
      const copy = article!.copies[locale.code];
      for (const link of [...copy.related, ...copy.ctaLinks]) {
        expect(INTERNAL.has(link.href), link.href).toBe(true);
      }
      for (const source of copy.sources) {
        expect(source.href.startsWith("https://")).toBe(true);
      }
    }
  });

  it("stores a local webp for every photograph", () => {
    for (const image of article!.images) {
      expect(image.src.endsWith(".webp")).toBe(true);
      expect(existsSync(path.join(process.cwd(), "public", image.src))).toBe(
        true
      );
      expect(image.license.length).toBeGreaterThan(2);
      expect(image.sourceUrl).toContain("commons.wikimedia.org");
    }
    expect(article!.images.length).toBeGreaterThanOrEqual(10);
  });
});
