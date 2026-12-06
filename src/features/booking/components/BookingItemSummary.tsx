"use client";

import { Text, Group, Box } from "@mantine/core";
import { IconMapPin } from "@tabler/icons-react";
import type { Locale } from "@/types/locale";
import type { BookingRequestItem } from "@/features/booking/types";
import { getAuthorTourBundle } from "@/features/author-tours/lib/authorTours";

interface BookingItemSummaryProps {
  t: { itemName: string };
  item: BookingRequestItem;
  apartmentCopy: { priceDisclaimer: string } | null;
  variant: "default" | "apartment" | "car" | "package" | "excursion";
  currentLocale: Locale;
}

export function BookingItemSummary({
  t,
  item,
  apartmentCopy,
  variant,
  currentLocale,
}: BookingItemSummaryProps) {
  const packageNote =
    variant === "package"
      ? getAuthorTourBundle(currentLocale).ui.priceNote
      : null;
  const displayedPrice = item.price
    ? variant === "package" || item.price.startsWith("≈")
      ? item.price
      : `≈ ${item.price}`
    : null;

  return (
    <Box
      px={{ base: "xs", sm: "lg" }}
      py={{ base: 8, sm: "lg" }}
      className="rounded-lg bg-slate-50"
      data-testid="booking-item-summary"
    >
      <Group gap="xs" align="center" mb={{ base: 4, sm: "sm" }}>
        <IconMapPin size={15} color="#3182ce" />
        <Text size="xs" fw={700} tt="uppercase" c="dimmed">
          {t.itemName}
        </Text>
      </Group>
      <Text size="xl" fw={700} c="#172554" lh={1.15} className="text-base sm:text-xl">
        {item.name}
      </Text>
      {item.details ? (
        <Text size="xs" c="dimmed" mt={4}>
          {item.details}
        </Text>
      ) : null}
      {displayedPrice ? (
        <Text size="lg" fw={700} c="blue.7" mt={{ base: 4, sm: "md" }} className="text-sm sm:text-lg">
          {displayedPrice}
        </Text>
      ) : null}
      {packageNote ? (
        <Text size="xs" c="dimmed" mt={4} style={{ lineHeight: 1.35 }} className="hidden sm:block">
          {packageNote}
        </Text>
      ) : apartmentCopy && item.price ? (
        <Text size="xs" c="dimmed" mt={4} style={{ lineHeight: 1.35 }} className="hidden sm:block">
          {apartmentCopy.priceDisclaimer}
        </Text>
      ) : null}
    </Box>
  );
}
