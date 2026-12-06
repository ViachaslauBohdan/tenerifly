import { notFound } from "next/navigation";
import { EditorialArticle } from "@/features/blog/components/EditorialArticle";
import { GuideIndex } from "@/features/blog/components/GuideIndex";
import { CatalogDetailShell } from "@/components/CatalogDetailShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleReadingMinutes, articleSchemaLanguage, getArticleCopy, listArticles } from "@/features/blog/articles/catalog";
import { articleJsonLd, breadcrumbListJsonLd, detailJsonLdGraph, faqPageJsonLd } from "@/lib/jsonLd";
import { absoluteUrlForLocale } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import type { Locale } from "@/types/locale";
import { articlePath, GUIDE_INDEX_SEO, publishedLabel } from "@/features/blog/lib/articleMetadata";

export function GuideArticlePage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const found = getArticleCopy(slug, locale);
  if (!found) notFound();
  const { article, copy } = found;
  const path = articlePath(slug);
  const pageUrl = absoluteUrlForLocale(locale, path);
  const hero = article.images.find((image) => image.id === article.hero);
  const minutes = articleReadingMinutes(copy);
  const structuredData = detailJsonLdGraph([
    breadcrumbListJsonLd(locale, [
      { kind: "home" },
      { kind: "named", name: copy.guidesLabel, path: "/blog" },
      { kind: "named", name: copy.title, path },
    ]),
    articleJsonLd({
      url: pageUrl,
      headline: copy.title,
      description: copy.metaDescription,
      image: hero ? `${SITE_URL}${hero.src}` : "",
      datePublished: article.publishedAt,
      inLanguage: articleSchemaLanguage(locale),
    }),
    faqPageJsonLd(pageUrl, copy.faq),
  ]);

  return (
    <>
      <JsonLd data={structuredData} />
      <CatalogDetailShell width="full">
        <EditorialArticle
          locale={locale}
          article={article}
          copy={copy}
          readingMinutes={minutes}
          publishedLabel={publishedLabel(locale, article.publishedAt, copy.publishedPrefix)}
        />
      </CatalogDetailShell>
    </>
  );
}

export function GuideIndexPage({ locale }: { locale: Locale }) {
  const items = listArticles().map((article) => {
    const copy = article.copies[locale];
    const hero = article.images.find((image) => image.id === article.hero);
    return {
      slug: article.slug,
      title: copy.title,
      excerpt: copy.excerpt,
      minutes: articleReadingMinutes(copy),
      readingSuffix: copy.readingSuffix,
      image: hero?.src ?? "",
      imageAlt: copy.imageText[article.hero].alt,
      href: `/${locale}${articlePath(article.slug)}`,
    };
  });
  const labels = listArticles()[0]?.copies[locale];
  return (
    <CatalogDetailShell>
      <GuideIndex
        locale={locale}
        heading={GUIDE_INDEX_SEO[locale].title}
        intro={GUIDE_INDEX_SEO[locale].description}
        homeLabel={labels?.homeLabel ?? "Home"}
        guidesLabel={labels?.guidesLabel ?? "Guides"}
        items={items}
      />
    </CatalogDetailShell>
  );
}
