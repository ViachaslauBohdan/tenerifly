import { cleanup, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SimpleBookingPopup } from "./SimpleBookingPopup";

vi.mock("@mantine/hooks", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@mantine/hooks")>();
  return {
    ...actual,
    useMediaQuery: () => false,
  };
});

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

function renderPopup(variant: "default" | "apartment" | "car" = "apartment") {
  return render(
    <MantineProvider>
      <SimpleBookingPopup
        opened
        onClose={vi.fn()}
        item={{ name: "Hostel Los Cristianos", price: "≈ €70/день" }}
        mode="contact"
        variant={variant}
        currentLocale="ru"
      />
    </MantineProvider>
  );
}

describe("SimpleBookingPopup mobile layout", () => {
  it("keeps the send action outside the scroll area so it stays reachable", () => {
    renderPopup();

    expect(screen.getByText(/Запрос на бронирование/i)).toBeInTheDocument();

    const scroll = screen.getByTestId("simple-booking-scroll");
    const actions = screen.getByTestId("simple-booking-actions");
    const send = screen.getByRole("button", { name: /Связаться с офисом/i });

    expect(actions).toContainElement(send);
    expect(scroll).not.toContainElement(send);
    expect(scroll).toHaveStyle({ overflowY: "auto" });
  });

  it("defaults the phone country to Spain for apartment, car, and excursion requests", () => {
    for (const variant of ["apartment", "car", "excursion"] as const) {
      cleanup();
      const onClose = vi.fn();
      render(
        <MantineProvider>
          <SimpleBookingPopup
            opened
            onClose={onClose}
            item={{ name: "Tenerife booking" }}
            mode="contact"
            variant={variant}
            currentLocale="ru"
          />
        </MantineProvider>
      );

      expect(screen.getByText("Spain")).toBeInTheDocument();
    }
  });

  it("shows apartment request steps and disclaimer", () => {
    renderPopup("apartment");
    expect(screen.getByTestId("apartment-booking-steps")).toHaveTextContent(
      /Вы отправляете запрос/
    );
    expect(screen.getByText(/Ориентировочная цена/i)).toBeInTheDocument();
  });

  it("keeps the country list above the booking modal", () => {
    renderPopup();

    let node: HTMLElement | null = screen.getByText("Ukraine");
    let zIndex = 0;
    while (node) {
      const value = Number(getComputedStyle(node).zIndex);
      if (value > zIndex) zIndex = value;
      node = node.parentElement;
    }
    expect(zIndex).toBeGreaterThan(1100);
  });

  it("shows the same request steps for a car enquiry", () => {
    renderPopup("car");
    expect(screen.getByTestId("apartment-booking-steps")).toHaveTextContent(
      /Вы отправляете запрос/
    );
    expect(screen.getByText(/Запрос на бронирование/i)).toBeInTheDocument();
  });

  it("shows a packaged tour price without the approximate prefix", () => {
    render(
      <MantineProvider>
        <SimpleBookingPopup
          opened
          onClose={vi.fn()}
          item={{ name: "Авторский тур на Тенерифе — 8 дней", price: "700 € с человека" }}
          mode="contact"
          variant="package"
          currentLocale="ru"
        />
      </MantineProvider>
    );
    expect(screen.getByText(/700 € с человека/)).toBeInTheDocument();
    expect(screen.queryByText(/≈/)).not.toBeInTheDocument();
    expect(screen.getByText(/Авиаперелёт и питание/i)).toBeInTheDocument();
    expect(screen.getByTestId("apartment-booking-steps")).toHaveTextContent(
      /Вы отправляете запрос/
    );
  });

  it("shows excursion details, preferred-date wording, and an accessible close icon", () => {
    render(
      <MantineProvider>
        <SimpleBookingPopup
          opened
          onClose={vi.fn()}
          item={{
            name: "Jungle Park",
            details: "2 часа",
            price: "€42/person",
          }}
          mode="contact"
          variant="excursion"
          currentLocale="ru"
        />
      </MantineProvider>
    );

    expect(screen.getByTestId("booking-item-summary")).toHaveTextContent(
      "Экскурсия"
    );
    expect(screen.getByTestId("booking-item-summary")).toHaveTextContent(
      "Jungle Park"
    );
    expect(screen.getByTestId("booking-item-summary")).toHaveTextContent(
      "2 часа"
    );
    expect(screen.getByLabelText("Желаемые даты")).toBeInTheDocument();
    expect(screen.getByLabelText("Закрыть")).toContainElement(
      screen.getByLabelText("Закрыть").querySelector("svg")
    );
    expect(screen.queryByText("✕")).not.toBeInTheDocument();
  });

  it("keeps a compact excursion summary and one mobile send action", () => {
    render(
      <MantineProvider>
        <SimpleBookingPopup
          opened
          onClose={vi.fn()}
          item={{ name: "Jungle Park", details: "2 часа", price: "€42/person" }}
          mode="contact"
          variant="excursion"
          currentLocale="ru"
        />
      </MantineProvider>
    );

    const summary = screen.getByTestId("booking-item-summary");
    const scroll = screen.getByTestId("simple-booking-scroll");
    const actions = screen.getByTestId("simple-booking-actions");
    const send = screen.getByRole("button", { name: /Связаться с офисом/i });

    expect(summary).toContainElement(screen.getByText("Jungle Park"));
    expect(summary).toContainElement(screen.getByText("2 часа"));
    expect(scroll).toHaveStyle({ overflowY: "auto" });
    expect(actions).toContainElement(send);
    expect(scroll).not.toContainElement(send);
    expect(send).toHaveClass("w-full");
  });

  it("restores a previously saved applicant profile on the next open", () => {
    window.localStorage.setItem(
      "tenerifly-booking-applicant",
      JSON.stringify({
        fullName: "Alex Smith",
        email: "alex@example.com",
        phone: "+34612345678",
        phoneCountry: "ES",
      })
    );

    renderPopup("apartment");

    expect(screen.getByDisplayValue("Alex Smith")).toBeInTheDocument();
    expect(screen.getByDisplayValue("alex@example.com")).toBeInTheDocument();
    expect(screen.getByText("Spain")).toBeInTheDocument();
  });
});
