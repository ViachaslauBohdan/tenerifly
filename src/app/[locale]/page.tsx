import { SITE_BRAND } from "@/lib/site";
import { getHomePageData } from "@/features/home/api";
import { Metadata } from "next";
import { Suspense } from "react";
import { preload } from "react-dom";
import {
  HOME_HERO_IMAGE,
  HOME_HERO_IMAGE_SIZES,
  HOME_HERO_IMAGE_SRCSET,
} from "@/features/home/lib/heroImage";
import { HomePageFallback } from "@/features/home/components/HomePageFallback";
import { LocalePageClient } from "@/features/home/components/LocalePageClient";
import { LOCALES } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import {
  DEFAULT_OG_IMAGE,
  SEO_HOME,
  absoluteUrlForLocale,
  hreflangAlternates,
  ogLocale, brandedTitle } from "@/lib/seo";

// 7 days — keep in sync with CMS_PAGE_REVALIDATE in src/config/cmsCache.ts
export const revalidate = 604800;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({
    locale: locale.code,
  }));
}

// Генерация метаданных для главной страницы
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const localeCode = LOCALES.some((l) => l.code === locale)
    ? (locale as Locale)
    : LOCALES[0].code;
  const seo = SEO_HOME[localeCode];

  return {
    title: brandedTitle(seo.title),
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: absoluteUrlForLocale(localeCode, ""),
      siteName: SITE_BRAND,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Tenerife - Canary Islands",
        },
      ],
      locale: ogLocale(localeCode),
      type: "website",
    },
    alternates: {
      canonical: absoluteUrlForLocale(localeCode, ""),
      languages: hreflangAlternates(""),
    },
  };
}

export default async function LocaleRootPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const localeCode = LOCALES.some((l) => l.code === locale)
    ? (locale as Locale)
    : LOCALES[0].code;
  // Получаем данные на сервере для SSG с трансформацией
  const homeData = await getHomePageData(localeCode);
  // Hero background is the LCP element: start it early, only on the home page.
  preload(HOME_HERO_IMAGE, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: HOME_HERO_IMAGE_SRCSET,
    imageSizes: HOME_HERO_IMAGE_SIZES,
  });

  return (
    <Suspense fallback={<HomePageFallback />}>
      <LocalePageClient initialData={homeData} locale={localeCode} />
    </Suspense>
  );
}
