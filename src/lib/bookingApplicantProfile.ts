import type { E164Number, CountryCode } from "libphonenumber-js";

export const BOOKING_APPLICANT_STORAGE_KEY = "tenerifly-booking-applicant";

export type BookingApplicantProfile = {
  fullName: string;
  email: string;
  phone: E164Number;
  phoneCountry: CountryCode;
};

export function readBookingApplicantProfile(
  storage: Pick<Storage, "getItem"> = window.localStorage
): BookingApplicantProfile | null {
  try {
    const raw = storage.getItem(BOOKING_APPLICANT_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<BookingApplicantProfile>;
    if (
      typeof value.fullName !== "string" ||
      typeof value.email !== "string" ||
      typeof value.phone !== "string" ||
      typeof value.phoneCountry !== "string"
    ) {
      return null;
    }
    return {
      fullName: value.fullName,
      email: value.email,
      phone: value.phone as E164Number,
      phoneCountry: value.phoneCountry as CountryCode,
    };
  } catch {
    return null;
  }
}

export function saveBookingApplicantProfile(
  profile: BookingApplicantProfile,
  storage: Pick<Storage, "setItem"> = window.localStorage
): void {
  try {
    storage.setItem(BOOKING_APPLICANT_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Blocked or private storage must not block the booking request.
  }
}
