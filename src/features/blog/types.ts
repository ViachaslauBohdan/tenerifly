import type blogTranslations from "@/i18n/blog.json";
import type { Locale } from "@/types/locale";

export type ArticleImageId =
  | "teide"
  | "anaga"
  | "masca"
  | "whales"
  | "gigantes"
  | "laguna"
  | "garachico"
  | "teresitas"
  | "siam"
  | "medano"
  | "loro"
  | "puerto";

export type ArticleImage = {
  id: ArticleImageId;
  src: string;
  width: number;
  height: number;
  /** wide = landscape hero/section; tall = portrait crop in the column. */
  frame: "wide" | "tall";
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type ArticleLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type ArticlePlace = {
  id: string;
  title: string;
  image?: ArticleImageId;
  paragraphs: string[];
  time: string;
  suits: string;
  practical: string;
};

export type ArticleCopy = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  title: string;
  standfirst: string;
  excerpt: string;
  publishedPrefix: string;
  readingSuffix: string;
  tocTitle: string;
  guidesLabel: string;
  homeLabel: string;
  placesHeading: string;
  placesIntro: string;
  timeLabel: string;
  suitsLabel: string;
  practicalLabel: string;
  places: ArticlePlace[];
  itineraryHeading: string;
  itineraryIntro: string;
  days: { id: string; title: string; paragraphs: string[] }[];
  adviceHeading: string;
  advice: { title: string; paragraphs: string[] }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  relatedHeading: string;
  relatedIntro: string;
  related: ArticleLink[];
  ctaTitle: string;
  ctaBody: string;
  ctaLinks: ArticleLink[];
  sourcesHeading: string;
  sourcesNote: string;
  sources: ArticleLink[];
  creditsHeading: string;
  photoCredit: string;
  imageText: Record<ArticleImageId, { alt: string; caption: string }>;
  indexKicker: string;
};

export type ArticleDefinition = {
  slug: string;
  publishedAt: string;
  hero: ArticleImageId;
  images: ArticleImage[];
  copies: Record<Locale, ArticleCopy>;
};

export interface BlogPost {
  id: number;
  documentId: string;
  title: string;
  description: string;
  content: string;
  author: string;
  featured: boolean;
  reading_time: number;
  category_name: string | null;
  tags: string | null;
  publishedAt: string;
  images?: Array<{ url: string }>;
  featured_image?: {
    url: string;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  } | null;
  localizations: Array<{
    id: number;
    locale: string;
    title: string;
    description: string;
  }>;
}

export interface BlogPostSummary {
  id: number;
  title: string;
  description: string;
  content: string;
  author: string;
  featured_image?: {
    url: string;
    alternativeText?: string;
  };
  documentId?: string;
  publishedAt: string;
  reading_time?: number;
  category?: string;
  slug?: string;
}

export type GuideIndexItem = {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  readingSuffix: string;
  image: string;
  imageAlt: string;
  href: string;
};

/** Blog list page copy for one locale. */
export type BlogPageCopy = (typeof blogTranslations)["en"];
