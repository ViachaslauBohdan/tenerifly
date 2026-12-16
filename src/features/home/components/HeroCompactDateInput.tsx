"use client";

import type { Locale } from "@/types/locale";

const compactInputClass =
  "w-full min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left text-base font-semibold leading-snug text-gray-900 shadow-none outline-none focus:ring-0 compact-date-input";

type HeroCompactDateInputProps = {
  value: string;
  onChange: (iso: string) => void;
  locale: Locale;
  min?: string;
  "aria-label": string;
};

/**
 * Native date input keeps @mantine/dates (~51 KB) and dayjs locales out of the
 * home page initial JS bundle while using the platform's own mobile picker.
 */
export function HeroCompactDateInput({
  value,
  onChange,
  min,
  "aria-label": ariaLabel,
}: HeroCompactDateInputProps) {
  return (
    <input
      type="date"
      value={value}
      min={min}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
      className={compactInputClass}
    />
  );
}
