import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { generateStaticParams as generateLocaleBlogParams } from "./[locale]/(catalog)/blog/page";
import { generateStaticParams as generateLocaleBlogPostParams } from "./[locale]/(catalog)/blog/[id]/page";
import { generateStaticParams as generateEnBlogPostParams } from "./(catalog)/blog/[id]/page";
import { LOCALES } from "@/lib/locale";
import { GUIDE_SLUG } from "@/features/blog/articles/catalog";

const pageFiles = [
  "src/app/(catalog)/blog/page.tsx",
  "src/app/[locale]/(catalog)/blog/page.tsx",
  "src/app/(catalog)/blog/[id]/page.tsx",
  "src/app/[locale]/(catalog)/blog/[id]/page.tsx",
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
