import { NextResponse } from "next/server";
import { validateBookRequest } from "@/features/atlantico/lib/bookRequest";
import { startAtlanticoPayment } from "@/features/atlantico/lib/client";
import {
  getAtlanticoConfig,
  isAtlanticoBookingConfigured,
} from "@/features/atlantico/lib/config";
import { atlanticoErrorResponse } from "@/features/atlantico/lib/errorResponse";
import { sendBitrix24Lead } from "@/features/booking/lib/bitrix24Lead";
import { normalizeUtm } from "@/lib/utm";

export const dynamic = "force-dynamic";

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

async function sendTelegramCrmAlert(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });
  } catch (telegramError) {
    console.error("Telegram CRM alert failed:", telegramError);
  }
}

export async function POST(request: Request) {
  if (!isAtlanticoBookingConfigured()) {
    return NextResponse.json(
      {
        error:
          "Atlantico booking is not configured. Set ATLANTICO_USER_ID.",
        code: "not_configured",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const record =
    body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const parsed = validateBookRequest(record);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { userId } = getAtlanticoConfig();

  try {
    const result = await startAtlanticoPayment({
      ...parsed.value,
      userId,
    });

    const tourName = optionalString(record.tourName) || `Tour #${parsed.value.t_group}`;
    const optionName = optionalString(record.optionName);
    const locale = optionalString(record.locale) || parsed.value.language;
    const pageUrl = optionalString(record.pageUrl);
    const total =
      typeof record.total === "number" && Number.isFinite(record.total)
        ? `EUR ${record.total}`
        : undefined;
    const details = [
      `Экскурсия: ${tourName} (${parsed.value.t_group})`,
      optionName ? `Вариант: ${optionName}` : "",
      `Дата: ${parsed.value.tourDate}`,
      parsed.value.sesTime && parsed.value.sesTime !== "00:00"
        ? `Время: ${parsed.value.sesTime}`
        : "Время: уточняется после бронирования",
      `Гости: взрослые ${parsed.value.adults}, дети ${parsed.value.childs}, младенцы ${parsed.value.infants}`,
      parsed.value.hotel ? `Отель: ${parsed.value.hotel}` : "",
      parsed.value.Notes ? `Комментарий: ${parsed.value.Notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await sendBitrix24Lead({
        subject: `Excursion booking - ${tourName}`,
        email: parsed.value.email,
        message: `Имя: ${parsed.value.name}\nТелефон: ${parsed.value.phone}\nEmail: ${parsed.value.email}\n${details}`,
        utm: normalizeUtm(record.utm),
        locale,
        customerNote: details,
        checkIn: parsed.value.tourDate,
        budget: total,
        site: process.env.NEXT_PUBLIC_DOMAIN || "tenerifejoy.com",
        pageUrl,
      });
    } catch (crmError) {
      console.error("Bitrix24 excursion lead failed:", crmError);
      const errMsg =
        crmError instanceof Error ? crmError.message : "Bitrix24 request failed";
      await sendTelegramCrmAlert(
        [
          "[CRM Alert] Bitrix24 excursion lead failed",
          `Tour: ${tourName} (${parsed.value.t_group})`,
          optionName ? `Option: ${optionName}` : "",
          `Date: ${parsed.value.tourDate} ${parsed.value.sesTime || ""}`.trim(),
          `Guests: A${parsed.value.adults} C${parsed.value.childs} I${parsed.value.infants}`,
          `Customer: ${parsed.value.name} / ${parsed.value.phone} / ${parsed.value.email}`,
          pageUrl ? `Page: ${pageUrl}` : "",
          `Error: ${errMsg}`,
        ]
          .filter(Boolean)
          .join("\n")
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    return atlanticoErrorResponse(error);
  }
}
