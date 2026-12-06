import { NextResponse } from "next/server";
import { listAtlanticoClassificationsWithCounts } from "@/features/atlantico/lib/client";
import { isAtlanticoCatalogConfigured } from "@/features/atlantico/lib/config";
import { atlanticoErrorResponse } from "@/features/atlantico/lib/errorResponse";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAtlanticoCatalogConfigured()) {
    return NextResponse.json(
      { error: "Atlantico API is not configured", code: "not_configured" },
      { status: 503 }
    );
  }

  const locale = new URL(request.url).searchParams.get("locale") || "en";

  try {
    const classifications = await listAtlanticoClassificationsWithCounts(locale);
    return NextResponse.json({ classifications });
  } catch (error) {
    return atlanticoErrorResponse(error);
  }
}
