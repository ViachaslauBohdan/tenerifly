"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
// CreditCard used by commented Pay button below.
import { /* CreditCard, */ Menu, X } from "lucide-react";
import { SiteSocialLinks } from "@/components/SiteSocialLinks";
import worldToursJson from "@/i18n/worldTours.json";
import mainJson from "@/i18n/main.json";
import { pickLocaleBundle } from "@/lib/locale";
import { navShortFaqLabel } from "@/lib/navShortLabels";
import { BLOG_ENABLED } from "@/lib/siteFeatures";
import type { MainHeaderBundle } from "@/types/siteHeader";
import type { Locale } from "@/types/locale";
import { headerNavHome, headerNavTransfers, headerNavExcursions, headerNavAuthorTours } from "@/lib/siteHeaderNavLabels";
import { SiteLanguageSelect } from "@/components/SiteLanguageSelect";

export type SiteHeaderLanguage = Locale;

const headerAnchorClass =
  "touch-manipulation whitespace-nowrap rounded-lg px-2 py-1.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white lg:px-2.5";

const headerAnchorActiveClass =
  "touch-manipulation whitespace-nowrap rounded-lg bg-white/15 px-2 py-1.5 text-sm font-medium text-white lg:px-2.5";

// Temporarily hidden navbar Pay button styles — uncomment with payButton below.
// const headerPayClass =
//   "touch-manipulation inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 text-sm font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/25 hover:text-white";
// const headerPayActiveClass =
//   "touch-manipulation inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-300/50 bg-emerald-500/30 px-3 text-sm font-semibold text-white";

const mobileNavLinkClass =
  "touch-manipulation block w-full rounded-lg px-3 py-3 text-left text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white active:bg-white/15";

type SiteHeaderProps = {
  language: SiteHeaderLanguage;
  onLanguageChange: (code: SiteHeaderLanguage) => void;
  selectLanguageLabel: string;
  tabLabels: {
    accommodation: string;
    cars: string;
    excursions: string;
    blog: string;
  };
  variant?: "home" | "standalone";
  showTransfers?: boolean;
  activePage?: "world-tours" | "pay";
  /** Kept for callers; navbar Pay control is currently commented out. */
  payByCardLabel?: string;
  createLocaleLink: (path: string) => string;
  onScrollToSection?: (
    sectionId: string
  ) => (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export function SiteHeader({
  language,
  onLanguageChange,
  selectLanguageLabel,
  tabLabels,
  variant = "standalone",
  showTransfers = false,
  activePage,
  // payByCardLabel,
  createLocaleLink,
  onScrollToSection,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (media.matches) setMobileMenuOpen(false);
    };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const homeHref = createLocaleLink("/");
  const legalPageTitle = pickLocaleBundle(
    mainJson as Record<string, MainHeaderBundle>,
    language
  ).legalPage?.title?.trim();
  const legalPageHref = createLocaleLink("/aviso-legal");

  const worldToursNav = pickLocaleBundle(
    worldToursJson as Record<string, { badge: string }>,
    language
  );
  const sectionHref = (sectionId: string) =>
    variant === "home" ? `#${sectionId}` : `${homeHref}#${sectionId}`;

  const navLinkProps = (sectionId: string) => {
    if (variant === "home" && onScrollToSection) {
      return {
        href: `#${sectionId}`,
        onClick: onScrollToSection(sectionId),
      };
    }
    return { href: sectionHref(sectionId) };
  };

  const navLinkPropsMobile = (sectionId: string) => {
    const props = navLinkProps(sectionId);
    const baseOnClick = props.onClick;
    return {
      ...props,
      onClick: (e: MouseEvent<HTMLAnchorElement>) => {
        closeMobileMenu();
        baseOnClick?.(e);
      },
    };
  };

  const worldToursClassName =
    activePage === "world-tours" ? headerAnchorActiveClass : headerAnchorClass;

  const mobileWorldToursClassName =
    activePage === "world-tours"
      ? `${mobileNavLinkClass} bg-white/15 text-white`
      : mobileNavLinkClass;

  // Temporarily hide navbar Pay — uncomment with headerPayClass / CreditCard import.
  // const payClassName =
  //   activePage === "pay" ? headerPayActiveClass : headerPayClass;
  // const payButton = payByCardLabel ? (
  //   <Link
  //     href={createLocaleLink("/pay")}
  //     className={payClassName}
  //     aria-current={activePage === "pay" ? "page" : undefined}
  //   >
  //     <CreditCard className="h-4 w-4 shrink-0" aria-hidden />
  //     <span>{payByCardLabel}</span>
  //   </Link>
  // ) : null;

  const languageSelector = (
    <SiteLanguageSelect
      language={language}
      onLanguageChange={onLanguageChange}
      label={selectLanguageLabel}
    />
  );

  const socialLinks = (
    <SiteSocialLinks
      className="flex shrink-0 items-center gap-1 min-[400px]:gap-1.5"
      linkClassName="h-7 w-7 min-[360px]:h-8 min-[360px]:w-8"
    />
  );

  const headerControls = (
    <div className="flex shrink-0 items-center gap-1.5 min-[400px]:gap-2">
      {socialLinks}
      {/* {payButton} */}
      {languageSelector}
    </div>
  );

  const apartmentsHref = createLocaleLink("/apartments");
  const excursionsLabel = pickLocaleBundle(headerNavExcursions, language);

  const renderPrimaryLinks = (
    linkClass: string,
    linkProps: (
      sectionId: string
    ) => {
      href: string;
      onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
    }
  ) => (
    <>
      {variant === "home" ? (
        <a {...linkProps("home")} className={linkClass}>
          {pickLocaleBundle(headerNavHome, language)}
        </a>
      ) : (
        <Link href={homeHref} className={linkClass} onClick={closeMobileMenu}>
          {pickLocaleBundle(headerNavHome, language)}
        </Link>
      )}
      <a {...linkProps("excursions")} className={linkClass}>
        {excursionsLabel}
      </a>
      {/* No prefetch: the apartments RSC payload is ~2 MB. */}
      <Link
        href={apartmentsHref}
        prefetch={false}
        className={linkClass}
        onClick={closeMobileMenu}
      >
        {tabLabels.accommodation}
      </Link>
      <a {...linkProps("cars")} className={linkClass}>
        {tabLabels.cars}
      </a>
      {showTransfers && (
        <a {...linkProps("transfers")} className={linkClass}>
          {pickLocaleBundle(headerNavTransfers, language)}
        </a>
      )}
      <a {...linkProps("author-tours")} className={linkClass}>
        {pickLocaleBundle(headerNavAuthorTours, language)}
      </a>
      {BLOG_ENABLED ? (
        <a {...linkProps("blog")} className={linkClass}>
          {tabLabels.blog}
        </a>
      ) : null}
      <a {...linkProps("faq")} className={linkClass}>
        {pickLocaleBundle(navShortFaqLabel, language)}
      </a>
    </>
  );

  const renderNavLinks = (linkClass: string, worldToursLinkClass: string) => (
    <>
      {renderPrimaryLinks(linkClass, navLinkProps)}
      <Link
        href={createLocaleLink("/world-tours")}
        className={worldToursLinkClass}
        aria-current={activePage === "world-tours" ? "page" : undefined}
        onClick={closeMobileMenu}
      >
        {worldToursNav.badge}
      </Link>
      {legalPageTitle ? (
        <Link href={legalPageHref} className={linkClass} onClick={closeMobileMenu}>
          {legalPageTitle}
        </Link>
      ) : null}
    </>
  );

  const renderMobileNavLinks = () => (
    <>
      {renderPrimaryLinks(mobileNavLinkClass, navLinkPropsMobile)}
      <Link
        href={createLocaleLink("/world-tours")}
        className={mobileWorldToursClassName}
        aria-current={activePage === "world-tours" ? "page" : undefined}
        onClick={closeMobileMenu}
      >
        {worldToursNav.badge}
      </Link>
      {legalPageTitle ? (
        <Link
          href={legalPageHref}
          className={mobileNavLinkClass}
          onClick={closeMobileMenu}
        >
          {legalPageTitle}
        </Link>
      ) : null}
    </>
  );

  const menuButton = (
    <button
      type="button"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white transition-colors hover:bg-white/10"
      aria-expanded={mobileMenuOpen}
      aria-controls="site-header-mobile-menu"
      aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
      onClick={() => setMobileMenuOpen((open) => !open)}
    >
      {mobileMenuOpen ? (
        <X className="h-5 w-5" aria-hidden />
      ) : (
        <Menu className="h-5 w-5" aria-hidden />
      )}
    </button>
  );

  return (
    <>
      {mobileMenuOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          aria-label="Close menu"
          onClick={closeMobileMenu}
        />
      ) : null}
      <header className="fixed top-0 left-0 right-0 z-50 overflow-x-hidden border-b border-white/10 bg-slate-950/55 backdrop-blur-md pt-[env(safe-area-inset-top,0px)]">
        <div className="mx-auto w-full max-w-7xl px-4 min-[400px]:px-5 sm:px-6 lg:px-8">
          {/* Mobile: language + menu */}
          <div className="flex items-center justify-between gap-2 py-2 md:hidden">
            {headerControls}
            {menuButton}
          </div>

          {/* Desktop: nav + language */}
          <div className="hidden min-h-0 items-center gap-3 py-2 md:flex">
            <nav
              className="site-header-desktop-nav flex min-h-0 min-w-0 flex-1 flex-wrap items-center gap-0.5 lg:gap-1"
              aria-label="Page sections"
            >
              {renderNavLinks(headerAnchorClass, worldToursClassName)}
            </nav>
            {headerControls}
          </div>

          {/* Mobile menu panel */}
          {mobileMenuOpen ? (
            <nav
              id="site-header-mobile-menu"
              className="relative z-50 -mx-4 max-h-[min(70dvh,28rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-slate-950/95 px-4 py-2 min-[400px]:-mx-5 min-[400px]:px-5 sm:-mx-6 sm:px-6 md:hidden"
              aria-label="Page sections"
            >
              {renderMobileNavLinks()}
            </nav>
          ) : null}
        </div>
      </header>
    </>
  );
}
