"use client";

import React, { useEffect, useState } from "react";
import {
  Modal,
  Text,
  Button,
  Stack,
  Group,
  Textarea,
  TextInput,
  Box,
  Alert,
  ActionIcon,
  SimpleGrid,
} from "@mantine/core";
import { DatePickerInput, DatesProvider } from "@mantine/dates";
import type { DatesRangeValue } from "@mantine/dates";
import "@mantine/dates/styles.css";
import { useMediaQuery } from "@mantine/hooks";
import { IconSend, IconCalendar, IconCheck, IconX } from "@tabler/icons-react";
import type { Locale } from "@/types/locale";
import { dayjsLocale, getDateValueFormat } from "@/lib/dateLocale";
import { PhoneNumberInput, isPhoneNumberValid } from "@/features/booking/components/PhoneNumberInput";
import type { BookingRequestItem, Country } from "@/features/booking/types";
import type { E164Number } from "libphonenumber-js";
import { gtagReportConversion } from "@/lib/gtag";
import { captureUtm } from "@/lib/utm";
import { stayDateFromPicker } from "@/features/booking/lib/bitrix24Lead";
import { getApartmentBookingCopy } from "@/features/booking/lib/apartmentBookingCopy";
import { bookingTranslations, contactTranslations, EXCURSION_COPY } from "@/features/booking/lib/simpleBookingCopy";
import { readBookingApplicantProfile, saveBookingApplicantProfile } from "@/features/booking/lib/bookingApplicantProfile";
import { SELECT_COUNTRY_FIRST } from "@/features/booking/lib/simpleBookingCopy";
import { BookingItemSummary } from "./BookingItemSummary";

interface SimpleBookingPopupProps {
  opened: boolean;
  onClose: () => void;
  item: BookingRequestItem;
  mode?: "contact" | "booking";
  /** Apartment, car, or packaged author-tour request. */
  variant?: "default" | "apartment" | "car" | "package" | "excursion";
  /** Current locale for translations. Defaults to "en" if not provided. */
  currentLocale?: Locale;
}

export function SimpleBookingPopup({
  opened,
  onClose,
  item,
  mode = "contact",
  variant = "default",
  currentLocale = "en",
}: SimpleBookingPopupProps) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [comments, setComments] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<Country | undefined>("ES");
  const [phone, setPhone] = useState<E164Number | undefined>();
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    if (opened) {
      setSendError(null);
      setShowSuccess(false);
      const profile = readBookingApplicantProfile();
      setFullName(profile?.fullName ?? "");
      setEmail(profile?.email ?? "");
      setPhoneCountry(profile?.phoneCountry ?? "ES");
      setPhone(profile?.phone ?? undefined);
    }
  }, [opened]);

  // Select translations based on mode
  const translationBundle =
    mode === "contact" ? contactTranslations : bookingTranslations;

  // Use current locale; fallback to English if locale not in map
  const baseCopy = translationBundle[currentLocale] ?? translationBundle.en;
  const t =
    variant === "excursion"
      ? { ...baseCopy, ...EXCURSION_COPY[currentLocale] }
      : baseCopy;
  const apartmentCopy =
    variant === "apartment" || variant === "car" || variant === "package"
      ? getApartmentBookingCopy(currentLocale)
      : null;
  const modalTitle = apartmentCopy?.requestTitle ?? t.title;
  const modalSuccess = apartmentCopy?.success ?? t.success;
  const isWideDatePicker = useMediaQuery("(min-width: 520px)", false, {
    getInitialValueInEffect: false,
  });
  const selectCountryFirst =
    SELECT_COUNTRY_FIRST[currentLocale] ?? SELECT_COUNTRY_FIRST.en!;
  const handleSend = async () => {
    if (!isFormValid || isSending) return;

    setIsSending(true);
    setSendError(null);

    // Create email message with all booking details
    const emailMessage = `
Новая заявка на бронирование:

${item.name ? `Объект: ${item.name}` : ""}
${item.price ? `Цена: ${item.price}` : ""}

Контактная информация:
Имя: ${fullName}
Телефон: ${phone ?? ""}
Email: ${email}

${startDate || endDate ? "Даты:" : ""}
${startDate ? `Дата начала: ${startDate.toLocaleDateString()}` : ""}
${endDate ? `Дата окончания: ${endDate.toLocaleDateString()}` : ""}

${comments ? `Дополнительная информация: ${comments}` : ""}

---
Отправлено с сайта: ${process.env.NEXT_PUBLIC_DOMAIN || "tenerifejoy.com"}
        `.trim();

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email, // User's email as "from"
          contactEmail: item.contactEmail, // Property's contact email
          subject: `New Pre-Book request - ${item.name || "Personalized Request"}`,
          message: emailMessage,
          utm: captureUtm(window.location.search, [
            window.sessionStorage,
            window.localStorage,
          ]),
          locale: currentLocale,
          customerNote: comments.trim(),
          checkIn: stayDateFromPicker(startDate),
          checkOut: stayDateFromPicker(endDate),
          budget: item.price,
          district: item.district,
          site: process.env.NEXT_PUBLIC_DOMAIN || "tenerifejoy.com",
          pageUrl: window.location.href,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setShowSuccess(true);
        saveBookingApplicantProfile({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone as E164Number,
          phoneCountry: phoneCountry as Country,
        });
        setTimeout(() => {
          setShowSuccess(false);
          onClose();
          // Reset form
          setStartDate(null);
          setEndDate(null);
          setComments("");
          setFullName("");
          setPhone(undefined);
          setPhoneCountry("ES");
          setEmail("");
          gtagReportConversion();
        }, 2000);
      } else {
        console.error("Failed to send email:", data.error);
        const errMsg =
          typeof data.error === "string"
            ? data.error
            : data.error?.message ?? data.error?.error;
        const fallbackError =
          bookingTranslations[currentLocale]?.sendError ??
          bookingTranslations.en.sendError;
        setSendError(errMsg || fallbackError);
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setSendError(
        bookingTranslations[currentLocale]?.sendError ??
          bookingTranslations.en.sendError
      );
    } finally {
      setIsSending(false);
    }
  };

  // Email validation function
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const phoneIsValid = isPhoneNumberValid(phoneCountry, phone);

  const isFormValid =
    fullName &&
    phone &&
    phoneCountry &&
    email &&
    isValidEmail(email) &&
    phoneIsValid;

  const inputStyles = {
    input: {
      border: "1px solid #e2e8f0",
      borderRadius: "6px",
      fontSize: "14px",
      transition: "all 0.2s",
      "&:focus": { borderColor: "#3182ce", boxShadow: "0 0 0 3px rgba(49, 130, 206, 0.1)" },
    },
    label: { fontWeight: 500, color: "#4a5568", marginBottom: "4px" },
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={null}
      size="xl"
      centered
      withCloseButton={false}
      zIndex={1100}
      styles={{
        body: {
          padding: 0,
          display: "flex",
          flexDirection: "column",
          maxHeight: "min(94dvh, 920px)",
          overflow: "hidden",
        },
        content: {
          width: "min(880px, 95vw)",
          maxWidth: "min(880px, 95vw)",
          maxHeight: "min(94dvh, 920px)",
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.15)",
          border: "1px solid #e2e8f0",
        },
        inner: {
          padding: "max(0.25rem, env(safe-area-inset-top)) max(0.25rem, env(safe-area-inset-right)) max(0.25rem, env(safe-area-inset-bottom)) max(0.25rem, env(safe-area-inset-left))",
          alignItems: "center",
        },
      }}
    >
      <Box
        px={{ base: "xs", sm: "md" }}
        pt={{ base: 8, sm: "md" }}
        pb={{ base: 6, sm: "xs" }}
        style={{ flexShrink: 0, borderBottom: "1px solid #edf2f7" }}
      >
        <Group justify="space-between" align="center" wrap="nowrap">
          <Text size="lg" fw={700} c="#1a202c" className="text-base sm:text-lg">
            {modalTitle}
          </Text>
          <ActionIcon
            type="button"
            variant="subtle"
            color="gray"
            size={36}
            radius="xl"
            onClick={onClose}
            aria-label={t.close}
            title={t.close}
            className="shrink-0 bg-slate-100 hover:bg-slate-200"
          >
            <IconX size={18} stroke={2} />
          </ActionIcon>
        </Group>
        {apartmentCopy ? (
          <Text
            size="xs"
            c="dimmed"
            mt={4}
            style={{ lineHeight: 1.35 }}
            data-testid="apartment-booking-steps"
          >
            {apartmentCopy.steps}
          </Text>
        ) : null}
      </Box>

      {/* Success state */}
      {showSuccess ? (
        <Box p="xl" py="48px">
          <Stack align="center" gap="md">
            <IconCheck size={48} color="#22c55e" stroke={2.5} />
            <Text size="lg" fw={500} c="#166534" ta="center">
              {modalSuccess}
            </Text>
          </Stack>
        </Box>
      ) : (
        <>
          <Box
            px={{ base: "xs", sm: "md" }}
            pt={{ base: 6, sm: "sm" }}
            pb={{ base: 8, sm: "md" }}
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              WebkitOverflowScrolling: "touch",
            }}
            data-testid="simple-booking-scroll"
          >
            <div className="grid gap-3 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-8">
              <BookingItemSummary t={t} item={item} apartmentCopy={apartmentCopy} variant={variant} currentLocale={currentLocale} />

              <Stack gap="sm" className="gap-1.5 sm:gap-3">
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
                  <TextInput
                    label={t.fullName}
                    placeholder={t.fullName}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    withAsterisk
                    styles={inputStyles}
                  />
                  <TextInput
                    label={t.email}
                    placeholder={t.email}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    withAsterisk
                    error={email && !isValidEmail(email) ? t.emailError : undefined}
                    styles={inputStyles}
                  />
                </SimpleGrid>
                <PhoneNumberInput
                  label={t.phone}
                  required
                  country={phoneCountry}
                  value={phone}
                  onCountryChange={setPhoneCountry}
                  onChange={setPhone}
                  placeholder="612 345 678"
                  emptyCountryPlaceholder={selectCountryFirst}
                  error={
                    (phone || phoneCountry) && !phoneIsValid
                      ? t.phoneError
                      : undefined
                  }
                  styles={inputStyles}
                />
                <DatesProvider
                  settings={{
                    locale: dayjsLocale(currentLocale),
                    firstDayOfWeek: 1,
                    weekendDays: [0, 6],
                  }}
                >
                  <DatePickerInput
                    type="range"
                    label={t.selectDates}
                    placeholder={t.rentPeriodPlaceholder}
                    value={[startDate, endDate]}
                    onChange={(range: DatesRangeValue) => {
                      const [start, end] = range ?? [null, null];
                      setStartDate(start);
                      setEndDate(end);
                    }}
                    leftSection={<IconCalendar size={16} />}
                    clearable
                    allowSingleDateInRange
                    numberOfColumns={isWideDatePicker ? 2 : 1}
                    valueFormat={getDateValueFormat(currentLocale)}
                    minDate={new Date()}
                    maxDate={new Date(new Date().getFullYear() + 1, 11, 31)}
                    popoverProps={{ withinPortal: true, zIndex: 1200 }}
                    styles={inputStyles}
                  />
                </DatesProvider>
                <Textarea
                  label={t.comments}
                  placeholder={t.commentsPlaceholder}
                  value={comments}
                  onChange={(e) => setComments(e.currentTarget.value)}
                  minRows={2}
                  maxRows={3}
                  autosize
                  styles={{
                    ...inputStyles,
                    input: { ...inputStyles.input, resize: "none" },
                  }}
                />
                {sendError && (
                  <Alert color="red" variant="light">
                    {sendError}
                  </Alert>
                )}
              </Stack>
            </div>
          </Box>
          <Box
            px={{ base: "xs", sm: "md" }}
            py={{ base: 8, sm: "sm" }}
            style={{
              flexShrink: 0,
              borderTop: "1px solid #edf2f7",
              background: "#fff",
              paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
            }}
            data-testid="simple-booking-actions"
          >
            <Group justify="space-between" gap="xs">
              <Button
                variant="subtle"
                color="gray"
                onClick={onClose}
                className="hidden sm:flex"
              >
                {t.close}
              </Button>
              <Button
                type="button"
                className="test-book w-full sm:w-auto"
                leftSection={<IconSend size={16} />}
                onClick={handleSend}
                disabled={!isFormValid || isSending}
                loading={isSending}
              >
                {t.send}
              </Button>
            </Group>
          </Box>
        </>
      )}
    </Modal>
  );
}
