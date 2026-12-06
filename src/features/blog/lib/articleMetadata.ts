import { type Locale } from "@/types/locale";
import { listArticles, getArticleCopy, listArticleSlugs, isSiteLocale } from "@/features/blog/articles/catalog";
import { type Metadata } from "next";
import { SITE_BRAND, SITE_URL } from "@/lib/site";
import { absoluteUrlForLocale, hreflangAlternates, ogLocale, openGraphAlternateLocales } from "@/lib/seo";
import { LOCALES } from "@/lib/locale";
import { notFound } from "next/navigation";

export function articlePath(slug: string): string {
  return `/blog/${slug}`;
}

export function guideIndexCopy(locale: Locale) {
  const article = listArticles()[0];
  const copy = article?.copies[locale];
  return {
    title: copy?.guidesLabel ?? "Guides",
    description: copy?.excerpt ?? "",
    kicker: copy?.indexKicker ?? "",
  };
}

export function buildGuideIndexMetadata(locale: Locale): Metadata {
  const seo = GUIDE_INDEX_SEO[locale];
  const path = "/blog";
  return {
    title: { absolute: `${seo.title} | ${SITE_BRAND}` },
    description: seo.description,
    alternates: {
      canonical: absoluteUrlForLocale(locale, path),
      languages: hreflangAlternates(path),
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: absoluteUrlForLocale(locale, path),
      siteName: SITE_BRAND,
      locale: ogLocale(locale),
      alternateLocale: openGraphAlternateLocales(locale),
      type: "website",
    },
  };
}

export function buildArticleMetadata(locale: Locale, slug: string): Metadata {
  const found = getArticleCopy(slug, locale);
  if (!found) return {};
  const { article, copy } = found;
  const path = articlePath(slug);
  const canonical = absoluteUrlForLocale(locale, path);
  const hero = article.images.find((image) => image.id === article.hero);
  const imageUrl = hero ? `${SITE_URL}${hero.src}` : undefined;
  return {
    title: { absolute: `${copy.metaTitle} | ${SITE_BRAND}` },
    description: copy.metaDescription,
    keywords: copy.keywords,
    alternates: {
      canonical,
      languages: hreflangAlternates(path),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonical,
      siteName: SITE_BRAND,
      locale: ogLocale(locale),
      alternateLocale: openGraphAlternateLocales(locale),
      type: "article",
      publishedTime: article.publishedAt,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: hero?.width,
              height: hero?.height,
              alt: copy.imageText[article.hero].alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export const GUIDE_INDEX_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Tenerife travel blog",
    description:
      "Practical Tenerife guides: what to do, how long it takes, and which bookings are worth making before you fly.",
  },
  es: {
    title: "Blog de viajes de Tenerife",
    description:
      "Guías prácticas de Tenerife: qué hacer, cuánto tiempo reservar y qué conviene confirmar antes del viaje.",
  },
  de: {
    title: "Teneriffa-Blog",
    description:
      "Praktische Teneriffa-Guides: was sich lohnt, wie lange es dauert und was man vor der Reise festlegen sollte.",
  },
  fr: {
    title: "Blog de voyage à Tenerife",
    description:
      "Guides pratiques de Tenerife : que faire, combien de temps prévoir et ce qu’il faut réserver avant de partir.",
  },
  pl: {
    title: "Blog o Teneryfie",
    description:
      "Praktyczne przewodniki po Teneryfie: co robić, ile czasu zostawić i co warto ustalić przed wylotem.",
  },
  ru: {
    title: "Блог о Тенерифе",
    description:
      "Практические гиды по Тенерифе: чем заняться, сколько времени заложить и что стоит забронировать заранее.",
  },
  ua: {
    title: "Блог про Тенерифе",
    description:
      "Практичні гіди Тенерифе: що робити, скільки часу закласти і що варто забронювати заздалегідь.",
  },
};

export function publishedLabel(locale: Locale, isoDate: string, prefix: string): string {
  const intlLocale = locale === "ua" ? "uk" : locale;
  const formatted = new Intl.DateTimeFormat(intlLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
  return `${prefix} ${formatted}`;
}

export function staticGuideParams(): { locale: Locale; slug: string }[] {
  return LOCALES.flatMap((locale) =>
    listArticleSlugs().map((slug) => ({ locale: locale.code, slug }))
  );
}

export function assertLocale(value: string): Locale {
  if (!isSiteLocale(value)) notFound();
  return value;
}

export function localeHref(locale: Locale, path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}
