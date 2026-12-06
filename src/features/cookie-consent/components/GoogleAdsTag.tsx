"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import {
  COOKIE_CONSENT_EVENT,
  readCookieConsent,
} from "@/lib/cookieConsent";
import { GOOGLE_ADS_ID, GOOGLE_ANALYTICS_ID } from "@/lib/gtag";

export function GoogleAdsTag() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => {
      const accepted = readCookieConsent(window.localStorage) === "accepted";
      setEnabled(accepted);
      document.documentElement.dataset.cookieAds = accepted ? "on" : "off";
      window.gtag?.("consent", "update", {
        analytics_storage: accepted ? "granted" : "denied",
        ad_storage: accepted ? "granted" : "denied",
        ad_user_data: accepted ? "granted" : "denied",
        ad_personalization: accepted ? "granted" : "denied",
      });
    };
    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      delete document.documentElement.dataset.cookieAds;
    };
  }, []);

  if (!enabled) return null;
  if (!GOOGLE_ANALYTICS_ID && !GOOGLE_ADS_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID || GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${GOOGLE_ANALYTICS_ID ? `gtag('config', '${GOOGLE_ANALYTICS_ID}');` : ""}
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
    </>
  );
}
