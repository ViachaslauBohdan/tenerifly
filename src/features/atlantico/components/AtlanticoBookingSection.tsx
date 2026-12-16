"use client";

import { AtlanticoBookingPanel } from "./AtlanticoBookingPanel";
import { AtlanticoIframeBooking } from "./AtlanticoIframeBooking";
import { getAtlanticoBookingChannel } from "@/features/atlantico/lib/bookingMode";
import type {
  AtlanticoEventDetails,
  ParsedPrices,
} from "@/features/atlantico/types";
import type { Locale } from "@/types/locale";

type AtlanticoBookingSectionProps = {
  tourCode: string;
  tourName: string;
  events: AtlanticoEventDetails[];
  locale: Locale | string;
  allowChildren?: boolean;
  allowInfants?: boolean;
  onPricesChange?: (prices: ParsedPrices | null) => void;
};

export function AtlanticoBookingSection({
  tourCode,
  tourName,
  events,
  locale,
  allowChildren = true,
  allowInfants = true,
  onPricesChange,
}: AtlanticoBookingSectionProps) {
  const channel = getAtlanticoBookingChannel();

  if (channel === "api") {
    return (
      <AtlanticoBookingPanel
        tourCode={tourCode}
        tourName={tourName}
        events={events}
        locale={locale}
        allowChildren={allowChildren}
        allowInfants={allowInfants}
        onPricesChange={onPricesChange}
      />
    );
  }

  return <AtlanticoIframeBooking locale={locale} />;
}
