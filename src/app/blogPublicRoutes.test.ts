import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { generateStaticParams as generateLocaleBlogParams } from "./[locale]/blog/page";
import { generateStaticParams as generateLocaleBlogPostParams } from "./[locale]/blog/[id]/page";
import { generateStaticParams as generateEnBlogPostParams } from "./blog/[id]/page";
import { LOCALES } from "@/types/locale";
import { GUIDE_SLUG } from "@/content/articles/catalog";

const pageFiles = [
  "src/app/blog/page.tsx",
  "src/app/[locale]/blog/page.tsx",
  "src/app/blog/[id]/page.tsx",
  "src/app/[locale]/blog/[id]/page.tsx",
];

describe("blog routes", () => {
  it.each(pageFiles)("%s calls assertBlogPublic before rendering", (file) => {
    const source = readFileSync(path.join(process.cwd(), file), "utf8");
    expect(source).toContain("assertBlogPublic()");
  });

  it("prebuilds the editorial blog in every locale", () => {
    expect(generateLocaleBlogParams()).toEqual(
      LOCALES.map((locale) => ({ locale: locale.code }))
    );
  });

  it("prebuilds editorial posts and leaves the unprefixed CMS route empty", async () => {
    await expect(generateLocaleBlogPostParams()).resolves.toEqual(
      LOCALES.map((locale) => ({ locale: locale.code, id: GUIDE_SLUG }))
    );
    await expect(generateEnBlogPostParams()).resolves.toEqual([]);
  });
});
