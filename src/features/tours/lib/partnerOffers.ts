import { type TourLang } from "@/features/tours/types";

/** Strapi may omit these; build runs fetch before typecheck. */
export const PARTNER_OFFERS_FALLBACK: Record<
  TourLang,
  { title: string; subtitle: string }
> = {
  en: {
    title: "Partner offers",
    subtitle:
      "Book this or similar tours with our trusted local partners.",
  },
  de: {
    title: "Partnerangebote",
    subtitle:
      "Buchen Sie diese oder ähnliche Ausflüge bei unseren vertrauenswürdigen Partnern vor Ort.",
  },
  es: {
    title: "Ofertas de socios",
    subtitle:
      "Reserve esta u otras excursiones similares con nuestros socios locales de confianza.",
  },
  fr: {
    title: "Offres partenaires",
    subtitle:
      "Réservez cette excursion ou des visites similaires auprès de nos partenaires locaux de confiance.",
  },
  pl: {
    title: "Oferty partnerów",
    subtitle:
      "Zarezerwuj tę lub podobne wycieczki u naszych zaufanych partnerów lokalnych.",
  },
  ru: {
    title: "Предложения партнёров",
    subtitle:
      "Забронируйте эту или похожие экскурсии у наших надёжных местных партнёров.",
  },
  ua: {
    title: "Пропозиції партнерів",
    subtitle:
      "Забронюйте цю або схожі екскурсії у наших надійних місцевих партнерів.",
  },
};
