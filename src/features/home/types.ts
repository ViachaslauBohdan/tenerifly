import type { Transfer } from "@/features/transfers/types";
import type { Locale } from "@/types/locale";
import type translationsJson from "@/i18n/main.json";
import type { CSSProperties, KeyboardEvent, RefObject } from "react";

export type LanguageCode = Locale;

export type BookingItem = {
  title: string;
  price?: string;
  currency?: string;
  duration?: string;
  language?: string;
  brand?: string;
  model?: string;
  contact?: { email?: string };
  district?: string;
};

export type HomeProperty = {
  id?: string | number;
  documentId?: string;
  title: string;
  image?: string;
  rating?: string | number;
  description?: string;
  location?: string;
  amenities?: string;
  price?: string;
  currency?: string;
  duration?: string;
  language?: string;
  brand?: string;
  model?: string;
  contact?: { email?: string };
};

export type HomeCar = {
  id?: string | number;
  documentId?: string;
  title: string;
  image?: string;
  images?: Array<{ url?: string } | null> | null;
  rating?: string | number;
  description?: string;
  type?: string;
  duration?: string;
  language?: string;
  contact?: { email?: string };
  price?: number | string;
  rental_prices?: {
    day_1?: number | string;
    currency?: string;
  };
  specifications?: {
    make?: string;
    model?: string;
    fuel?: string;
    transmission?: string;
    seats?: number;
  };
};

export type HomeBlogPost = {
  id?: string | number;
  documentId?: string;
  title: string;
  image?: string;
  rating?: string | number;
  description?: string;
  author?: string;
  readTime?: string;
  publishedDate?: string;
};

export type LocalePageInitialData = {
  properties: HomeProperty[];
  cars: HomeCar[];
  blogs: HomeBlogPost[];
  transfers?: Transfer[];
  passengerCar?: HomeCar | null;
};

/** Car row as returned by the Strapi home listing query. */
export type HomeCarStrapiRow = HomeCarRow & {
  id: number;
  documentId: string;
  description?: string;
  specifications?: {
    make?: string;
    model?: string;
    transmission?: string;
    fuel?: string;
    seats?: number;
  };
  rental_prices?: { day_1?: number; currency?: string };
  type?: string;
  images?: Array<{ url: string }>;
};

export type CompactSelectOption = {
  value: string;
  label: string;
};

export type AccommodationCopy = (typeof translationsJson)["en"]["sections"]["accommodation"];

export type CommonCopy = (typeof translationsJson)["en"]["common"];

export type BlogCopy = (typeof translationsJson)["en"]["sections"]["blog"];

export type CarsCopy = (typeof translationsJson)["en"]["sections"]["cars"];

export type ExcursionsCopy = (typeof translationsJson)["en"]["sections"]["excursions"];

export type FaqCopy = (typeof translationsJson)["en"]["faq"];

export type FooterCopy = (typeof translationsJson)["en"]["footer"];

export type MainBundle = (typeof translationsJson)["en"];

export type HeroCopy = MainBundle["hero"];

export type BookingItemType =
  | "excursion"
  | "car"
  | "accommodation"
  | "transfer"
  | "package";

export type UseCompactSelectMenuResult = {
  open: boolean;
  mounted: boolean;
  menuStyle: CSSProperties;
  rootRef: RefObject<HTMLDivElement | null>;
  triggerRef: RefObject<HTMLButtonElement | null>;
  listRef: RefObject<HTMLUListElement | null>;
  handleToggle: () => void;
  handleClose: () => void;
  handleTriggerKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  closeAndFocusTrigger: () => void;
};

export type UseDataLoaderOptions = {
  enabled?: boolean;
};

export type UseHeroSearchOptions = {
  createLocaleLink: (path: string) => string;
};

export type CarsCurrencyMap = Record<string, string>;

export type HomeCarRow = {
  locale?: string;
  title?: string;
  image?: string;
  images?: Array<{ url?: string } | null> | null;
};
