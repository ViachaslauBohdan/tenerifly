import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "./SiteHeader";

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: true,
    media: "",
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  });
});

afterEach(() => {
  cleanup();
});

const headerProps = {
  language: "en" as const,
  onLanguageChange: vi.fn(),
  selectLanguageLabel: "Language",
  tabLabels: {
    accommodation: "Stays",
    cars: "Cars",
    excursions: "Tours",
    blog: "Blog",
  },
  createLocaleLink: (path: string) => {
    if (path === "/") return "/en";
    return `/en${path.startsWith("/") ? path : `/${path}`}`;
  },
};

describe("SiteHeader navigation", () => {
  it("does not show a Blog nav link on home or in the menu", () => {
    render(<SiteHeader {...headerProps} variant="home" />);

    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
    expect(screen.queryByText("Blog")).not.toBeInTheDocument();
    expect(screen.getAllByText("Cars").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Excursions").length).toBeGreaterThan(0);
  });

  it("does not link to /blog or #blog on catalog pages", () => {
    render(<SiteHeader {...headerProps} variant="standalone" />);

    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href") ?? "");
    expect(
      hrefs.some(
        (href) => href.includes("#blog") || /(?:^|\/)blog(?:\/|$|\?)/.test(href)
      )
    ).toBe(false);
  });

  it("uses #excursions anchors on the home header and calls the scroll handler", async () => {
    const user = userEvent.setup();
    const onScrollToSection = vi.fn(
      () => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
      }
    );

    render(
      <SiteHeader
        {...headerProps}
        variant="home"
        onScrollToSection={onScrollToSection}
      />
    );

    const toursLinks = screen.getAllByRole("link", { name: "Excursions" });
    expect(toursLinks.some((link) => link.getAttribute("href") === "#excursions")).toBe(
      true
    );

    await user.click(toursLinks[0]);
    expect(onScrollToSection).toHaveBeenCalledWith("excursions");
  });

  it("links author tours to the home section", async () => {
    const user = userEvent.setup();
    const onScrollToSection = vi.fn(
      () => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
      }
    );

    render(
      <SiteHeader
        {...headerProps}
        variant="home"
        onScrollToSection={onScrollToSection}
      />
    );

    const links = screen.getAllByRole("link", { name: "Author tours" });
    expect(links.some((link) => link.getAttribute("href") === "#author-tours")).toBe(
      true
    );
    await user.click(links[0]);
    expect(onScrollToSection).toHaveBeenCalledWith("author-tours");
  });

  it("points section links at the locale home hash on standalone pages", () => {
    render(<SiteHeader {...headerProps} variant="standalone" />);

    const toursLinks = screen.getAllByRole("link", { name: "Excursions" });
    expect(
      toursLinks.some((link) => link.getAttribute("href") === "/en#excursions")
    ).toBe(true);
    expect(
      screen.getAllByRole("link", { name: "Stays" }).some(
        (link) => link.getAttribute("href") === "/en/apartments"
      )
    ).toBe(true);

    const homeHrefs = screen
      .getAllByRole("link", { name: "Home" })
      .map((link) => link.getAttribute("href") ?? "");
    expect(homeHrefs.some((href) => /^\/en\/?$/.test(href))).toBe(true);
  });

  it("orders the main links as home, excursions, stays, cars, transfers", () => {
    render(<SiteHeader {...headerProps} variant="home" showTransfers />);

    const names = within(screen.getByRole("navigation", { name: "Page sections" }))
      .getAllByRole("link")
      .map((link) => link.textContent);

    expect(names.slice(0, 5)).toEqual([
      "Home",
      "Excursions",
      "Stays",
      "Cars",
      "Transfers",
    ]);
  });

  it("links Instagram, Facebook, TikTok, and Google Maps in a new tab", () => {
    render(<SiteHeader {...headerProps} variant="home" />);

    const expected = [
      ["Instagram", "https://www.instagram.com/pana.fera"],
      [
        "Facebook",
        "https://www.facebook.com/people/PanaFera-TenerifeJoy/61595340874144/",
      ],
      ["TikTok", "https://www.tiktok.com/@pana.fera.ru"],
      ["Google Maps", "https://maps.app.goo.gl/TBbdVEqmjSkcTLEf6"],
    ] as const;

    for (const [name, href] of expected) {
      const links = screen.getAllByRole("link", { name });
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        expect(link).toHaveAttribute("href", href);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });

  it("notifies the parent when the language select changes", async () => {
    const user = userEvent.setup();
    const onLanguageChange = vi.fn();

    render(
      <SiteHeader
        {...headerProps}
        onLanguageChange={onLanguageChange}
        variant="home"
      />
    );

    const selects = screen.getAllByLabelText("Language");
    await user.selectOptions(selects[0], "es");
    expect(onLanguageChange).toHaveBeenCalledWith("es");
  });

  it("renders mobile menu backdrop outside the header and closes via toggle or backdrop", async () => {
    const user = userEvent.setup();

    const { container } = render(<SiteHeader {...headerProps} variant="home" />);
    const header = container.querySelector("header");
    expect(header).not.toBeNull();

    const toggleButton = container.querySelector(
      'button[aria-controls="site-header-mobile-menu"]'
    );
    expect(toggleButton).not.toBeNull();

    await user.click(toggleButton!);

    const mobileMenu = document.getElementById("site-header-mobile-menu");
    expect(mobileMenu).not.toBeNull();

    const backdrop = container.querySelector(
      'button[aria-label="Close menu"]:not([aria-controls="site-header-mobile-menu"])'
    );
    expect(backdrop).not.toBeNull();
    expect(header!.contains(backdrop)).toBe(false);

    await user.click(toggleButton!);
    expect(document.getElementById("site-header-mobile-menu")).toBeNull();

    await user.click(toggleButton!);
    expect(document.getElementById("site-header-mobile-menu")).not.toBeNull();

    const backdropAgain = container.querySelector(
      'button[aria-label="Close menu"]:not([aria-controls="site-header-mobile-menu"])'
    );
    await user.click(backdropAgain!);
    expect(document.getElementById("site-header-mobile-menu")).toBeNull();
  });
});
