import type {Metadata, Viewport} from "next";
import {Suspense} from "react";
import {headers} from "next/headers";
import {Inter} from "next/font/google";
import "../styles/globals.css";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import {ColorSchemeScript} from "@mantine/core";
import {MantineProvider} from "@/components/providers/MantineProvider";

import {OtpuskBodyClassGuard} from "@/features/world-tours/components/OtpuskBodyClassGuard";
import {
    DeferredReferral,
    DeferredWhatsApp,
} from "@/components/DeferredLayoutWidgets";
import {UtmPersistence} from "@/components/UtmPersistence";
import {CookieConsentBanner} from "@/features/cookie-consent/components/CookieConsentBanner";
import {GoogleAdsTag} from "@/features/cookie-consent/components/GoogleAdsTag";
import {OTPUSK_BODY_CLASS_GUARD_INLINE} from "@/features/world-tours/lib/otpuskBodyClassGuard";
import {
    DEFAULT_OG_IMAGE,
    SEO_HOME,
    absoluteUrlForLocale,
    hreflangAlternates,
    openGraphAlternateLocales,
    organizationAndWebsiteJsonLd,
    ogLocale,
} from "@/lib/seo";
import { SITE_BRAND, SITE_URL } from "@/lib/site";
import { localeContentKey } from "@/lib/locale";
// Self-hosted by next/font: no render-blocking request to fonts.googleapis.com.
const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin", "latin-ext", "cyrillic"],
    display: "swap",
    preload: false,
});

// 7 days — keep in sync with CMS_PAGE_REVALIDATE in src/config/cmsCache.ts
export const revalidate = 604800;

export async function generateMetadata(): Promise<Metadata> {
    const seo = SEO_HOME.en;
    return {
        title: {
            default:
                `${SITE_BRAND} — Tenerife holidays: apartments, car hire & tours (Canary Islands)`,
            template: `%s | ${SITE_BRAND}`,
        },
        description: seo.description,
        keywords: seo.keywords,
        authors: [{name: `${SITE_BRAND}`}],
        creator: `${SITE_BRAND}`,
        publisher: `${SITE_BRAND}`,
        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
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
                    alt: seo.title,
                },
            ],
            locale: ogLocale("en"),
            alternateLocale: openGraphAlternateLocales("en"),
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: seo.title,
            description: seo.description,
            images: [DEFAULT_OG_IMAGE],
        },
        metadataBase: new URL(SITE_URL),
        alternates: {
            canonical: absoluteUrlForLocale("en", ""),
            languages: hreflangAlternates(""),
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
    };
}

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
};

export default async function RootLayout({
                                             children,
                                         }: Readonly<{
    children: React.ReactNode;
}>) {
    const headersList = await headers();
    // URL segment `ua` → BCP 47 `uk` (Ukrainian).
    const htmlLang = localeContentKey(headersList.get("x-locale") ?? "en");

    return (
        <html
            lang={htmlLang}
            className={inter.variable}
            suppressHydrationWarning
        >
        <head>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(organizationAndWebsiteJsonLd()),
                }}
            />
            <ColorSchemeScript defaultColorScheme="light"/>
            <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous"/>
        </head>
        <body suppressHydrationWarning>
        <script
            dangerouslySetInnerHTML={{__html: OTPUSK_BODY_CLASS_GUARD_INLINE}}
        />
        <OtpuskBodyClassGuard/>
        <MantineProvider>
            <DeferredReferral/>
            <Suspense fallback={null}>
                <UtmPersistence/>
            </Suspense>
            {children}
            <DeferredWhatsApp/>
            <CookieConsentBanner/>
            <GoogleAdsTag/>
        </MantineProvider>
        </body>
        </html>
    );
}
