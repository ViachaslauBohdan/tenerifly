import { SITE_BRAND } from "@/lib/site";
import { getAllBlogs } from "@/features/blog/api";
import { Metadata } from "next";
import BlogPageClient from "@/features/blog/components/BlogPageClient";
import { LOCALES } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import { assertBlogPublic } from "@/features/blog/lib/assertBlogPublic";
import { BLOG_ENABLED } from "@/lib/siteFeatures";
import { GuideIndexPage } from "@/features/blog/components/ArticlePages";
import { assertLocale, buildGuideIndexMetadata } from "@/features/blog/lib/articleMetadata";
import {
  DEFAULT_OG_IMAGE,
  SEO_BLOG,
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

// Генерация метаданных для страницы
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!BLOG_ENABLED && LOCALES.some((item) => item.code === locale)) {
    return buildGuideIndexMetadata(locale);
  }
  assertBlogPublic();
  const seo = SEO_BLOG[locale];

  return {
    title: brandedTitle(seo.title),
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: absoluteUrlForLocale(locale, "/blog"),
      siteName: SITE_BRAND,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Tenerife Blog",
        },
      ],
      locale: ogLocale(locale),
      type: "website",
    },
    alternates: {
      canonical: absoluteUrlForLocale(locale, "/blog"),
      languages: hreflangAlternates("/blog"),
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!BLOG_ENABLED) {
    return <GuideIndexPage locale={assertLocale(locale)} />;
  }
  assertBlogPublic();
  // Получаем все данные блогов на сервере для SSG с кэшированием
  const blogs = await getAllBlogs();

  return <BlogPageClient initialBlogs={blogs} />;
}
