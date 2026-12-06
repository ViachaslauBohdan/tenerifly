import { SITE_BRAND } from "@/lib/site";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllTourIds, getTourById } from "@/features/tours/api";
import { metaDescription, tourPageTitle } from "@/features/tours/lib/tourSeo";
import { tourFaq } from "@/features/atlantico/lib/tourInfo";
import TourDetailPageClient from "@/features/tours/components/TourDetailPageClient";
import { AtlanticoTourDetail } from "@/features/atlantico/components/AtlanticoTourDetail";
import {
  atlanticoTourSeo,
  listAtlanticoTourCodes,
  tryLoadAtlanticoTour,
} from "@/features/atlantico/lib/resolveTour";
import { LOCALES } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbListJsonLd,
  detailJsonLdGraph,
  faqPageJsonLd,
  productOfferJsonLd,
} from "@/lib/jsonLd";
import {
  absoluteUrlForLocale,
  hreflangAlternates,
  ogLocale,
} from "@/lib/seo";

export const revalidate = 1800;

export async function generateStaticParams() {
  try {
    const [strapiTours, atlanticoCodes] = await Promise.all([
      getAllTourIds().catch(() => []),
      listAtlanticoTourCodes(),
    ]);
    const locales = LOCALES.map((l) => l.code);
    const strapiParams = strapiTours.flatMap((tour: { documentId: string }) =>
      locales.map((locale) => ({
        locale,
        id: tour.documentId,
      }))
    );
    const atlanticoParams = atlanticoCodes.flatMap((id) =>
      locales.map((locale) => ({ locale, id }))
    );
    return [...atlanticoParams, ...strapiParams];
  } catch (error) {
    console.error("Error generating static params for tours:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>;
}): Promise<Metadata> {
  try {
    const { locale, id } = await params;
    const atlantico = await tryLoadAtlanticoTour(id, locale);
    if (atlantico) {
      const seo = atlanticoTourSeo(atlantico.tour);
      return {
        title: tourPageTitle(seo.title, locale),
        description: metaDescription(seo.description),
        openGraph: {
          title: seo.title,
          description: metaDescription(seo.description),
          url: absoluteUrlForLocale(locale, `/tours/${id}`),
          siteName: SITE_BRAND,
          images: [
            { url: seo.imageUrl, width: 1200, height: 630, alt: seo.title },
          ],
          locale: ogLocale(locale),
          type: "website",
        },
        alternates: {
          canonical: absoluteUrlForLocale(locale, `/tours/${id}`),
          languages: hreflangAlternates(`/tours/${id}`),
        },
      };
    }

    const tour = await getTourById(id, locale);

    if (!tour) {
      return {
        title: "Tour Not Found",
        description: "The requested tour could not be found.",
      };
    }

    const title = tour.name || tour.title || "Tour";
    const description = metaDescription(
      tour.description || "Amazing tour in Tenerife"
    );
    const imageUrl = tour.images?.[0]?.url
      ? tour.images[0].url.startsWith("http")
        ? tour.images[0].url
        : `${process.env.NEXT_PUBLIC_STRAPI_API_URL}${tour.images[0].url}`
      : "https://res.cloudinary.com/dlnvckilf/image/upload/v1745023888/532825115_v6u0nl.jpg";

    return {
      title: tourPageTitle(title, locale),
      description: description,
      keywords: [
        "Tenerife tours",
        "Tenerife activities",
        "Tenerife travel",
        String(tour.category ?? "tour"),
        "Tenerife",
      ],
      openGraph: {
        title: title,
        description: description,
        url: absoluteUrlForLocale(locale, `/tours/${id}`),
        siteName: SITE_BRAND,
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
        locale: ogLocale(locale),
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
        images: [imageUrl],
      },
      alternates: {
        canonical: absoluteUrlForLocale(locale, `/tours/${id}`),
        languages: hreflangAlternates(`/tours/${id}`),
      },
    };
  } catch (error) {
    console.error("Error generating metadata for tour:", error);
    return {
      title: "Tour",
      description: "Amazing tour in Tenerife",
    };
  }
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>;
}) {
  try {
    const { id, locale } = await params;
    const atlantico = await tryLoadAtlanticoTour(id, locale);
    if (atlantico) {
      const seo = atlanticoTourSeo(atlantico.tour);
      const pageUrl = absoluteUrlForLocale(locale, `/tours/${id}`);
      const faq = tourFaq(atlantico.tour, atlantico.events, locale);
      const structuredData = detailJsonLdGraph([
        breadcrumbListJsonLd(locale, [
          { kind: "home" },
          { kind: "tours" },
          { kind: "named", name: seo.title, path: `/tours/${id}` },
        ]),
        productOfferJsonLd({
          url: pageUrl,
          name: seo.title,
          description: seo.description,
          image: seo.imageUrl,
          price: seo.price,
          priceCurrency: "EUR",
        }),
        ...(faq.length ? [faqPageJsonLd(pageUrl, faq)] : []),
      ]);
      return (
        <>
          <JsonLd data={structuredData} />
          <AtlanticoTourDetail
            tour={atlantico.tour}
            events={atlantico.events}
          />
        </>
      );
    }

    const tour = await getTourById(id, locale);

    if (!tour) {
      notFound();
    }

    const title = tour.name || tour.title || "Tour";
    const imageUrl = tour.images?.[0]?.url
      ? tour.images[0].url.startsWith("http")
        ? tour.images[0].url
        : `${process.env.NEXT_PUBLIC_STRAPI_API_URL}${tour.images[0].url}`
      : "https://res.cloudinary.com/dlnvckilf/image/upload/v1745023888/532825115_v6u0nl.jpg";
    const pageUrl = absoluteUrlForLocale(locale, `/tours/${id}`);
    const structuredData = detailJsonLdGraph([
      breadcrumbListJsonLd(locale, [
        { kind: "home" },
        { kind: "tours" },
        { kind: "named", name: title, path: `/tours/${id}` },
      ]),
      productOfferJsonLd({
        url: pageUrl,
        name: title,
        description: String(tour.description || ""),
        image: imageUrl,
        price: tour.price?.amount,
        priceCurrency: tour.price?.currency,
      }),
    ]);

    return (
      <>
        <JsonLd data={structuredData} />
        <TourDetailPageClient tour={tour} />
      </>
    );
  } catch (error) {
    console.error("Error loading tour:", error);
    notFound();
  }
}
