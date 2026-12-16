import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AtlanticoBookingPanel } from "./AtlanticoBookingPanel";

vi.mock("@/features/booking/components/PhoneNumberInput", () => ({
  isPhoneNumberValid: (_country: string, value?: string) =>
    Boolean(value && value.replace(/\D/g, "").length >= 8),
  PhoneNumberInput: ({
    label,
    value,
    onChange,
    error,
  }: {
    label: string;
    value?: string;
    onChange: (value: string) => void;
    error?: string;
  }) => (
    <label>
      {label}
      <input
        aria-label={label}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <span>{error}</span> : null}
    </label>
  ),
}));

vi.mock("@/lib/gtag", () => ({
  gtagReportConversion: vi.fn(),
}));

const REAL_SUPPLIER_HOST = /atlanticoexcursiones\.com/i;

const events = [
  {
    id: "569",
    code: "184",
    name: "From The South Area",
    pProd: "0" as const,
  },
];

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("AtlanticoBookingPanel", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo) => {
        const url = String(input);
        expect(url).not.toMatch(REAL_SUPPLIER_HOST);
        expect(url).not.toMatch(/\/confirm(?:\?|$)/);
        if (url.includes("/api/atlantico/availability")) {
          return {
            ok: true,
            json: async () => ({
              dates: ["2026-08-22"],
              limits: { id: "184", dates: { date: ["20260822"] }, sessions: {} },
            }),
          };
        }
        if (url.includes("/api/atlantico/prices")) {
          return {
            ok: true,
            json: async () => ({
              prices: {
                kind: "perPerson",
                adult: 36,
                child: 19,
                infant: 0,
                adultCommission: 0,
                childCommission: 0,
                infantCommission: 0,
              },
            }),
          };
        }
        if (url.includes("/api/atlantico/book")) {
          return {
            ok: true,
            json: async () => ({
              paymentUrl: "https://pay.example/checkout/abc",
            }),
          };
        }
        return { ok: false, json: async () => ({ error: "unexpected" }) };
      })
    );
  });

  it("keeps Book now enabled and shows errors when required fields are empty", async () => {
    const user = userEvent.setup();
    render(
      <AtlanticoBookingPanel
        tourCode="12"
        tourName="Teide Masca"
        events={events}
        locale="en"
      />
    );

    const bookNow = await screen.findByRole("button", { name: /pay now/i });
    expect(bookNow).toBeEnabled();

    await user.click(bookNow);

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid phone/i)).toBeInTheDocument();
    expect(vi.mocked(fetch).mock.calls.some(([input]) => String(input).includes("/api/atlantico/book"))).toBe(
      false
    );
  });

  it("sends the customer to the card payment page", async () => {
    const user = userEvent.setup();
    const assign = vi.fn();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { assign },
    });
    render(
      <AtlanticoBookingPanel
        tourCode="12"
        tourName="Teide Masca"
        events={events}
        locale="en"
      />
    );

    expect(
      await screen.findByRole("button", { name: /pay now/i })
    ).toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: /full name/i }), "Ada Lovelace");
    await user.type(screen.getByRole("textbox", { name: /email/i }), "ada@example.com");
    await user.type(screen.getByLabelText(/phone/i), "+34600111222");
    await user.click(screen.getByRole("button", { name: /pay now/i }));

    expect(assign).toHaveBeenCalledWith("https://pay.example/checkout/abc");
    expect(screen.queryByText(/reservation confirmed/i)).not.toBeInTheDocument();

    const booked = vi
      .mocked(fetch)
      .mock.calls.filter(([input]) => String(input).includes("/api/atlantico/book"));
    expect(booked).toHaveLength(1);
    expect(booked.every(([input]) => String(input).startsWith("/api/atlantico/"))).toBe(
      true
    );
  });

  it("shows a non-zero total for a child-only booking", async () => {
    const user = userEvent.setup();
    render(
      <AtlanticoBookingPanel
        tourCode="14"
        tourName="Siam Park"
        events={[{ id: "20", code: "20", name: "Ticket", pProd: "0" }]}
        locale="en"
      />
    );

    expect(await screen.findByText(/Total:\s*€72/i)).toBeInTheDocument();

    // Default adults=2 → drop to 0, raise children to 1
    await user.click(screen.getByRole("button", { name: /Adults -/i }));
    await user.click(screen.getByRole("button", { name: /Adults -/i }));
    await user.click(screen.getByRole("button", { name: /Children \+/i }));

    expect(await screen.findByText(/Total:\s*€19/i)).toBeInTheDocument();
    expect(screen.queryByText(/Total:\s*€0\b/i)).not.toBeInTheDocument();
  });

  it("shows scheduled weekday departure time and friendly confirmation copy instead of 00:00", async () => {
    render(
      <AtlanticoBookingPanel
        tourCode="340"
        tourName="Teide Half Day"
        events={[
          {
            id: "1920",
            code: "1920",
            name: "from the South",
            pProd: "0",
            times: ["-", "08:00", "-", "-", "08:00", "08:00", "-"],
          },
        ]}
        locale="ru"
      />
    );

    expect(
      await screen.findByText(/Точное время отправления и сбора подтвердим после бронирования/i)
    ).toBeInTheDocument();
    expect(await screen.findByText("08:00")).toBeInTheDocument();
    expect(screen.queryByText(/00:00/)).not.toBeInTheDocument();
  });

  it("hides infants stepper and notes exclusion when allowInfants is false", async () => {
    render(
      <AtlanticoBookingPanel
        tourCode="74"
        tourName="El Teide Cable Car"
        events={events}
        locale="ru"
        allowInfants={false}
      />
    );

    expect(await screen.findByText(/Младенцы:\s*Не допускаются/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Младенцы \+/i })).not.toBeInTheDocument();
  });
});
