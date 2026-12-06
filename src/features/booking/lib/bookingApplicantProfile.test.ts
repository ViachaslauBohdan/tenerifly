import { describe, expect, it } from "vitest";
import type { CountryCode, E164Number } from "libphonenumber-js";
import {
  BOOKING_APPLICANT_STORAGE_KEY,
  readBookingApplicantProfile,
  saveBookingApplicantProfile,
} from "./bookingApplicantProfile";

describe("booking applicant profile", () => {
  it("saves and restores a complete profile", () => {
    const values = new Map<string, string>();
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    };

    saveBookingApplicantProfile(
      {
        fullName: "Alex Smith",
        email: "alex@example.com",
        phone: "+34612345678" as E164Number,
        phoneCountry: "ES" as CountryCode,
      },
      storage
    );

    expect(values.has(BOOKING_APPLICANT_STORAGE_KEY)).toBe(true);
    expect(readBookingApplicantProfile(storage)).toEqual({
      fullName: "Alex Smith",
      email: "alex@example.com",
      phone: "+34612345678",
      phoneCountry: "ES",
    });
  });

  it("ignores invalid or incomplete cache data", () => {
    const storage = {
      getItem: () => JSON.stringify({ fullName: "Alex" }),
    };
    expect(readBookingApplicantProfile(storage)).toBeNull();
  });

  it("ignores malformed JSON", () => {
    const storage = {
      getItem: () => "{broken",
    };
    expect(readBookingApplicantProfile(storage)).toBeNull();
  });
});
