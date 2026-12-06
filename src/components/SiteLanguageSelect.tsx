"use client";

import { ChevronDown, Languages } from "lucide-react";
import { localeDisplayCode, LOCALES } from "@/lib/locale";
import type { Locale } from "@/types/locale";

interface SiteLanguageSelectProps {
  language: Locale;
  onLanguageChange: (language: Locale) => void;
  label: string;
}

/** Compact native locale <select> used in the site header. */
export function SiteLanguageSelect({
  language,
  onLanguageChange,
  label,
}: SiteLanguageSelectProps) {
  return (
  <div
    className="relative shrink-0 [color-scheme:dark]"
    title={LOCALES.find((l) => l.code === language)?.name}
  >
    <div className="flex h-9 items-stretch overflow-hidden rounded-full border border-white/20 bg-black/25 shadow-sm backdrop-blur-md">
      <span
        className="flex items-center border-r border-white/10 bg-white/[0.06] px-2 text-white/70"
        aria-hidden
      >
        <Languages className="h-4 w-4" />
      </span>
      <div className="relative min-w-[3.15rem]">
        <select
          value={language}
          onChange={(e) =>
            onLanguageChange(e.target.value as Locale)
          }
          aria-label={label}
          className="h-full w-full min-w-[3.15rem] cursor-pointer appearance-none bg-transparent py-0 pl-2 pr-7 text-sm font-semibold uppercase tracking-wide text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/25"
        >
          {LOCALES.map((lang) => (
            <option
              key={lang.code}
              value={lang.code}
              className="bg-slate-900 text-white"
            >
              {`${lang.flag} ${localeDisplayCode(lang.code)}`}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-1.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
        />
      </div>
    </div>
  </div>
  );
}
