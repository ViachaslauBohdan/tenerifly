import type { Locale } from "@/types/locale";

export type TourInfoCopy = {
  infoTitle: string;
  departuresTitle: string;
  faqTitle: string;
  questionWhen: string;
  questionPickup: string;
  questionAges: string;
  questionInfo: string;
  children: string;
  infants: string;
  years: string;
  notAllowed: string;
};

const COPY: Record<Locale, TourInfoCopy> = {
  en: {
    infoTitle: "What's included & good to know",
    departuresTitle: "Departures & pick-up",
    faqTitle: "Frequently asked questions",
    questionWhen: "When does this excursion depart?",
    questionPickup: "Where is the pick-up?",
    questionAges: "What ages count as children and infants?",
    questionInfo: "What is included and what should I know?",
    children: "Children",
    infants: "Infants",
    years: "years",
    notAllowed: "Not allowed",
  },
  ru: {
    infoTitle: "Что входит и важная информация",
    departuresTitle: "Расписание и места сбора",
    faqTitle: "Частые вопросы",
    questionWhen: "Когда отправляется экскурсия?",
    questionPickup: "Где место сбора?",
    questionAges: "Какой возраст считается детским и младенческим?",
    questionInfo: "Что входит в стоимость и что нужно знать?",
    children: "Дети",
    infants: "Младенцы",
    years: "лет",
    notAllowed: "Не допускаются",
  },
  ua: {
    infoTitle: "Що входить і важлива інформація",
    departuresTitle: "Розклад і місця збору",
    faqTitle: "Поширені запитання",
    questionWhen: "Коли вирушає екскурсія?",
    questionPickup: "Де місце збору?",
    questionAges: "Який вік вважається дитячим і немовлячим?",
    questionInfo: "Що входить у вартість і що треба знати?",
    children: "Діти",
    infants: "Немовлята",
    years: "років",
    notAllowed: "Не допускаються",
  },
  pl: {
    infoTitle: "Co obejmuje cena i ważne informacje",
    departuresTitle: "Terminy i miejsca odbioru",
    faqTitle: "Najczęstsze pytania",
    questionWhen: "Kiedy wyrusza wycieczka?",
    questionPickup: "Gdzie jest miejsce odbioru?",
    questionAges: "Jaki wiek obejmują dzieci i niemowlęta?",
    questionInfo: "Co obejmuje cena i co warto wiedzieć?",
    children: "Dzieci",
    infants: "Niemowlęta",
    years: "lat",
    notAllowed: "Niedozwolone",
  },
  fr: {
    infoTitle: "Ce qui est inclus et infos utiles",
    departuresTitle: "Départs et prise en charge",
    faqTitle: "Questions fréquentes",
    questionWhen: "Quand part l'excursion ?",
    questionPickup: "Où a lieu la prise en charge ?",
    questionAges: "Quel âge pour les enfants et les bébés ?",
    questionInfo: "Qu'est-ce qui est inclus et que faut-il savoir ?",
    children: "Enfants",
    infants: "Bébés",
    years: "ans",
    notAllowed: "Non autorisé",
  },
  de: {
    infoTitle: "Leistungen & wichtige Hinweise",
    departuresTitle: "Abfahrten & Abholung",
    faqTitle: "Häufige Fragen",
    questionWhen: "Wann startet der Ausflug?",
    questionPickup: "Wo ist die Abholung?",
    questionAges: "Welches Alter gilt für Kinder und Kleinkinder?",
    questionInfo: "Was ist inbegriffen und was sollte ich wissen?",
    children: "Kinder",
    infants: "Kleinkinder",
    years: "Jahre",
    notAllowed: "Nicht erlaubt",
  },
  es: {
    infoTitle: "Qué incluye e información importante",
    departuresTitle: "Salidas y recogida",
    faqTitle: "Preguntas frecuentes",
    questionWhen: "¿Cuándo sale la excursión?",
    questionPickup: "¿Dónde es la recogida?",
    questionAges: "¿Qué edad se considera niño y bebé?",
    questionInfo: "¿Qué incluye y qué debo saber?",
    children: "Niños",
    infants: "Bebés",
    years: "años",
    notAllowed: "No permitido",
  },
};

export function getTourInfoCopy(locale: string): TourInfoCopy {
  return COPY[locale as Locale] ?? COPY.en;
}
