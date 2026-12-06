"use client";

import { useState } from "react";
import { localeDisplayCode, LOCALES } from "@/lib/locale";
import type { Locale } from "@/types/locale";

interface BlogLanguageSwitcherProps {
  language: Locale;
  selectLanguageLabel: string;
  onSelectLocale: (locale: Locale) => void;
}

/** Locale dropdown for the blog list page; closes on selection or outside click. */
export function BlogLanguageSwitcher({
  language,
  selectLanguageLabel,
  onSelectLocale,
}: BlogLanguageSwitcherProps) {
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const currentLanguage = LOCALES.find((lang) => lang.code === language);

  const handleSelect = (locale: Locale) => {
    onSelectLocale(locale);
    setIsLanguageDropdownOpen(false);
  };

  return (
    <>
        <div className="relative">
          <button
            onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          >
            <span className="text-xl">{currentLanguage?.flag}</span>
            <span className="font-medium text-gray-700 hidden sm:block">
              {currentLanguage?.name}
            </span>
            <span className="font-medium text-gray-700 sm:hidden">
              {localeDisplayCode(currentLanguage?.code)}
            </span>
            <svg
              className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                isLanguageDropdownOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {isLanguageDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
              <div className="py-2">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                  {selectLanguageLabel}
                </div>
                {LOCALES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() =>
                      handleSelect(lang.code)
                    }
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-50 transition-colors duration-150 ${
                      language === lang.code
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-700"
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                    {language === lang.code && (
                      <svg
                        className="w-4 h-4 ml-auto text-blue-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

      {/* Click outside to close dropdown */}
      {isLanguageDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsLanguageDropdownOpen(false)}
        />
      )}
    </>
  );
}
