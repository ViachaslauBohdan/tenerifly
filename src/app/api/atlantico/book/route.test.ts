import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AtlanticoApiError } from "@/features/atlantico/lib/client";

vi.mock("@/features/atlantico/lib/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/features/atlantico/lib/client")>();
  return {
    ...actual,
    startAtlanticoPayment: vi.fn(),
  };
});

vi.mock("@/features/booking/lib/bitrix24Lead", () => ({
  sendBitrix24Lead: vi.fn(),
}));

import { startAtlanticoPayment } from "@/features/atlantico/lib/client";
import { sendBitrix24Lead } from "@/features/booking/lib/bitrix24Lead";
import { POST } from "./route";

const validBody = {
  t_id: "184",
  t_group: "12",
  language: "ENG",
  tourDate: "2026-08-22",
  sesTime: "09:30",
  adults: 2,
  childs: 0,
  infants: 0,
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "+34600111222",
};

function postBook(body: unknown) {
  return POST(
    new Request("http://localhost/api/atlantico/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );
}

describe("POST /api/atlantico/book", () => {
  beforeEach(() => {
    vi.mocked(startAtlanticoPayment).mockReset();
    vi.mocked(startAtlanticoPayment).mockResolvedValue({
      paymentUrl: "https://pay.example/checkout/test",
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.mocked(sendBitrix24Lead).mockReset();
  });

  it("rejects invalid JSON without calling confirm", async () => {
    const response = await postBook("{");
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "Invalid JSON" });
    expect(startAtlanticoPayment).not.toHaveBeenCalled();
  });

  it("rejects an incomplete payload without calling payment", async () => {
    const response = await postBook({ name: "Ada Lovelace" });
    expect(response.status).toBe(400);
    expect(startAtlanticoPayment).not.toHaveBeenCalled();
  });

  it("returns a mocked payment URL and never hits Atlántico", async () => {
    const response = await postBook(validBody);
    const payload = (await response.json()) as { paymentUrl?: string };

    expect(response.status).toBe(200);
    expect(payload.paymentUrl).toBe("https://pay.example/checkout/test");
    expect(startAtlanticoPayment).toHaveBeenCalledTimes(1);
    expect(vi.mocked(startAtlanticoPayment).mock.calls[0][0]).toMatchObject({
      t_id: "184",
      t_group: "12",
      userId: "3726",
      name: "Ada Lovelace",
      email: "ada@example.com",
    });
  });

  it("omits optional hotel and notes from the confirm payload", async () => {
    await postBook(validBody);
    const sent = vi.mocked(startAtlanticoPayment).mock.calls[0][0];
    expect(sent).not.toHaveProperty("hotel");
    expect(sent).not.toHaveProperty("Notes");
  });

  it("maps a mocked supplier error without creating a booking", async () => {
    vi.mocked(startAtlanticoPayment).mockRejectedValue(
      new AtlanticoApiError("Session full", 409, "sold_out")
    );

    const response = await postBook(validBody);
    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({
      error: "Session full",
      code: "sold_out",
    });
  });

  it("keeps payment flow working and sends a Telegram alert when Bitrix24 fails", async () => {
    vi.mocked(sendBitrix24Lead).mockRejectedValueOnce(new Error("Invalid credentials"));
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "bot-token");
    vi.stubEnv("TELEGRAM_CHAT_ID", "-100123");
    const fetchSpy = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchSpy);

    const response = await postBook({
      ...validBody,
      tourName: "Teide Half Day",
      pageUrl: "https://tenerifejoy.com/en/tours/340",
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      paymentUrl: "https://pay.example/checkout/test",
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      "https://api.telegram.org/botbot-token/sendMessage",
      expect.objectContaining({
        method: "POST",
        body: expect.stringContaining("[CRM Alert] Bitrix24 excursion lead failed"),
      })
    );
  });
});
