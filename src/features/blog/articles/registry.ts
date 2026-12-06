import { articleImage } from "@/features/blog/articles/images";
import type { ArticleCopy, ArticleDefinition } from "@/features/blog/types";
import { articleWordCount, readingMinutes } from "@/features/blog/articles/wordCount";
import type { Locale } from "@/types/locale";
import { LOCALES } from "@/lib/locale";

const articles = new Map<string, ArticleDefinition>();

export function registerArticle(article: ArticleDefinition): void {
  articles.set(article.slug, article);
}

export function listArticles(): ArticleDefinition[] {
  return [...articles.values()];
}

export function listArticleSlugs(): string[] {
  return listArticles().map((article) => article.slug);
}

export function getArticle(slug: string): ArticleDefinition | null {
  return articles.get(slug) ?? null;
}

export function getArticleCopy(
  slug: string,
  locale: Locale
): { article: ArticleDefinition; copy: ArticleCopy } | null {
  const article = getArticle(slug);
  if (!article) return null;
  const copy = article.copies[locale];
  if (!copy) return null;
  return { article, copy };
}

export function isSiteLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale.code === value);
}

export function articleReadingMinutes(copy: ArticleCopy): number {
  return readingMinutes(articleWordCount(copy));
}

export function heroImage(article: ArticleDefinition) {
  return articleImage(article.hero);
}

export function articleSchemaLanguage(locale: Locale): string {
  if (locale === "ua") return "uk";
  return locale;
}
