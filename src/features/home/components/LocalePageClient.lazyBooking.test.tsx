import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/useTranslation", () => ({
  useTranslation: () => ({
    locale: "en",
    switchLocale: vi.fn(),
    createLocaleLink: (path: string) => `/en${path}`,
  }),
}));

vi.mock("@/features/home/hooks/useDataLoader", () => ({
  useDataLoader: () => ({
    cars: [],
    accommodation: [],
    blogPosts: [],
    transfers: [],
    dataLoading: false,
  }),
}));

vi.mock("@/components/SiteHeader", () => ({
  SiteHeader: () => <header data-testid="site-header" />,
}));

vi.mock("@/features/home/components/HomeHeroSection", () => ({
  HomeHeroSection: () => <section data-testid="home-hero" />,
}));

vi.mock("@/features/home/components/HomeAccommodationSection", () => ({
  HomeAccommodationSection: ({
    onBook,
  }: {
    onBook: (item: { title: string; price?: string }) => void;
  }) => (
    <button
      type="button"
      onClick={() => onBook({ title: "Villa Azul", price: "€120" })}
    >
      Book accommodation
    </button>
  ),
}));

vi.mock("@/features/home/components/HomeCarsSection", () => ({
  HomeCarsSection: () => null,
}));

vi.mock("@/features/home/components/HomeTransfersSection", () => ({
  HomeTransfersSection: () => null,
}));

vi.mock("@/features/home/components/HomeExcursionsSection", () => ({
  HomeExcursionsSection: () => null,
}));

vi.mock("@/features/home/components/HomeBlogSection", () => ({
  HomeBlogSection: () => null,
}));

vi.mock("@/features/home/components/HomeFaqSection", () => ({
  HomeFaqSection: () => null,
}));

vi.mock("@/features/home/components/HomeFooter", () => ({
  HomeFooter: () => <footer data-testid="home-footer" />,
}));

vi.mock("@/features/booking/components/DeferredSimpleBookingPopup", () => ({
  DeferredSimpleBookingPopup: ({
    opened,
    item,
  }: {
    opened: boolean;
    item: { name: string };
  }) => (
    <div data-testid="simple-booking-popup" data-opened={String(opened)}>
      {item.name}
    </div>
  ),
  preloadSimpleBookingPopup: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/en",
  useSearchParams: () => new URLSearchParams(),
}));

afterEach(() => {
  cleanup();
});

// Renders the whole home page; under a full parallel Vitest run this can
// exceed the default 5s even though it takes ~4s on its own.
const WHOLE_PAGE_RENDER_TIMEOUT_MS = 15_000;

describe("LocalePageClient lazy booking popup", () => {
  it("does not mount the booking popup until a book action opens it", async () => {
    const user = userEvent.setup();
    const { LocalePageClient } = await import("./LocalePageClient");

    render(
      <LocalePageClient
        locale="en"
        initialData={{
          cars: [],
          properties: [],
          blogs: [],
          transfers: [],
        }}
      />
    );

    expect(screen.queryByTestId("simple-booking-popup")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Book accommodation" }));

    await waitFor(() => {
      expect(screen.getByTestId("simple-booking-popup")).toBeInTheDocument();
    });
    expect(screen.getByTestId("simple-booking-popup")).toHaveAttribute(
      "data-opened",
      "true"
    );
    expect(screen.getByText("Villa Azul")).toBeInTheDocument();
  }, WHOLE_PAGE_RENDER_TIMEOUT_MS);
});
