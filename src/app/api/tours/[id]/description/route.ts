import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";
import { getTourById } from "@/services/ssgDataService";
import { translateText } from "../../../../../../scripts/lib/cmsTranslate.mjs";

export const dynamic = "force-dynamic";

const supportedLocales = new Set(["ru", "uk", "pl", "de", "es", "fr"]);

const getCachedTranslation = unstable_cache(
  (text: string, locale: string) =>
    translateText(text, locale, "en", { delayMs: 0 }),
  ["excursion-description-translation-v1"],
  { revalidate: 60 * 60 * 24 * 30 }
);

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const requestedLocale = new URL(request.url).searchParams.get("locale") || "";
  const locale = requestedLocale === "ua" ? "uk" : requestedLocale;

  if (!id || !supportedLocales.has(locale)) {
    return NextResponse.json({ error: "Unsupported locale or tour" }, { status: 400 });
  }

  try {
    const tour = await getTourById(id, locale);
    if (!tour.descriptionNeedsTranslation || !tour.description.trim()) {
      return NextResponse.json({
        description: tour.description,
        translated: false,
      });
    }

    const description = await getCachedTranslation(tour.description, locale);
    return NextResponse.json({ description, translated: true });
  } catch {
    const tour = await getTourById(id, "en").catch(() => null);
    return NextResponse.json({
      description: tour?.description || "",
      translated: false,
    });
  }
}