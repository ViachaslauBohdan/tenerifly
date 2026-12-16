import { localeContentKey } from "@/lib/locale";

const TRANSMISSION_LABELS: Record<string, Record<string, string>> = {
  automatic: {
    en: "Automatic",
    ru: "Автомат",
    pl: "Automatyczna",
    fr: "Automatique",
    uk: "Автомат",
    de: "Automatik",
    es: "Automático",
  },
  manual: {
    en: "Manual",
    ru: "Механика",
    pl: "Manualna",
    fr: "Manuelle",
    uk: "Механіка",
    de: "Manuell",
    es: "Manual",
  },
  "semi-automatic": {
    en: "Semi-automatic",
    ru: "Полуавтомат",
    pl: "Półautomatyczna",
    fr: "Semi-automatique",
    uk: "Напівавтомат",
    de: "Halbautomatik",
    es: "Semiautomático",
  },
};

function normalizeTransmission(value: string): string {
  const key = value.trim().toLowerCase().replace(/_/g, "-");
  if (
    key === "auto" ||
    key === "автомат" ||
    key === "акпп" ||
    key === "automatik" ||
    key === "automatique" ||
    key === "automático" ||
    key === "automatico" ||
    key === "automatyczna"
  ) {
    return "automatic";
  }
  if (
    key === "механика" ||
    key === "мкпп" ||
    key === "manuell" ||
    key === "manuelle" ||
    key === "manualna" ||
    key === "механіка"
  ) {
    return "manual";
  }
  if (
    key === "semiautomatic" ||
    key === "полуавтомат" ||
    key === "полуавтоматическая" ||
    key === "напівавтомат"
  ) {
    return "semi-automatic";
  }
  return key;
}

const SEATS_LABELS: Record<string, string> = {
  en: "Seats",
  ru: "Места",
  pl: "Miejsca",
  fr: "Places",
  uk: "Місця",
  de: "Sitze",
  es: "Asientos",
};

export function carSeatsFilterLabel(locale: string): string {
  const lang = localeContentKey(locale);
  return SEATS_LABELS[lang] || SEATS_LABELS.en;
}

/** CMS stores `automatic` / `manual` / `semi-automatic`; show the UI locale label. */
export function carTransmissionLabel(
  value: string | null | undefined,
  locale: string
): string {
  if (!value || !value.trim()) return "—";
  const kind = normalizeTransmission(value);
  const bundle = TRANSMISSION_LABELS[kind];
  if (!bundle) return value;
  const lang = localeContentKey(locale);
  return bundle[lang] || bundle.en;
}

const FUEL_LABELS: Record<string, Record<string, string>> = {
  petrol: {
    en: "Petrol",
    ru: "Бензин",
    pl: "Benzyna",
    fr: "Essence",
    uk: "Бензин",
    de: "Benzin",
    es: "Gasolina",
  },
  diesel: {
    en: "Diesel",
    ru: "Дизель",
    pl: "Diesel",
    fr: "Diesel",
    uk: "Дизель",
    de: "Diesel",
    es: "Diésel",
  },
  hybrid: {
    en: "Hybrid",
    ru: "Гибрид",
    pl: "Hybryda",
    fr: "Hybride",
    uk: "Гібрид",
    de: "Hybrid",
    es: "Híbrido",
  },
  electric: {
    en: "Electric",
    ru: "Электро",
    pl: "Elektryczny",
    fr: "Électrique",
    uk: "Електро",
    de: "Elektro",
    es: "Eléctrico",
  },
};

/** Localizes CMS fuel keys (`petrol`, `diesel`, `hybrid`, `electric`). */
export function carFuelLabel(
  value: string | null | undefined,
  locale: string
): string {
  if (!value || !value.trim()) return "";
  const raw = value.trim().toLowerCase();
  const normalized = raw === "gasoline" ? "petrol" : raw;
  const bundle = FUEL_LABELS[normalized];
  if (!bundle) return value;
  const lang = localeContentKey(locale);
  return bundle[lang] || bundle.en;
}
