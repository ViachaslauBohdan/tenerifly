import type { CountryCode, E164Number } from "libphonenumber-js";
import type { UtmParams } from "@/lib/utm";

export type Country = CountryCode;

export type InputStyles = {
  input?: React.CSSProperties;
  label?: React.CSSProperties;
};

export type CountrySelectMeta = {
  value: Country;
  label: string;
  name: string;
  dial: string;
};

export type ApartmentBookingCopy = {
  checkPrice: string;
  contactManager: string;
  chooseChannel: string;
  whatsapp: string;
  telegram: string;
  requestTitle: string;
  steps: string;
  priceDisclaimer: string;
  success: string;
};

export type Bitrix24LeadInput = {
  email?: string;
  subject?: string;
  message?: string;
  contactEmail?: string;
  utm?: UtmParams;
  locale?: string;
  customerNote?: string;
  checkIn?: string;
  checkOut?: string;
  /** Price text the visitor saw, written into the comment as «Бюджет». */
  budget?: string;
  /** Town or area for the Bitrix field «Район». Omitted when unknown. */
  district?: string;
  /** Site host shown next to the source, for example tenerifejoy.com. */
  site?: string;
  /** Full page URL where the request was submitted. */
  pageUrl?: string;
};

export type BookingApplicantProfile = {
  fullName: string;
  email: string;
  phone: E164Number;
  phoneCountry: CountryCode;
};

/** The catalog item a booking or contact request is about. */
export interface BookingRequestItem {
  name: string;
  price?: string;
  currency?: string;
  contactEmail?: string;
  /** Town or area copied into the CRM district field when it is a real place. */
  district?: string;
  details?: string;
}
