export type Locale = "en" | "pl" | "fr" | "ru" | "ua" | "de" | "es";

export interface LocaleConfig {
  code: Locale;
  name: string;
  flag: string;
}

export type CmsTextFields = {
  title?: string | null;
  description?: string | null;
  short_description?: string | null;
  locale?: string | null;
};
