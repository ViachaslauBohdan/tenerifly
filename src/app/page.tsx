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
import {
  DEFAULT_OG_IMAGE,
  SEO_HOME,
  absoluteUrlForLocale,
  hreflangAlternates,
  ogLocale, brandedTitle } from "@/lib/seo";

// 7 days — keep in sync with CMS_PAGE_REVALIDATE in src/config/cmsCache.ts
export const revalidate = 604800;

// Генерация метаданных для главной страницы
export async function generateMetadata(): Promise<Metadata> {
  const seo = SEO_HOME.en;

  return {
    title: brandedTitle(seo.title),
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: absoluteUrlForLocale("en", ""),
      siteName: SITE_BRAND,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Tenerife - Canary Islands",
        },
      ],
      locale: ogLocale("en"),
      type: "website",
    },
    alternates: {
      canonical: absoluteUrlForLocale("en", ""),
      languages: hreflangAlternates(""),
    },
  };
}

export default async function RootPage() {
  // Получаем данные на сервере для SSG с трансформацией
  // По умолчанию английский, но LocalePageClient будет переключать языки динамически
  const homeData = await getHomePageData();
  // Hero background is the LCP element: start it early, only on the home page.
  preload(HOME_HERO_IMAGE, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: HOME_HERO_IMAGE_SRCSET,
    imageSizes: HOME_HERO_IMAGE_SIZES,
  });

  return (
    <Suspense fallback={<HomePageFallback />}>
      <LocalePageClient initialData={homeData} locale="en" />
    </Suspense>
  );
}
