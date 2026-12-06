"use client";

import { getApartmentBookingCopy } from "@/features/booking/lib/apartmentBookingCopy";
import { IconBrandTelegram, IconBrandWhatsapp } from "@tabler/icons-react";
import { managerContactButtonClass, managerTelegramIconClass, managerWhatsappIconClass, priceRequestButtonClass } from "@/features/booking/components/requestActionButton";
import type { CarData } from "@/features/cars/types";
import type { Locale } from "@/types/locale";

interface CarActionButtonsProps {
  car: CarData;
  onOpenBookingModal: () => void;
  onOpenManagerContact: () => void;
  locale: Locale;
}

export function CarActionButtons({
  car,
  onOpenBookingModal,
  onOpenManagerContact,
  locale,
}: CarActionButtonsProps) {
  const requestCopy = getApartmentBookingCopy(locale);

  if (car.car_status !== "available") return null;

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={onOpenBookingModal}
        className={priceRequestButtonClass}
      >
        {requestCopy.checkPrice}
      </button>
      <button
        type="button"
        onClick={onOpenManagerContact}
        className={managerContactButtonClass}
      >
        <IconBrandWhatsapp className={managerWhatsappIconClass} stroke={2} />
        <IconBrandTelegram className={managerTelegramIconClass} stroke={2} />
        {requestCopy.contactManager}
      </button>
    </div>
  );
}
