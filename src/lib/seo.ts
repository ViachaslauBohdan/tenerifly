import type { Metadata } from "next";
import { LOCALES } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import { SITE_BRAND, SITE_HOST, SITE_URL } from "@/lib/site";
import type { PageSeo } from "@/types/seo";

export { SITE_URL };

export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dlnvckilf/image/upload/v1745023888/532825115_v6u0nl.jpg";

function normalizePath(path: string): string {
  if (path === "") return "";
  return path.startsWith("/") ? path : `/${path}`;
}

/**
 * Absolute URL for a locale segment. English uses /en/… like other locales (middleware redirects unprefixed paths).
 */
export function absoluteUrlForLocale(locale: Locale, path: string): string {
  const p = normalizePath(path);
  return `${SITE_URL}/${locale}${p}`;
}

/** hreflang map + x-default (English). */
export function hreflangAlternates(path: string): Record<string, string> {
  const p = normalizePath(path);
  const entries: [string, string][] = LOCALES.map((l) => [
    l.code === "ua" ? "uk-UA" : l.code,
    absoluteUrlForLocale(l.code, p),
  ]);
  entries.push(["x-default", absoluteUrlForLocale("en", p)]);
  return Object.fromEntries(entries);
}

export function ogLocale(locale: Locale): string {
  const map: Record<Locale, string> = {
    en: "en_US",
    ru: "ru_RU",
    pl: "pl_PL",
    fr: "fr_FR",
    ua: "uk_UA",
    de: "de_DE",
    es: "es_ES",
  };
  return map[locale];
}

/** Other locales for `openGraph.alternateLocale` (Facebook / OG locale hints). */
export function openGraphAlternateLocales(exclude: Locale): string[] {
  return LOCALES.filter((l) => l.code !== exclude).map((l) => ogLocale(l.code));
}

export function organizationAndWebsiteJsonLd(): Record<string, unknown> {
  const homeEn = absoluteUrlForLocale("en", "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_BRAND,
        url: SITE_URL,
        sameAs: [],
        logo: {
          "@type": "ImageObject",
          url: DEFAULT_OG_IMAGE,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: homeEn,
        name: SITE_BRAND,
        alternateName: ["Tenerife Joy", "tenerifejoy.com"],
        description:
          "Tenerife travel: rent apartments and holiday homes, hire cars, and book tours in the Canary Islands. Plan your trip to Tenerife—flights, stays, and local experiences.",
        inLanguage: ["en", "pl", "fr", "ru", "ua", "de", "es"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export const SEO_HOME: Record<Locale, PageSeo> = {
  en: {
    title: `${SITE_BRAND} — Tenerife travel: fly, stay & explore the Canary Islands`,
    description:
      `Flying to Tenerife? Plan your whole trip on ${SITE_BRAND}: rent apartments and villas, hire a car, and book tours across Tenerife—Spain’s largest Canary Island. Search Tenerife holidays with local hosts.`,
    keywords: [
      "Tenerife",
      "fly to Tenerife",
      "Tenerife flights",
      "Tenerife holiday",
      "Tenerife Canary Islands",
      "visit Tenerife",
      "Tenerife stays",
      "Tenerife car rental",
      "Tenerife tours",
      "Tenerife travel",
      "Canary Islands holiday",
    ],
  },
  pl: {
    title: `${SITE_BRAND} — Lot na Teneryfę: noclegi, auto i wycieczki`,
    description:
      "Planujesz lot na Teneryfę? Zarezerwuj nocleg, wynajem auta i wycieczki w jednym miejscu. Teneryfa i Wyspy Kanaryjskie — oferty od lokalnych gospodarzy, bez pośredników.",
    keywords: [
      "Teneryfa",
      "lot na Teneryfę",
      "Teneryfa wakacje",
      "Wyspy Kanaryjskie",
      "noclegi Teneryfa",
      "wynajem aut Teneryfa",
      "wycieczki Teneryfa",
      "apartamenty Teneryfa",
    ],
  },
  fr: {
    title: `${SITE_BRAND} — Voyage à Ténérife : vol, séjour et îles Canaries`,
    description:
      "Vous prévoyez un vol vers Ténérife ? Réservez hébergement, voiture et excursions au même endroit. Ténérife et les Canaries avec des prestataires locaux.",
    keywords: [
      "Ténérife",
      "vol Ténérife",
      "vacances Ténérife",
      "îles Canaries",
      "hébergement Ténérife",
      "location voiture Ténérife",
      "excursions Ténérife",
      "voyage Ténérife",
    ],
  },
  ru: {
    title: `${SITE_BRAND} — Тенерифе: перелёт, жильё, авто и туры на Канарах`,
    description:
      "Собираетесь на Тенерифе? Забронируйте жильё, аренду авто и экскурсии в одном сервисе. Канарские острова — прямые цены от местных организаторов.",
    keywords: [
      "Тенерифе",
      "перелёт на Тенерифе",
      "отдых на Тенерифе",
      "Канарские острова",
      "аренда жилья Тенерифе",
      "аренда авто Тенерифе",
      "экскурсии Тенерифе",
      "Канары тур",
    ],
  },
  ua: {
    title: `${SITE_BRAND} — Тенеріфе: переліт, житло, авто та тури`,
    description:
      "Плануєте політ на Тенеріфе? Забронюйте житло, оренду авто та тури в одному місці. Канарські острови — прямі пропозиції від локальних партнерів.",
    keywords: [
      "Тенеріфе",
      "політ на Тенеріфе",
      "відпочинок Тенеріфе",
      "Канарські острови",
      "житло Тенеріфе",
      "оренда авто Тенеріфе",
      "тури Тенеріфе",
      "Канари подорож",
    ],
  },
  de: {
    title: `${SITE_BRAND} — Teneriffa Urlaub: Flug, Unterkunft & Mietwagen`,
    description:
      "Sie fliegen nach Teneriffa? Unterkunft, Mietwagen und Ausflüge zentral planen. Kanaren-Urlaub mit lokalen Anbietern — direkt und transparent buchen.",
    keywords: [
      "Teneriffa",
      "Flug Teneriffa",
      "Teneriffa Urlaub",
      "Kanaren",
      "Unterkunft Teneriffa",
      "Mietwagen Teneriffa",
      "Ausflüge Teneriffa",
      "Kanaren Reise",
    ],
  },
  es: {
    title: `${SITE_BRAND} — Viajar a Tenerife: vuelo, alojamiento y coche`,
    description:
      "¿Vuelo a Tenerife? Reserva apartamento o villa, coche de alquiler y excursiones en un solo sitio. Tenerife e Islas Canarias con proveedores locales.",
    keywords: [
      "Tenerife",
      "vuelo a Tenerife",
      "vacaciones Tenerife",
      "Islas Canarias",
      "alojamiento Tenerife",
      "alquiler coche Tenerife",
      "excursiones Tenerife",
      "viaje Tenerife",
    ],
  },
};

export const SEO_APARTMENTS: Record<Locale, PageSeo> = {
  en: {
    title: `Tenerife apartments for rent | holiday lets & short stays | ${SITE_BRAND}`,
    description:
      "Rent an apartment in Tenerife for your holiday or longer stay. Browse holiday lets, flats, and villas—Tenerife apartment rental with direct booking from local hosts in the Canary Islands.",
    keywords: [
      "Tenerife rent apartment",
      "rent apartment Tenerife",
      "Tenerife apartment rental",
      "Tenerife apartments for rent",
      "holiday apartment Tenerife",
      "Tenerife stays",
      "Tenerife apartments",
      "Tenerife villas",
      "holiday rental Tenerife",
      "Canary Islands stays",
    ],
  },
  pl: {
    title: `Wynajem apartamentu na Teneryfie | noclegi i krótkie pobyty | ${SITE_BRAND}`,
    description:
      "Wynajem apartamentu na Teneryfie — wakacje i dłuższe pobyty. Przeglądaj oferty: apartamenty, wille i domy. Rezerwacja u lokalnych gospodarzy na Wyspach Kanaryjskich.",
    keywords: [
      "wynajem apartamentu Teneryfa",
      "apartament Teneryfa wynajem",
      "noclegi Teneryfa",
      "apartamenty Teneryfa",
      "wille Teneryfa",
      "wynajem Teneryfa",
      "Wyspy Kanaryjskie noclegi",
    ],
  },
  fr: {
    title: `Louer un appartement à Ténérife | location saisonnière | ${SITE_BRAND}`,
    description:
      "Louer un appartement à Ténérife pour vos vacances ou un séjour prolongé. Appartements, villas et maisons d’hôtes aux Canaries — réservation directe.",
    keywords: [
      "louer appartement Ténérife",
      "location appartement Ténérife",
      "hébergement Ténérife",
      "appartement Ténérife",
      "location vacances Ténérife",
      "villa Ténérife",
      "Canaries séjour",
    ],
  },
  ru: {
    title: `Снять квартиру на Тенерифе | аренда жилья и апартаментов | ${SITE_BRAND}`,
    description:
      "Аренда квартиры на Тенерифе для отдыха или длительного проживания. Квартиры, виллы, апартаменты на Канарах — бронирование напрямую у владельцев.",
    keywords: [
      "снять квартиру Тенерифе",
      "аренда квартиры Тенерифе",
      "аренда апартаментов Тенерифе",
      "жильё Тенерифе",
      "апартаменты Тенерифе",
      "аренда жилья Тенерифе",
      "Канары жильё",
    ],
  },
  ua: {
    title: `Оренда квартири на Тенеріфе | подобово та довгостроково | ${SITE_BRAND}`,
    description:
      "Оренда квартири на Тенеріфе для відпочинку чи довшого перебування. Квартири, апартаменти, вілли на Канарах — бронювання напряму у власників.",
    keywords: [
      "оренда квартири Тенеріфе",
      "зняти квартиру Тенеріфе",
      "квартира подобово Тенеріфе",
      "житло Тенеріфе",
      "апартаменти Тенеріфе",
      "оренда житла Тенеріфе",
      "Канари житло",
    ],
  },
  de: {
    title: `Wohnung auf Teneriffa mieten | Ferienwohnung & Apartment | ${SITE_BRAND}`,
    description:
      "Apartment oder Ferienwohnung auf Teneriffa mieten — Kurzurlaub oder längerer Aufenthalt. Angebote von lokalen Gastgebern auf den Kanaren vergleichen.",
    keywords: [
      "Wohnung mieten Teneriffa",
      "Ferienwohnung Teneriffa",
      "Apartment Teneriffa",
      "Unterkunft Teneriffa",
      "Teneriffa mieten",
      "Villa Teneriffa",
      "Kanaren Urlaub",
    ],
  },
  es: {
    title: `Alquiler apartamento Tenerife | vacacional y larga estancia | ${SITE_BRAND}`,
    description:
      "Alquilar apartamento en Tenerife para vacaciones o estancias largas. Pisos, apartamentos y villas en Canarias — reserva directa con anfitriones locales.",
    keywords: [
      "alquiler apartamento Tenerife",
      "alquilar piso Tenerife",
      "apartamentos Tenerife",
      "alquiler vacacional Tenerife",
      "alojamiento Tenerife",
      "villa Tenerife",
      "Canarias alojamiento",
    ],
  },
};

export const SEO_TOURS: Record<Locale, PageSeo> = {
  en: {
    title: `Tenerife excursions: Teide, whale watching, Siam Park | ${SITE_BRAND}`,
    description:
      "Book Tenerife excursions and tickets: Teide, whale and dolphin watching, Siam Park, Loro Parque, Masca and La Gomera trips with trusted local operators.",
    keywords: [
      "Tenerife excursions",
      "Tenerife tours",
      "Teide tour",
      "whale watching Tenerife",
      "Siam Park tickets",
      "Loro Parque tickets",
      "Masca tour",
      "La Gomera day trip",
    ],
  },
  pl: {
    title: `Wycieczki na Teneryfie: Teide, wieloryby, Siam Park | ${SITE_BRAND}`,
    description:
      "Wycieczki i bilety na Teneryfie: Teide, obserwacja wielorybów i delfinów, Siam Park, Loro Parque, Masca i La Gomera ze sprawdzonymi lokalnymi operatorami.",
    keywords: [
      "wycieczki Teneryfa",
      "Teide wycieczka",
      "obserwacja wielorybów Teneryfa",
      "bilety Siam Park",
      "Loro Parque bilety",
      "Masca wycieczka",
      "La Gomera wycieczka",
    ],
  },
  fr: {
    title: `Excursions à Ténérife : Teide, baleines, Siam Park | ${SITE_BRAND}`,
    description:
      "Excursions et billets à Ténérife : Teide, observation des baleines et dauphins, Siam Park, Loro Parque, Masca et La Gomera avec des prestataires locaux.",
    keywords: [
      "excursions Ténérife",
      "excursion Teide",
      "observation baleines Ténérife",
      "billets Siam Park",
      "billets Loro Parque",
      "excursion Masca",
      "excursion La Gomera",
    ],
  },
  ru: {
    title: `Экскурсии на Тенерифе: Тейде, киты, Siam Park | ${SITE_BRAND}`,
    description:
      "Экскурсии и билеты на Тенерифе: Тейде, наблюдение за китами и дельфинами, Siam Park, Loro Parque, Маска и Ла Гомера с проверенными местными операторами.",
    keywords: [
      "экскурсии Тенерифе",
      "экскурсия на Тейде",
      "наблюдение за китами Тенерифе",
      "билеты Siam Park",
      "Лоро Парк билеты",
      "экскурсия Маска",
      "экскурсия Ла Гомера",
    ],
  },
  ua: {
    title: `Екскурсії на Тенеріфе: Тейде, кити, Siam Park | ${SITE_BRAND}`,
    description:
      "Екскурсії та квитки на Тенеріфе: Тейде, спостереження за китами й дельфінами, Siam Park, Loro Parque, Маска та Ла Гомера з перевіреними операторами.",
    keywords: [
      "екскурсії Тенеріфе",
      "екскурсія на Тейде",
      "спостереження за китами Тенеріфе",
      "квитки Siam Park",
      "Лоро Парк квитки",
      "екскурсія Маска",
      "екскурсія Ла Гомера",
    ],
  },
  de: {
    title: `Ausflüge auf Teneriffa: Teide, Wale, Siam Park | ${SITE_BRAND}`,
    description:
      "Ausflüge und Tickets auf Teneriffa: Teide, Wal- und Delfinbeobachtung, Siam Park, Loro Parque, Masca und La Gomera mit zuverlässigen lokalen Anbietern.",
    keywords: [
      "Ausflüge Teneriffa",
      "Teide Tour",
      "Walbeobachtung Teneriffa",
      "Siam Park Tickets",
      "Loro Parque Tickets",
      "Masca Ausflug",
      "La Gomera Ausflug",
    ],
  },
  es: {
    title: `Excursiones en Tenerife: Teide, ballenas, Siam Park | ${SITE_BRAND}`,
    description:
      "Excursiones y entradas en Tenerife: Teide, avistamiento de ballenas y delfines, Siam Park, Loro Parque, Masca y La Gomera con operadores locales de confianza.",
    keywords: [
      "excursiones Tenerife",
      "excursión Teide",
      "avistamiento de ballenas Tenerife",
      "entradas Siam Park",
      "entradas Loro Parque",
      "excursión Masca",
      "excursión La Gomera",
    ],
  },
};

export const SEO_WORLD_TOURS: Record<Locale, PageSeo> = {
  en: {
    title: `Worldwide package tour search | ${SITE_BRAND}`,
    description:
      "Search package tours to any country, resort, or hotel worldwide. Compare departures from your city — beyond Tenerife and the Canary Islands.",
    keywords: [
      "worldwide tour search",
      "package tours",
      "international holidays",
      "tour search",
      "world travel deals",
    ],
  },
  pl: {
    title: `Wyszukiwarka tourów na całym świecie | ${SITE_BRAND}`,
    description:
      "Wycieczki pakietowe do dowolnego kraju, kurortu lub hotelu. Porównuj wyloty z Twojego miasta — nie tylko Teneryfa.",
    keywords: [
      "tury na świecie",
      "wycieczki pakietowe",
      "wyszukiwarka tourów",
      "wakacje za granicą",
    ],
  },
  fr: {
    title: `Recherche de circuits dans le monde | ${SITE_BRAND}`,
    description:
      "Séjours packagés vers tout pays, resort ou hôtel. Comparez les départs depuis votre ville — au-delà de Tenerife.",
    keywords: [
      "circuit monde",
      "voyage organisé",
      "recherche séjour",
      "tour opérateur",
    ],
  },
  ru: {
    title: `Поиск туров по всему миру | ${SITE_BRAND}`,
    description:
      "Пакетные туры в любую страну, курорт или отель. Ищите вылеты из вашего города — не только Тенерифе.",
    keywords: [
      "туры по миру",
      "пакетные туры",
      "поиск туров",
      "отдых за границей",
    ],
  },
  ua: {
    title: `Пошук туру по всьому світу | ${SITE_BRAND}`,
    description:
      "Пакетні тури в будь-яку країну, курорт чи готель. Порівнюйте вильоти з вашого міста — не лише Тенеріфе.",
    keywords: [
      "тури світу",
      "пакетні тури",
      "пошук туру",
      "відпочинок за кордоном",
    ],
  },
  de: {
    title: `Weltweite Pauschalreise-Suche | ${SITE_BRAND}`,
    description:
      "Pauschalreisen in jedes Land, jeden Ort und jedes Hotel. Abflüge aus Ihrer Stadt vergleichen — nicht nur Teneriffa.",
    keywords: [
      "Weltreisen",
      "Pauschalreisen",
      "Toursuche",
      "weltweit Urlaub",
    ],
  },
  es: {
    title: `Búsqueda de tours en todo el mundo | ${SITE_BRAND}`,
    description:
      "Viajes organizados a cualquier país, resort u hotel. Compara salidas desde tu ciudad — no solo Tenerife.",
    keywords: [
      "tours mundo",
      "viajes organizados",
      "buscador tours",
      "vacaciones internacionales",
    ],
  },
};

export const SEO_CARS: Record<Locale, PageSeo> = {
  en: {
    title: `Car rental in Tenerife | ${SITE_BRAND}`,
    description:
      "Compare cars for hire in Tenerife — economy to premium. Explore the Canary Islands at your own pace with transparent rental options.",
    keywords: [
      "Tenerife car rental",
      "Tenerife car hire",
      "Canary Islands rental car",
      "Tenerife airport car hire",
    ],
  },
  pl: {
    title: `Wynajem samochodu na Teneryfie | ${SITE_BRAND}`,
    description:
      "Porównaj auta na wynajem na Teneryfie — od ekonomicznych po premium. Zwiedzaj Wyspy Kanaryjskie we własnym tempie.",
    keywords: [
      "wynajem aut Teneryfa",
      "wypożyczalnia Teneryfa",
      "auto Teneryfa",
      "lotnisko Teneryfa wynajem",
      "Kanary samochód",
    ],
  },
  fr: {
    title: `Location de voiture à Ténérife | ${SITE_BRAND}`,
    description:
      "Comparez les véhicules à louer à Ténérife — citadines, SUV ou premium. Roulez librement aux Canaries avec des options claires.",
    keywords: [
      "location voiture Ténérife",
      "location auto Ténérife",
      "aéroport Ténérife voiture",
      "louer voiture Canaries",
    ],
  },
  ru: {
    title: `Аренда авто на Тенерифе | ${SITE_BRAND}`,
    description:
      "Выбор автомобилей на Тенерифе — от эконома до премиума. Путешествуйте по Канарам самостоятельно с понятными условиями аренды.",
    keywords: [
      "аренда авто Тенерифе",
      "прокат машины Тенерифе",
      "авто Канары",
      "аэропорт Тенерифе аренда",
    ],
  },
  ua: {
    title: `Оренда авто на Тенеріфе | ${SITE_BRAND}`,
    description:
      "Підбір авто на Тенеріфе — від економу до преміуму. Подорожуйте Канарами у власному ритмі з прозорими умовами оренди.",
    keywords: [
      "оренда авто Тенеріфе",
      "прокат авто Тенеріфе",
      "авто Канари",
      "аеропорт Тенеріфе оренда",
    ],
  },
  de: {
    title: `Mietwagen auf Teneriffa | ${SITE_BRAND}`,
    description:
      "Fahrzeuge auf Teneriffa mieten — von Kleinwagen bis Premium. Die Kanaren flexibel mit klaren Mietoptionen erkunden.",
    keywords: [
      "Mietwagen Teneriffa",
      "Auto mieten Teneriffa",
      "Flughafen Teneriffa Mietwagen",
      "Kanaren Auto",
    ],
  },
  es: {
    title: `Alquiler de coches en Tenerife | ${SITE_BRAND}`,
    description:
      "Compara coches de alquiler en Tenerife — económicos a premium. Recorre Canarias a tu ritmo con condiciones claras.",
    keywords: [
      "alquiler coche Tenerife",
      "rent a car Tenerife",
      "coche aeropuerto Tenerife",
      "Canarias alquiler auto",
    ],
  },
};

export const SEO_LEGAL_NOTICE: Record<Locale, PageSeo> = {
  en: {
    title: `Legal Notice | ${SITE_BRAND}`,
    description:
      `Legal notice for ${SITE_HOST}: PanaFera acts as an online tourism partner. Partner conditions, scope of services, and claims procedure.`,
    keywords: [
      "Tenerife Joy legal notice",
      "PanaFera partner",
      "tourism partnership Tenerife",
    ],
  },
  pl: {
    title: `Informacja prawna | ${SITE_BRAND}`,
    description:
      `Informacja prawna ${SITE_HOST}: PanaFera jako partner turystyczny online. Warunki partnerstwa i zakres usług.`,
    keywords: [
      "informacja prawna Tenerife Joy",
      "PanaFera partner",
      "partnerstwo turystyczne Teneryfa",
    ],
  },
  fr: {
    title: `Mentions légales | ${SITE_BRAND}`,
    description:
      `Mentions légales de ${SITE_HOST} : PanaFera, partenaire touristique en ligne. Conditions de partenariat et champ des prestations.`,
    keywords: [
      "mentions légales Tenerife Joy",
      "PanaFera partenaire",
      "partenariat touristique Ténérife",
    ],
  },
  ru: {
    title: `Правовое уведомление | ${SITE_BRAND}`,
    description:
      `Правовое уведомление ${SITE_HOST}: PanaFera как онлайн-партнёр в туризме. Условия партнёрства и объём услуг.`,
    keywords: [
      "правовое уведомление Tenerife Joy",
      "PanaFera партнёр",
      "туристическое партнёрство Тенерифе",
    ],
  },
  ua: {
    title: `Правове повідомлення | ${SITE_BRAND}`,
    description:
      `Правове повідомлення ${SITE_HOST}: PanaFera як онлайн-партнер у туризмі. Умови партнерства та обсяг послуг.`,
    keywords: [
      "правове повідомлення Tenerife Joy",
      "PanaFera партнер",
      "туристичне партнерство Тенеріфе",
    ],
  },
  de: {
    title: `Rechtlicher Hinweis | ${SITE_BRAND}`,
    description:
      `Rechtlicher Hinweis zu ${SITE_HOST}: PanaFera als Online-Tourismuspartner. Partnerbedingungen und Leistungsumfang.`,
    keywords: [
      "rechtlicher Hinweis Tenerife Joy",
      "PanaFera Partner",
      "Tourismuspartnerschaft Teneriffa",
    ],
  },
  es: {
    title: `Aviso Legal | ${SITE_BRAND}`,
    description:
      `Aviso legal de ${SITE_HOST}: PanaFera como socio turístico online. Condición de socio y alcance de los servicios.`,
    keywords: [
      "aviso legal Tenerife Joy",
      "PanaFera socio",
      "socio turístico Tenerife",
    ],
  },
};

export const SEO_COOKIE_POLICY: Record<Locale, PageSeo> = {
  en: {
    title: `Cookie policy | ${SITE_BRAND}`,
    description: `Cookie policy for ${SITE_HOST}: essential storage, Google Ads only after consent, how to withdraw consent, and how to contact PanaFera.`,
    keywords: ["Tenerife Joy cookie policy", "PanaFera cookies", "Google Ads consent"],
  },
  pl: {
    title: `Polityka cookie | ${SITE_BRAND}`,
    description: `Polityka cookie ${SITE_HOST}: niezbędne zapisy, Google Ads tylko po zgodzie i sposób wycofania zgody.`,
    keywords: ["polityka cookie Tenerife Joy", "PanaFera cookies"],
  },
  fr: {
    title: `Politique cookies | ${SITE_BRAND}`,
    description: `Politique cookies de ${SITE_HOST} : stockage essentiel, Google Ads uniquement après consentement, et retrait du consentement.`,
    keywords: ["politique cookies Tenerife Joy", "PanaFera cookies"],
  },
  ru: {
    title: `Политика cookie | ${SITE_BRAND}`,
    description: `Политика cookie ${SITE_HOST}: необходимое хранение, Google Ads только после согласия и как отозвать согласие.`,
    keywords: ["политика cookie Tenerife Joy", "PanaFera cookies"],
  },
  ua: {
    title: `Політика cookie | ${SITE_BRAND}`,
    description: `Політика cookie ${SITE_HOST}: необхідне зберігання, Google Ads лише після згоди і як відкликати згоду.`,
    keywords: ["політика cookie Tenerife Joy", "PanaFera cookies"],
  },
  de: {
    title: `Cookie-Richtlinie | ${SITE_BRAND}`,
    description: `Cookie-Richtlinie für ${SITE_HOST}: notwendige Speicherung, Google Ads nur nach Einwilligung, und Widerruf.`,
    keywords: ["Cookie-Richtlinie Tenerife Joy", "PanaFera Cookies"],
  },
  es: {
    title: `Política de cookies | ${SITE_BRAND}`,
    description: `Política de cookies de ${SITE_HOST}: almacenamiento esencial, Google Ads solo tras el consentimiento y cómo retirarlo.`,
    keywords: ["política de cookies Tenerife Joy", "PanaFera cookies"],
  },
};

export const SEO_BLOG: Record<Locale, PageSeo> = {
  en: {
    title: `Tenerife travel blog | tips & local guides | ${SITE_BRAND}`,
    description:
      "Practical guides, itineraries, and news about Tenerife and the Canary Islands — written for travellers planning their next trip.",
    keywords: [
      "Tenerife blog",
      "Tenerife travel tips",
      "Canary Islands guide",
      "Tenerife itinerary",
    ],
  },
  pl: {
    title: `Blog o Teneryfie — porady i przewodniki | ${SITE_BRAND}`,
    description:
      "Praktyczne porady, trasy i aktualności o Teneryfie i Wyspach Kanaryjskich — dla podróżników planujących wyjazd.",
    keywords: [
      "blog Teneryfa",
      "porady Teneryfa",
      "Wyspy Kanaryjskie przewodnik",
      "wakacje Teneryfa",
    ],
  },
  fr: {
    title: `Blog voyage Ténérife | conseils & idées | ${SITE_BRAND}`,
    description:
      "Guides pratiques, itinéraires et actualités sur Ténérife et les îles Canaries — pour préparer votre séjour.",
    keywords: [
      "blog Ténérife",
      "conseils Ténérife",
      "guide Canaries",
      "itinéraire Ténérife",
    ],
  },
  ru: {
    title: `Блог о Тенерифе — советы и гиды | ${SITE_BRAND}`,
    description:
      "Полезные материалы, маршруты и новости о Тенерифе и Канарах — для тех, кто планирует поездку.",
    keywords: [
      "блог Тенерифе",
      "советы Тенерифе",
      "гид Канары",
      "маршрут Тенерифе",
    ],
  },
  ua: {
    title: `Блог про Тенеріфе — поради та гіди | ${SITE_BRAND}`,
    description:
      "Корисні матеріали, маршрути та новини про Тенеріфе й Канарські острови — для планування подорожі.",
    keywords: [
      "блог Тенеріфе",
      "поради Тенеріфе",
      "гід Канари",
      "маршрут Тенеріфе",
    ],
  },
  de: {
    title: `Teneriffa Reiseblog | Tipps & Inspiration | ${SITE_BRAND}`,
    description:
      "Praktische Ratgeber, Routen und Neuigkeiten zu Teneriffa und den Kanaren — für die Reiseplanung.",
    keywords: [
      "Teneriffa Blog",
      "Reisetipps Teneriffa",
      "Kanaren Guide",
      "Routen Teneriffa",
    ],
  },
  es: {
    title: `Blog de viajes Tenerife | consejos y rutas | ${SITE_BRAND}`,
    description:
      "Guías prácticas, rutas y novedades sobre Tenerife y Canarias — para organizar tu escapada.",
    keywords: [
      "blog Tenerife",
      "consejos Tenerife",
      "guía Canarias",
      "ruta Tenerife",
    ],
  },
};

/**
 * Page title for the Metadata API. Titles that already contain the brand are
 * marked absolute so the layout template ("%s | Tenerife Joy") does not add it twice.
 */
export function brandedTitle(title: string): Metadata["title"] {
  return title.includes(SITE_BRAND) ? { absolute: title } : title;
}
