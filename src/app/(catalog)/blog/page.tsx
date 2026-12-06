import { SITE_BRAND } from "@/lib/site";
import { getAllBlogs } from "@/features/blog/api";
import { Metadata } from "next";
import BlogPageClient from "@/features/blog/components/BlogPageClient";
import { assertBlogPublic } from "@/features/blog/lib/assertBlogPublic";
import {
  DEFAULT_OG_IMAGE,
  SEO_BLOG,
  absoluteUrlForLocale,
  hreflangAlternates,
  ogLocale, brandedTitle } from "@/lib/seo";

// 7 days — keep in sync with CMS_PAGE_REVALIDATE in src/config/cmsCache.ts
export const revalidate = 604800;

// Генерация метаданных для страницы
export async function generateMetadata(): Promise<Metadata> {
  assertBlogPublic();
  const seo = SEO_BLOG.en;

  return {
    title: brandedTitle(seo.title),
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: absoluteUrlForLocale("en", "/blog"),
      siteName: SITE_BRAND,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Tenerife Blog",
        },
      ],
      locale: ogLocale("en"),
      type: "website",
    },
    alternates: {
      canonical: absoluteUrlForLocale("en", "/blog"),
      languages: hreflangAlternates("/blog"),
    },
  };
}

export default async function BlogPage() {
  assertBlogPublic();
  // Получаем все данные блогов на сервере для SSG с кэшированием
  const blogs = await getAllBlogs();

  return <BlogPageClient initialBlogs={blogs} />;
}
