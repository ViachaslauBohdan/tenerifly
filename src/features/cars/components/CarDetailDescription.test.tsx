import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/useTranslation", () => ({
  useTranslation: () => ({
    locale: "ua",
    createLocaleLink: (path: string) => `/ua${path}`,
  }),
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <img alt={alt} />,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/ua/cars/test",
}));

vi.mock("@/features/booking/components/DeferredSimpleBookingPopup", () => ({
  DeferredSimpleBookingPopup: () => null,
}));

vi.mock("@/components/CatalogDetailShell", () => ({
  CatalogDetailShell: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/CatalogBackLink", () => ({
  CatalogBackLink: () => null,
}));

vi.mock("@/components/ui/carousel", () => ({
  Carousel: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CarouselContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CarouselItem: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CarouselNext: () => null,
  CarouselPrevious: () => null,
}));

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    media: "",
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  });
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", ResizeObserverMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("CarDetailPageClient description localization", () => {
  it("shows Ukrainian UI label and CMS description body as provided", async () => {
    const CarDetailPageClient = (await import("./CarDetailPageClient")).default;

    render(
      <CarDetailPageClient
        car={{
          id: 1,
          documentId: "bmw-test",
          title: "BMW 420 Cabrio Aut. 2024",
          slug: null,
          description:
            "Найновіший кабріолет BMW 2024 року з автоматичною коробкою передач.",
          type: "rent",
          car_status: "available",
          featured: false,
          createdAt: "",
          updatedAt: "",
          publishedAt: "",
          images: [],
          rental_prices: {
            day_1: 120,
            month: 2000,
            currency: "EUR",
          },
          specifications: {
            make: "BMW",
            model: "420",
            year: 2024,
            fuel: "petrol",
            transmission: "automatic",
            power: 180,
            seats: 4,
            doors: 2,
            color: "grey",
            body_type: "convertible",
            drive_type: "rwd",
          },
          features: null,
          location: null,
          contact: null,
        }}
      />
    );

    expect(screen.getByRole("heading", { name: "Опис" })).toBeInTheDocument();
    expect(
      screen.getByText(
        "Найновіший кабріолет BMW 2024 року з автоматичною коробкою передач."
      )
    ).toBeInTheDocument();
    expect(screen.getByText("Автомат", { exact: true })).toBeInTheDocument();
    expect(screen.queryByText(/^automatic$/i)).not.toBeInTheDocument();
  });

  it("opens manager WhatsApp for the work number with the car title", async () => {
    const user = userEvent.setup();
    const CarDetailPageClient = (await import("./CarDetailPageClient")).default;

    render(
      <MantineProvider>
        <CarDetailPageClient
          car={{
            id: 1,
            documentId: "bmw-test",
            title: "BMW 420 Cabrio Aut. 2024",
            slug: null,
            description: "Cabrio.",
            type: "rent",
            car_status: "available",
            featured: false,
            createdAt: "",
            updatedAt: "",
            publishedAt: "",
            images: [],
            rental_prices: {
              day_1: 120,
              month: 2000,
              currency: "EUR",
            },
            specifications: {
              make: "BMW",
              model: "420",
              year: 2024,
              fuel: "petrol",
              transmission: "automatic",
              power: 180,
              seats: 4,
              doors: 2,
              color: "grey",
              body_type: "convertible",
              drive_type: "rwd",
            },
            features: null,
            location: null,
            contact: {
              name: "Office",
              email: "office@example.com",
              phone: "+34656641433",
              whatsapp: "+34656641433",
              preferred_contact: "whatsapp",
            },
          }}
        />
      </MantineProvider>
    );

    expect(
      screen.getByRole("button", { name: /Дізнатися точну ціну/i })
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: /Написати менеджеру/i })
    );
    const whatsapp = await screen.findByTestId("apartment-manager-whatsapp");
    expect(whatsapp).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/34604972372\?text=/)
    );
    expect(decodeURIComponent(whatsapp.getAttribute("href")!)).toContain(
      "BMW 420 Cabrio Aut. 2024"
    );
    expect(whatsapp.getAttribute("href")).not.toContain("34656641433");
  });
});
