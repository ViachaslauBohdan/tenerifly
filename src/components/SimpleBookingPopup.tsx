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
import { useMediaQuery } from "@mantine/hooks";
import {
  IconSend,
  IconCalendar,
  IconCheck,
  IconMapPin,
  IconX,
} from "@tabler/icons-react";
import type { Locale } from "@/types/locale";
import { dayjsLocale, getDateValueFormat } from "@/lib/dateLocale";
import {
  PhoneNumberInput,
  isPhoneNumberValid,
  type Country,
} from "@/components/PhoneNumberInput";
import type { E164Number } from "libphonenumber-js";
import { gtagReportConversion } from "@/lib/gtag";
import { captureUtm } from "@/lib/utm";
import { stayDateFromPicker } from "@/lib/bitrix24Lead";
import { getApartmentBookingCopy } from "@/lib/apartmentBookingCopy";
import { getAuthorTourBundle } from "@/lib/authorTours";
import { readBookingApplicantProfile, saveBookingApplicantProfile } from "@/lib/bookingApplicantProfile";

const SELECT_COUNTRY_FIRST: Partial<Record<Locale, string>> = {
  en: "Select country first",
  ru: "Сначала выберите страну",
  ua: "Спочатку оберіть країну",
  pl: "Najpierw wybierz kraj",
  fr: "Choisissez d'abord le pays",
  de: "Zuerst Land wählen",
  es: "Seleccione el país primero",
};

interface SimpleBookingPopupProps {
  opened: boolean;
  onClose: () => void;
  item: {
    name: string;
    price?: string;
    currency?: string;
    contactEmail?: string;
    /** Town or area copied into the CRM district field when it is a real place. */
    district?: string;
    details?: string;
  };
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

  const contactTranslations = {
    en: {
      title: "Pre-Book",
      itemName: "Property",
      price: "Price",
      contactInfo: "Contact Information",
      fullName: "Full Name",
      phone: "Phone Number",
      email: "Email",
      selectDates: "Rent Period",
      rentPeriodPlaceholder: "Select start and end dates",
      comments: "Request Description",
      commentsPlaceholder: "Any special requests or additional information...",
      close: "Close",
      send: "Contact office",
      success:
        "Thanks for your contact request. Our Tenerife Joy team will analyze it and respond soon",
      emailError: "Please enter a valid email address",
      phoneError: "Please select a country and enter a valid phone number",
      premium: "Premium Service",
      instantResponse: "Instant Response",
      secureBooking: "Secure Booking",
      next: "Next",
      back: "Back",
      sendError: "Could not send your request. Please try again or contact us on WhatsApp.",
    },
  
    ru: {
      title: "Предварительное бронирование",
      itemName: "Объект",
      price: "Цена",
      contactInfo: "Контактная информация",
      fullName: "Полное имя",
      phone: "Номер телефона",
      email: "Email",
      selectDates: "Период аренды",
      rentPeriodPlaceholder: "Выберите даты заезда и выезда",
      comments: "Описание запроса",
      commentsPlaceholder: "Особые пожелания или дополнительная информация...",
      close: "Закрыть",
      send: "Связаться с офисом",
      success:
        "Спасибо за ваш запрос на связь. Наша команда Tenerife Joy проанализирует его и ответит в ближайшее время",
      emailError: "Пожалуйста, введите корректный email адрес",
      phoneError:
        "Пожалуйста, введите корректный номер телефона (минимум 10 цифр)",
      premium: "Премиум сервис",
      instantResponse: "Мгновенный ответ",
      secureBooking: "Безопасное бронирование",
      next: "Далее",
      back: "Назад",
    },
  
    pl: {
      title: "Przedwstępna rezerwacja",
      itemName: "Nieruchomość",
      price: "Cena",
      contactInfo: "Informacje kontaktowe",
      fullName: "Imię i nazwisko",
      phone: "Numer telefonu",
      email: "Email",
      selectDates: "Okres wynajmu",
      rentPeriodPlaceholder: "Wybierz daty rozpoczęcia i zakończenia",
      comments: "Opis żądania",
      commentsPlaceholder: "Specjalne życzenia lub dodatkowe informacje...",
      close: "Zamknij",
      send: "Kontakt z biurem",
      success:
        "Dziękujemy za Twoją prośbę o kontakt. Nasz zespół Tenerife Joy przeanalizuje ją i odpowie wkrótce",
      emailError: "Proszę wprowadzić poprawny adres email",
      phoneError:
        "Proszę wprowadzić poprawny numer telefonu (co najmniej 10 cyfr)",
      premium: "Usługa Premium",
      instantResponse: "Natychmiastowa odpowiedź",
      secureBooking: "Bezpieczna rezerwacja",
      next: "Dalej",
      back: "Wstecz",
    },
  
    fr: {
      title: "Pré-réserver",
      itemName: "Propriété",
      price: "Prix",
      contactInfo: "Informations de contact",
      fullName: "Nom complet",
      phone: "Numéro de téléphone",
      email: "Email",
      selectDates: "Période de location",
      rentPeriodPlaceholder: "Choisissez les dates d'arrivée et de départ",
      comments: "Description de la demande",
      commentsPlaceholder:
        "Demandes spéciales ou informations supplémentaires...",
      close: "Fermer",
      send: "Contacter le bureau",
      success:
        "Merci pour votre demande de contact. Notre équipe Tenerife Joy l'analysera et répondra bientôt",
      emailError: "Veuillez saisir une adresse email valide",
      phoneError:
        "Veuillez saisir un numéro de téléphone valide (au moins 10 chiffres)",
      premium: "Service Premium",
      instantResponse: "Réponse Instantanée",
      secureBooking: "Réservation Sécurisée",
      next: "Suivant",
      back: "Retour",
    },
  
    ua: {
      title: "Попереднє бронювання",
      itemName: "Об'єкт",
      price: "Ціна",
      contactInfo: "Контактна інформація",
      fullName: "Повне ім'я",
      phone: "Номер телефону",
      email: "Email",
      selectDates: "Період оренди",
      rentPeriodPlaceholder: "Оберіть дати заїзду та виїзду",
      comments: "Опис запиту",
      commentsPlaceholder: "Особливі побажання або додаткова інформація...",
      close: "Закрити",
      send: "Зв'язатися з офісом",
      success:
        "Дякуємо за ваш запит на зв'язок. Наша команда Tenerife Joy проаналізує його і відповість найближчим часом",
      emailError: "Будь ласка, введіть коректну email адресу",
      phoneError:
        "Будь ласка, введіть коректний номер телефону (мінімум 10 цифр)",
      premium: "Преміум сервіс",
      instantResponse: "Миттєва відповідь",
      secureBooking: "Безпечне бронювання",
      next: "Далі",
      back: "Назад",
    },
  
    de: {
      title: "Vorab-Buchung",
      itemName: "Objekt",
      price: "Preis",
      contactInfo: "Kontaktinformationen",
      fullName: "Vollständiger Name",
      phone: "Telefonnummer",
      email: "E-Mail",
      selectDates: "Mietzeitraum",
      rentPeriodPlaceholder: "Start- und Enddatum wählen",
      comments: "Anfragebeschreibung",
      commentsPlaceholder:
        "Besondere Wünsche oder zusätzliche Informationen...",
      close: "Schließen",
      send: "Büro kontaktieren",
      success:
        "Vielen Dank für Ihre Kontaktanfrage. Unser Tenerife Joy-Team wird sie analysieren und bald antworten",
      emailError: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
      phoneError:
        "Bitte geben Sie eine gültige Telefonnummer ein (mindestens 10 Ziffern)",
      premium: "Premium-Service",
      instantResponse: "Sofortige Antwort",
      secureBooking: "Sichere Buchung",
      next: "Weiter",
      back: "Zurück",
    },
  
    es: {
      title: "Reserva anticipada",
      itemName: "Propiedad",
      price: "Precio",
      contactInfo: "Información de contacto",
      fullName: "Nombre completo",
      phone: "Número de teléfono",
      email: "Email",
      selectDates: "Período de alquiler",
      rentPeriodPlaceholder: "Seleccione fechas de entrada y salida",
      comments: "Descripción de la solicitud",
      commentsPlaceholder: "Solicitudes especiales o información adicional...",
      close: "Cerrar",
      send: "Contactar con la oficina",
      success:
        "Gracias por su solicitud de contacto. Nuestro equipo Tenerife Joy la analizará y responderá pronto",
      emailError: "Por favor, introduzca una dirección de email válida",
      phoneError:
        "Por favor, introduzca un número de teléfono válido (mínimo 10 dígitos)",
      premium: "Servicio Premium",
      instantResponse: "Respuesta Instantánea",
      secureBooking: "Reserva Segura",
      next: "Siguiente",
      back: "Atrás",
    },
  };

  const EXCURSION_COPY: Record<
    Locale,
    {
      itemName: string;
      selectDates: string;
      rentPeriodPlaceholder: string;
    }
  > = {
    en: {
      itemName: "Excursion",
      selectDates: "Preferred date",
      rentPeriodPlaceholder: "Choose your preferred date",
    },
    ru: {
      itemName: "Экскурсия",
      selectDates: "Желаемые даты",
      rentPeriodPlaceholder: "Выберите удобные даты",
    },
    ua: {
      itemName: "Екскурсія",
      selectDates: "Бажані дати",
      rentPeriodPlaceholder: "Оберіть зручні дати",
    },
    pl: {
      itemName: "Wycieczka",
      selectDates: "Preferowany termin",
      rentPeriodPlaceholder: "Wybierz preferowany termin",
    },
    fr: {
      itemName: "Excursion",
      selectDates: "Dates souhaitées",
      rentPeriodPlaceholder: "Choisissez vos dates",
    },
    de: {
      itemName: "Ausflug",
      selectDates: "Wunschtermin",
      rentPeriodPlaceholder: "Wählen Sie Ihren Wunschtermin",
    },
    es: {
      itemName: "Excursión",
      selectDates: "Fechas preferidas",
      rentPeriodPlaceholder: "Elija las fechas que prefiera",
    },
  };

  const EXCURSION_PLACEHOLDERS: Record<
    Locale,
    { fullName: string; email: string; comments: string }
  > = {
    en: {
      fullName: "e.g. Alex Smith",
      email: "name@email.com",
      comments: "Number of guests, pickup hotel, special requests",
    },
    ru: {
      fullName: "Например: Алексей Иванов",
      email: "name@email.com",
      comments: "Количество гостей, отель для встречи, пожелания",
    },
    ua: {
      fullName: "Наприклад: Олексій Іванов",
      email: "name@email.com",
      comments: "Кількість гостей, готель для зустрічі, побажання",
    },
    pl: {
      fullName: "np. Jan Kowalski",
      email: "name@email.com",
      comments: "Liczba osób, hotel odbioru, specjalne życzenia",
    },
    fr: {
      fullName: "Ex. Jean Dupont",
      email: "name@email.com",
      comments: "Nombre de participants, hôtel, demandes spéciales",
    },
    de: {
      fullName: "z. B. Max Müller",
      email: "name@email.com",
      comments: "Teilnehmerzahl, Hotel für Abholung, besondere Wünsche",
    },
    es: {
      fullName: "Ej. Alex García",
      email: "name@email.com",
      comments: "Número de personas, hotel de recogida, peticiones",
    },
  };

  const bookingTranslations = {
    en: {
      title: "Pre-book",
      itemName: "Property",
      price: "Price",
      contactInfo: "Contact Information",
      fullName: "Full Name",
      phone: "Phone Number",
      email: "Email",
      selectDates: "Rent Period",
      rentPeriodPlaceholder: "Select start and end dates",
      comments: "Request Description",
      commentsPlaceholder: "Any special requests or additional information...",
      close: "Close",
      send: "Pre-book",
      success:
        "Thanks for your pre-booking request. Our Tenerife Joy team will analyze it and respond soon",
      emailError: "Please enter a valid email address",
      phoneError: "Please select a country and enter a valid phone number",
      premium: "Premium Service",
      instantResponse: "Instant Response",
      secureBooking: "Secure Booking",
      next: "Next",
      back: "Back",
      sendError: "Could not send your request. Please try again or contact us on WhatsApp.",
    },
  
    ru: {
      title: "Предварительное бронирование",
      itemName: "Объект",
      price: "Цена",
      contactInfo: "Контактная информация",
      fullName: "Полное имя",
      phone: "Номер телефона",
      email: "Email",
      selectDates: "Период аренды",
      rentPeriodPlaceholder: "Выберите даты заезда и выезда",
      comments: "Описание запроса",
      commentsPlaceholder: "Особые пожелания или дополнительная информация...",
      close: "Закрыть",
      send: "Забронировать",
      success:
        "Спасибо за ваш запрос на предварительное бронирование. Наша команда Tenerife Joy проанализирует его и ответит в ближайшее время",
      emailError: "Пожалуйста, введите корректный email адрес",
      phoneError:
        "Пожалуйста, введите корректный номер телефона (минимум 10 цифр)",
      premium: "Премиум сервис",
      instantResponse: "Мгновенный ответ",
      secureBooking: "Безопасное бронирование",
      next: "Далее",
      back: "Назад",
    },
  
    pl: {
      title: "Przedwstępna rezerwacja",
      itemName: "Nieruchomość",
      price: "Cena",
      contactInfo: "Informacje kontaktowe",
      fullName: "Imię i nazwisko",
      phone: "Numer telefonu",
      email: "Email",
      selectDates: "Okres wynajmu",
      rentPeriodPlaceholder: "Wybierz daty rozpoczęcia i zakończenia",
      comments: "Opis żądania",
      commentsPlaceholder: "Specjalne życzenia lub dodatkowe informacje...",
      close: "Zamknij",
      send: "Rezerwuj",
      success:
        "Dziękujemy za Twoją prośbę o przedвstępną rezerwację. Nasz zespół Tenerife Joy przeanalizuje ją i odpowie wkrótce",
      emailError: "Proszę wprowadzić poprawny adres email",
      phoneError:
        "Proszę wprowadzić poprawny numer telefonu (co najmniej 10 cyfr)",
      premium: "Usługa Premium",
      instantResponse: "Natychmiastowa odpowiedź",
      secureBooking: "Bezpieczna rezerwacja",
      next: "Dalej",
      back: "Wstecz",
    },
  
    fr: {
      title: "Pré-réserver",
      itemName: "Propriété",
      price: "Prix",
      contactInfo: "Informations de contact",
      fullName: "Nom complet",
      phone: "Numéro de téléphone",
      email: "Email",
      selectDates: "Période de location",
      rentPeriodPlaceholder: "Choisissez les dates d'arrivée et de départ",
      comments: "Description de la demande",
      commentsPlaceholder:
        "Demandes spéciales ou informations supplémentaires...",
      close: "Fermer",
      send: "Réserver",
      success:
        "Merci pour votre demande de pré-réservation. Notre équipe Tenerife Joy l'analysera et répondra bientôt",
      emailError: "Veuillez saisir une adresse email valide",
      phoneError:
        "Veuillez saisir un numéro de téléphone valide (au moins 10 chiffres)",
      premium: "Service Premium",
      instantResponse: "Réponse Instantanée",
      secureBooking: "Réservation Sécurisée",
      next: "Suivant",
      back: "Retour",
    },
  
    ua: {
      title: "Попереднє бронювання",
      itemName: "Об'єкт",
      price: "Ціна",
      contactInfo: "Контактна інформація",
      fullName: "Повне ім'я",
      phone: "Номер телефону",
      email: "Email",
      selectDates: "Період оренди",
      rentPeriodPlaceholder: "Оберіть дати заїзду та виїзду",
      comments: "Опис запиту",
      commentsPlaceholder: "Особливі побажання або додаткова інформація...",
      close: "Закрити",
      send: "Забронювати",
      success:
        "Дякуємо за ваш запит на попереднє бронювання. Наша команда Tenerife Joy проаналізує його і відповість найближчим часом",
      emailError: "Будь ласка, введіть коректну email адресу",
      phoneError:
        "Будь ласка, введіть коректний номер телефону (мінімум 10 цифр)",
      premium: "Преміум сервіс",
      instantResponse: "Миттєва відповідь",
      secureBooking: "Безпечне бронювання",
      next: "Далі",
      back: "Назад",
    },
  
    de: {
      title: "Vorab-Buchung",
      itemName: "Objekt",
      price: "Preis",
      contactInfo: "Kontaktinformationen",
      fullName: "Vollständiger Name",
      phone: "Telefonnummer",
      email: "E-Mail",
      selectDates: "Mietzeitraum",
      rentPeriodPlaceholder: "Start- und Enddatum wählen",
      comments: "Anfragebeschreibung",
      commentsPlaceholder:
        "Besondere Wünsche oder zusätzliche Informationen...",
      close: "Schließen",
      send: "Buchen",
      success:
        "Vielen Dank für Ihre Vorab-Buchungsanfrage. Unser Tenerife Joy-Team wird sie analysieren und bald antworten",
      emailError: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
      phoneError:
        "Bitte geben Sie eine gültige Telefonnummer ein (mindestens 10 Ziffern)",
      premium: "Premium-Service",
      instantResponse: "Sofortige Antwort",
      secureBooking: "Sichere Buchung",
      next: "Weiter",
      back: "Zurück",
    },
  
    es: {
      title: "Reserva anticipada",
      itemName: "Propiedad",
      price: "Precio",
      contactInfo: "Información de contacto",
      fullName: "Nombre completo",
      phone: "Número de teléfono",
      email: "Email",
      selectDates: "Período de alquiler",
      rentPeriodPlaceholder: "Seleccione fechas de entrada y salida",
      comments: "Descripción de la solicitud",
      commentsPlaceholder: "Solicitudes especiales o información adicional...",
      close: "Cerrar",
      send: "Reservar",
      success:
        "Gracias por su solicitud de reserva anticipada. Nuestro equipo Tenerife Joy la analizará y responderá pronto",
      emailError: "Por favor, introduzca una dirección de email válida",
      phoneError:
        "Por favor, introduzca un número de teléfono válido (mínimo 10 dígitos)",
      premium: "Servicio Premium",
      instantResponse: "Respuesta Instantánea",
      secureBooking: "Reserva Segura",
      next: "Siguiente",
      back: "Atrás",
    },
  };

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
  const packageNote =
    variant === "package"
      ? getAuthorTourBundle(currentLocale).ui.priceNote
      : null;
  const modalTitle = apartmentCopy?.requestTitle ?? t.title;
  const modalSuccess = apartmentCopy?.success ?? t.success;
  const isWideDatePicker = useMediaQuery("(min-width: 520px)", false, {
    getInitialValueInEffect: false,
  });
  const selectCountryFirst =
    SELECT_COUNTRY_FIRST[currentLocale] ?? SELECT_COUNTRY_FIRST.en!;
  const excursionPlaceholders =
    variant === "excursion"
      ? EXCURSION_PLACEHOLDERS[currentLocale]
      : null;

  const handleSend = async () => {
    if (!isFormValid) return;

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
        }),
      });

      const data = await res.json();

      if (data.success) {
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
        setSendError(errMsg || bookingTranslations.en.sendError);
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setSendError(bookingTranslations.en.sendError);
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

  const displayedPrice = item.price
    ? variant === "package" || item.price.startsWith("≈")
      ? item.price
      : `≈ ${item.price}`
    : null;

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
