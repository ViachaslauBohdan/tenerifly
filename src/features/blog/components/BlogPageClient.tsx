"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/hooks/useTranslation";
import { pickLocaleBundle } from "@/lib/locale";
import translations from "@/i18n/blog.json";
import type { BlogPostSummary } from "@/features/blog/types";
import type { Locale } from "@/types/locale";
import { getCategoryText, formatDate, getImageUrl } from "@/features/blog/lib/blogListLabels";
import { BlogLanguageSwitcher } from "./BlogLanguageSwitcher";

interface BlogPageClientProps {
  initialBlogs?: BlogPostSummary[];
}

export default function BlogPageClient({ initialBlogs }: BlogPageClientProps) {
  const { locale, switchLocale, createLocaleLink } = useTranslation();
  const [language, setLanguage] = useState<Locale>(locale);
  const [blogPosts, setBlogPosts] = useState<BlogPostSummary[]>(initialBlogs || []);
  const [loading, setLoading] = useState(!initialBlogs);
  const [error, setError] = useState<string | null>(null);

  const t = pickLocaleBundle(translations, language);

  // Синхронизируем язык с URL
  useEffect(() => {
    setLanguage(locale);
  }, [locale]);

  // Загрузка блогов только если нет initialBlogs
  useEffect(() => {
    if (initialBlogs) {
      setBlogPosts(initialBlogs);
      setLoading(false);
      return;
    }

    const fetchBlogs = async () => {
      setLoading(true);
      setError(null);

      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_STRAPI_API_URL ||
          "https://tenerifly-strapi-production.up.railway.app";
        const response = await fetch(
          `${apiUrl}/api/blog-posts?populate=*&locale=${language}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.data) {
          setBlogPosts(data.data);
        } else {
          setBlogPosts([]);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setError(
          error instanceof Error ? error.message : "Unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [language, initialBlogs]);





  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h1 className="text-xl font-semibold text-gray-900">{t.loading}</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {t.errorLoading}
          </h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {t.tryAgain}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header with Language Switcher */}
        <div className="flex justify-between items-center mb-6">
          <Link
            href={createLocaleLink("/")}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            {t.backToHome}
          </Link>

          <BlogLanguageSwitcher
            language={language}
            selectLanguageLabel={t.selectLanguage}
            onSelectLocale={switchLocale}
          />
        </div>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t.blog.title}
          </h1>
          <p className="text-xl text-gray-600">{t.blog.subtitle}</p>
        </div>

        {/* Blog Posts Grid */}
        {blogPosts.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              {t.noBlogPosts}
            </h2>
            <p className="text-gray-600">{t.noBlogPostsDescription}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {/* Blog Post Image */}
                {post.featured_image && (
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={getImageUrl(post.featured_image.url)}
                      alt={post.featured_image.alternativeText || post.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Blog Post Content */}
                <div className="p-6">
                  {/* Category */}
                  {post.category && (
                    <div className="mb-3">
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {getCategoryText(post.category, t)}
                      </span>
                    </div>
                  )}

                  {/* Title */}
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.description}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-4">
                      <span>{post.author}</span>
                      {post.reading_time && (
                        <span>
                          {post.reading_time} {t.minRead}
                        </span>
                      )}
                    </div>
                    <span>{formatDate(post.publishedAt, language)}</span>
                  </div>

                  {/* Read More Button */}
                  <Link
                    href={createLocaleLink(`/blog/${post.documentId}`)}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    {t.readMore}
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
