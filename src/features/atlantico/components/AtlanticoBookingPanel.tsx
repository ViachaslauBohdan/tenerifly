"use client";

import { useEffect, useState } from "react";
import { PhoneNumberInput, isPhoneNumberValid } from "@/features/booking/components/PhoneNumberInput";
import type { Country } from "@/features/booking/types";
import { getAtlanticoUiCopy } from "@/features/atlantico/lib/atlanticoCopy";
import { useAtlanticoAvailability } from "@/features/atlantico/hooks/useAtlanticoAvailability";
import { toAtlanticoLanguage } from "@/features/atlantico/lib/language";
import { estimateBookingTotal } from "@/features/atlantico/lib/prices";
import { submitPaymentForm } from "@/features/atlantico/lib/paymentForm";
import { isValidEmail } from "@/features/atlantico/lib/parse";
import { gtagReportConversion } from "@/lib/gtag";
import { captureUtm } from "@/lib/utm";
import { formatTileAmount } from "@/components/TilePriceBadge";
import type {
  AtlanticoEventDetails,
  AtlanticoPaymentForm,
  ParsedPrices,
} from "@/features/atlantico/types";
import type { Locale } from "@/types/locale";
import type { E164Number } from "libphonenumber-js";
import { GuestStepper } from "./GuestStepper";

type AtlanticoBookingPanelProps = {
  tourCode: string;
  tourName: string;
  events: AtlanticoEventDetails[];
  locale: Locale | string;
  allowChildren?: boolean;
  allowInfants?: boolean;
  onPricesChange?: (prices: ParsedPrices | null) => void;
};

export function AtlanticoBookingPanel({
  tourCode,
  tourName,
  events,
  locale,
  allowChildren = true,
  allowInfants = true,
  onPricesChange,
}: AtlanticoBookingPanelProps) {
  const copy = getAtlanticoUiCopy(locale);
  const [eventCode, setEventCode] = useState(events[0]?.code || events[0]?.id || "");
  const [adults, setAdults] = useState(2);
  const [childs, setChilds] = useState(0);
  const [infants, setInfants] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<Country | undefined>("ES");
  const [phone, setPhone] = useState<E164Number | undefined>();
  const [notes, setNotes] = useState("");
  const [hotel, setHotel] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);

  const selectedEvent = events.find(
    (event) => event.code === eventCode || event.id === eventCode
  );

  const {
    dates,
    tourDate,
    setTourDate,
    sesTime,
    setSesTime,
    sessions,
    prices,
    loadingAvailability,
  } = useAtlanticoAvailability({
    eventCode,
    selectedEvent,
    locale,
    errorMessage: copy.errorGeneric,
    setError,
  });

  const effectiveChilds = allowChildren ? childs : 0;
  const effectiveInfants = allowInfants ? infants : 0;

  useEffect(() => {
    onPricesChange?.(prices);
  }, [prices, onPricesChange]);

  const total = estimateBookingTotal(prices, adults, effectiveChilds, effectiveInfants);
  const phoneValid = isPhoneNumberValid(phoneCountry, phone);
  const guestsOk = adults + effectiveChilds + effectiveInfants >= 1;
  const fieldErrors = {
    event: eventCode ? undefined : copy.selectOption,
    date: tourDate ? undefined : copy.selectDate,
    guests: guestsOk ? undefined : copy.atLeastOneGuest,
    name: name.trim() ? undefined : copy.nameError,
    email: isValidEmail(email) ? undefined : copy.emailError,
    phone: phoneValid ? undefined : copy.phoneError,
  };
  const isValid = Object.values(fieldErrors).every((message) => !message);

  const handleSubmit = async () => {
    setAttempted(true);
    if (submitting || !isValid) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/atlantico/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          t_id: eventCode,
          t_group: tourCode,
          language: toAtlanticoLanguage(locale),
          tourDate,
          sesTime: sesTime || "00:00",
          adults,
          childs: effectiveChilds,
          infants: effectiveInfants,
          name: name.trim(),
          email: email.trim(),
          phone,
          hotel: hotel.trim() || undefined,
          Notes: notes.trim() || undefined,
          tourName,
          optionName: selectedEvent?.name || undefined,
          locale,
          pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
          utm:
            typeof window !== "undefined"
              ? captureUtm(window.location.search ?? "", [
                  window.sessionStorage,
                  window.localStorage,
                ])
              : undefined,
          total: total ?? undefined,
        }),
      });
      const data = (await res.json()) as {
        paymentUrl?: string;
        paymentForm?: AtlanticoPaymentForm;
        error?: string;
      };
      if (!res.ok || (!data.paymentUrl && !data.paymentForm)) {
        throw new Error(data.error || copy.errorGeneric);
      }
      gtagReportConversion();
      if (data.paymentUrl) {
        window.location.assign(data.paymentUrl);
        return;
      }
      if (data.paymentForm) submitPaymentForm(data.paymentForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  if (events.length === 0) {
    return (
      <p className="text-sm text-gray-500">{copy.noAvailability}</p>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <p className="text-xs font-medium uppercase tracking-wide text-blue-700">
        {copy.partnerPowered}
      </p>

      {events.length > 1 ? (
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-gray-700">{copy.option}</span>
          <select
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            value={eventCode}
            onChange={(event) => setEventCode(event.target.value)}
            aria-invalid={attempted && Boolean(fieldErrors.event)}
          >
            {events.map((item) => (
              <option key={item.code || item.id} value={item.code || item.id}>
                {item.name}
              </option>
            ))}
          </select>
          {attempted && fieldErrors.event ? (
            <span className="mt-1 block text-sm text-red-600">{fieldErrors.event}</span>
          ) : null}
        </label>
      ) : (
        <p className="text-sm text-gray-600">{selectedEvent?.name}</p>
      )}

      {loadingAvailability ? (
        <p className="text-sm text-gray-500">{copy.loadingAvailability}</p>
      ) : dates.length === 0 ? (
        <p className="text-sm text-gray-500">{copy.noAvailability}</p>
      ) : (
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-gray-700">{copy.date}</span>
          <select
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            value={tourDate}
            onChange={(event) => setTourDate(event.target.value)}
            aria-invalid={attempted && Boolean(fieldErrors.date)}
          >
            {dates.map((iso) => (
              <option key={iso} value={iso}>
                {iso}
              </option>
            ))}
          </select>
          {attempted && fieldErrors.date ? (
            <span className="mt-1 block text-sm text-red-600">{fieldErrors.date}</span>
          ) : null}
        </label>
      )}
      {attempted && !loadingAvailability && dates.length === 0 && fieldErrors.date ? (
        <p className="text-sm text-red-600">{fieldErrors.date}</p>
      ) : null}

      {sessions.length > 0 ? (
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-gray-700">{copy.session}</span>
          <select
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            value={sesTime}
            onChange={(event) => setSesTime(event.target.value)}
          >
            {sessions.map((session) => (
              <option key={`${session.sessionId}-${session.time}`} value={session.time}>
                {session.time}
              </option>
            ))}
          </select>
        </label>
      ) : tourDate ? (
        <div className="space-y-1 text-sm">
          {sesTime && sesTime !== "00:00" ? (
            <p className="font-medium text-gray-700">
              {copy.session}: <span className="text-blue-700">{sesTime}</span>
            </p>
          ) : null}
          <p className="text-xs text-gray-500">{copy.noSession}</p>
        </div>
      ) : null}

      <div className="space-y-2">
        <GuestStepper label={copy.adults} value={adults} onChange={setAdults} />
        {allowChildren ? (
          <GuestStepper label={copy.children} value={childs} onChange={setChilds} />
        ) : (
          <p className="text-xs text-gray-500">
            {copy.children}: {copy.notAllowed}
          </p>
        )}
        {allowInfants ? (
          <GuestStepper label={copy.infants} value={infants} onChange={setInfants} />
        ) : (
          <p className="text-xs text-gray-500">
            {copy.infants}: {copy.notAllowed}
          </p>
        )}
        {attempted && fieldErrors.guests ? (
          <p className="text-sm text-red-600">{fieldErrors.guests}</p>
        ) : null}
      </div>

      {prices?.kind === "perPerson" ? (
        <p className="text-sm text-gray-600">
          {copy.adults} €{formatTileAmount(prices.adult, locale as Locale)}
          {allowChildren ? (
            <>
              {" "}
              · {copy.children} €{formatTileAmount(prices.child, locale as Locale)}
            </>
          ) : null}
        </p>
      ) : null}

      {total != null ? (
        <p className="text-lg font-semibold text-blue-700">
          {copy.total}: €{formatTileAmount(total, locale as Locale)}
        </p>
      ) : null}

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-gray-700">{copy.fullName}</span>
        <input
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          aria-invalid={attempted && Boolean(fieldErrors.name)}
        />
        {attempted && fieldErrors.name ? (
          <span className="mt-1 block text-sm text-red-600">{fieldErrors.name}</span>
        ) : null}
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-gray-700">{copy.email}</span>
        <input
          type="email"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          aria-invalid={attempted && Boolean(fieldErrors.email)}
        />
        {attempted && fieldErrors.email ? (
          <span className="mt-1 block text-sm text-red-600">{fieldErrors.email}</span>
        ) : null}
      </label>

      <PhoneNumberInput
        label={copy.phone}
        required
        country={phoneCountry}
        value={phone}
        onCountryChange={setPhoneCountry}
        onChange={setPhone}
        error={attempted && fieldErrors.phone ? fieldErrors.phone : undefined}
      />

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-gray-700">{copy.hotel}</span>
        <input
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          value={hotel}
          onChange={(event) => setHotel(event.target.value)}
          placeholder={copy.hotelPlaceholder}
        />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-gray-700">{copy.notes}</span>
        <textarea
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          rows={3}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder={copy.notesPlaceholder}
        />
      </label>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {submitting ? copy.processing : copy.bookNow}
      </button>
    </form>
  );
}
