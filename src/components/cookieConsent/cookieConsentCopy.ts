import type { Locale } from "@/types/locale";

export type CookieConsentCopy = {
  title: string;
  message: string;
  accept: string;
  reject: string;
  policy: string;
  manage: string;
  statusOn: string;
  statusOff: string;
};

const COPY: Record<Locale, CookieConsentCopy> = {
  en: {
    title: "Cookies",
    message:
      "We use cookies to remember this choice and, if you agree, to measure site visits and advertising. Essential cookies keep the site working.",
    accept: "Accept",
    reject: "Reject",
    policy: "Cookie policy",
    manage: "Cookie settings",
    statusOn: "Analytics and advertising measurement are on.",
    statusOff: "Analytics and advertising measurement are off.",
  },
  ru: {
    title: "Файлы cookie",
    message:
      "Мы используем cookie, чтобы запомнить этот выбор и, если вы согласитесь, измерять посещения страниц и рекламу. Необходимые cookie нужны для работы сайта.",
    accept: "Принять",
    reject: "Отклонить",
    policy: "Политика cookie",
    manage: "Настройки cookie",
    statusOn: "Аналитика и измерение рекламы включены.",
    statusOff: "Аналитика и измерение рекламы выключены.",
  },
  ua: {
    title: "Файли cookie",
    message:
      "Ми використовуємо cookie, щоб запам’ятати цей вибір і, якщо ви погодитесь, вимірювати відвідування сторінок і рекламу. Необхідні cookie потрібні для роботи сайту.",
    accept: "Прийняти",
    reject: "Відхилити",
    policy: "Політика cookie",
    manage: "Налаштування cookie",
    statusOn: "Аналітика та вимірювання реклами увімкнені.",
    statusOff: "Аналітика та вимірювання реклами вимкнені.",
  },
  pl: {
    title: "Pliki cookie",
    message:
      "Używamy plików cookie, aby zapamiętać ten wybór i — jeśli się zgodzisz — mierzyć odwiedziny stron i reklamy. Niezbędne pliki cookie są potrzebne do działania strony.",
    accept: "Akceptuję",
    reject: "Odrzucam",
    policy: "Polityka cookie",
    manage: "Ustawienia cookie",
    statusOn: "Analityka i pomiar reklam są włączone.",
    statusOff: "Analityka i pomiar reklam są wyłączone.",
  },
  de: {
    title: "Cookies",
    message:
      "Wir verwenden Cookies, um diese Auswahl zu speichern und — wenn Sie zustimmen — Seitenbesuche und Werbung zu messen. Notwendige Cookies halten die Website am Laufen.",
    accept: "Akzeptieren",
    reject: "Ablehnen",
    policy: "Cookie-Richtlinie",
    manage: "Cookie-Einstellungen",
    statusOn: "Analyse und Werbemessung sind aktiv.",
    statusOff: "Analyse und Werbemessung sind ausgeschaltet.",
  },
  es: {
    title: "Cookies",
    message:
      "Usamos cookies para recordar esta elección y, si acepta, para medir las visitas a páginas y la publicidad. Las cookies esenciales mantienen el sitio en funcionamiento.",
    accept: "Aceptar",
    reject: "Rechazar",
    policy: "Política de cookies",
    manage: "Ajustes de cookies",
    statusOn: "La analítica y la medición publicitaria están activadas.",
    statusOff: "La analítica y la medición publicitaria están desactivadas.",
  },
  fr: {
    title: "Cookies",
    message:
      "Nous utilisons des cookies pour mémoriser ce choix et, si vous acceptez, pour mesurer les visites de pages et la publicité. Les cookies essentiels font fonctionner le site.",
    accept: "Accepter",
    reject: "Refuser",
    policy: "Politique cookies",
    manage: "Paramètres des cookies",
    statusOn: "L'analyse et la mesure publicitaire sont activées.",
    statusOff: "L'analyse et la mesure publicitaire sont désactivées.",
  },
};

export function cookieConsentCopy(locale: Locale): CookieConsentCopy {
  return COPY[locale] ?? COPY.en;
}
