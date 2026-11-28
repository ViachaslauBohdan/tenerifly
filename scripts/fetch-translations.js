#!/usr/bin/env node

/**
 * Простой скрипт для скачивания всех файлов из коллекции translations
 * без какой-либо обработки или преобразования
 */

const fs = require("fs");
const path = require("path");

// Конфигурация
const API_URL =
  process.env.NEXT_PUBLIC_STRAPI_API_URL ||
  "https://tenerifly-strapi-production.up.railway.app";
const API_TOKEN =
  "1f096171636a9e46b82d7c8ac34dcbc324143a8add19966e3ecffc2149cf563249efee0d2c47ef478fa643dd2fdd1d2964b0a3ff2f865086f8038e86a54d188ffbf8b5f7545d2778dcfc164ff41e5c62d399b5f1b2ba472fd4f4696fe273a526d87580ec3663d6ea9b86ac567d96645982668cc62e5efcda2b8f5636762f8d1d";

// Путь к папке i18n
const I18N_DIR = path.join(__dirname, "..", "src", "i18n");

/** App-only hero copy (not in Strapi) — merged into main.json on each fetch. */
const HERO_TOUR_TAGLINES = {
  de: {
    dreamTrip: "Deine Traumreise beginnt hier",
    tourOfTheDay: "Tagesausflug: bester Preis",
    chooseTour: "Wähle deine Tour",
  },
  en: {
    dreamTrip: "Your dream trip starts here",
    tourOfTheDay: "Tour of the day: best price",
    chooseTour: "Choose your tour",
  },
  es: {
    dreamTrip: "Tu viaje soñado comienza aquí",
    tourOfTheDay: "Tour del día: mejor precio",
    chooseTour: "Elige tu tour",
  },
  fr: {
    dreamTrip: "Votre voyage de rêve commence ici",
    tourOfTheDay: "Circuit du jour : meilleur prix",
    chooseTour: "Choisir votre circuit",
  },
  pl: {
    dreamTrip: "Twoja wymarzona podróż zaczyna się tutaj",
    tourOfTheDay: "Wycieczka dnia: najlepsza cena",
    chooseTour: "Wybierz swoją wycieczkę",
  },
  ru: {
    dreamTrip: "Твоё путешествие мечты начинается здесь",
    tourOfTheDay: "Тур дня: лучшая цена",
    chooseTour: "Выбрать свой тур",
  },
  uk: {
    dreamTrip: "Твоя подорож мрії починається тут",
    tourOfTheDay: "Тур дня: найкраща ціна",
    chooseTour: "Обрати свій тур",
  },
};

/** Short «Find» label on both hero search buttons (not «Search»). */
const HERO_SEARCH_BUTTON = {
  de: "Finden",
  en: "Find",
  es: "Buscar",
  fr: "Trouver",
  pl: "Znajdź",
  ru: "Найти",
  uk: "Знайти",
  ua: "Знайти",
};

const HERO_SEARCH_GLOBAL_TOURS = { ...HERO_SEARCH_BUTTON };

/** Legal copy: Tenerife Joy is a partner, not the excursion operator. */
const EXCURSIONS_INTERMEDIARY_NOTICE = {
  de: "Tenerife Joy — Partner beim Verkauf von Ausflügen auf Teneriffa",
  en: "Tenerife Joy — partner in the sale of excursions in Tenerife",
  es: "Tenerife Joy — socio en la venta de excursiones en Tenerife",
  fr: "Tenerife Joy — partenaire dans la vente d'excursions à Tenerife",
  pl: "Tenerife Joy — partner w sprzedaży wycieczek na Teneryfie",
  ru: "Tenerife Joy — партнёр в продаже экскурсий на Тенерифе",
  uk: "Tenerife Joy — партнер у продажу екскурсій на Тенеріфе",
  ua: "Tenerife Joy — партнер у продажу екскурсій на Тенеріфе",
};

function siteHostnameForBuild() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "https://tenerifejoy.com").trim();
  try {
    return new URL(raw).hostname;
  } catch {
    return "tenerifejoy.com";
  }
}

/** Legal notice — PanaFera / site hostname (footer, all locales). */
function buildFooterLegalNotice() {
  const host = siteHostnameForBuild();
  return {
    de: `PanaFera betreibt ausschließlich einen Online-Partnerdienst für Tourismus über die Website ${host}. Wir organisieren keine Pauschalreisen, Reisepakete, Unterkunftsdienste oder Transfers. Wir beschränken uns ausschließlich auf die Bewerbung und den Verkauf von Ausflügen, Freizeitaktivitäten und Einzeleintritten autorisierter lokaler Anbieter.`,
    en: `PanaFera operates exclusively as an online tourism partnership service through the website ${host}. We do not organise package tours, tourist packages, accommodation services or transfers. We are limited solely and exclusively to promoting and selling excursions, leisure activities and individual tickets from authorised local providers.`,
    es: `PanaFera opera exclusivamente como socio turístico online a través de la web ${host}. No organizamos viajes combinados, paquetes turísticos, servicios de alojamiento ni traslados. Nos limitamos única y exclusivamente a la promoción y venta de excursiones, actividades de ocio y entradas individuales de proveedores locales autorizados.`,
    fr: `PanaFera opère exclusivement en tant que partenaire touristique en ligne via le site ${host}. Nous n'organisons pas de voyages combinés, de forfaits touristiques, de services d'hébergement ni de transferts. Nous nous limitons uniquement et exclusivement à la promotion et à la vente d'excursions, d'activités de loisirs et de billets individuels auprès de prestataires locaux autorisés.`,
    pl: `PanaFera działa wyłącznie jako internetowy serwis partnerski w turystyce za pośrednictwem strony ${host}. Nie organizujemy wycieczek objazdowych, pakietów turystycznych, usług noclegowych ani transferów. Ograniczamy się wyłącznie do promocji i sprzedaży wycieczek, zajęć rekreacyjnych oraz pojedynczych biletów u autoryzowanych lokalnych dostawców.`,
    ru: `PanaFera работает исключительно как онлайн-сервис туристического партнёрства через сайт ${host}. Мы не организуем комбинированные поездки, туристические пакеты, услуги размещения и трансферы. Мы ограничиваемся исключительно продвижением и продажей экскурсий, досуговых мероприятий и отдельных билетов у авторизованных местных поставщиков.`,
    uk: `PanaFera працює виключно як онлайн-сервіс туристичного партнерства через сайт ${host}. Ми не організовуємо комбіновані подорожі, туристичні пакети, послуги розміщення та трансфери. Ми обмежуємося виключно просуванням і продажем екскурсій, дозвіллєвих заходів та окремих квитків у авторизованих місцевих постачальників.`,
    ua: `PanaFera працює виключно як онлайн-сервіс туристичного партнерства через сайт ${host}. Ми не організовуємо комбіновані подорожі, туристичні пакети, послуги розміщення та трансфери. Ми обмежуємося виключно просуванням і продажем екскурсій, дозвіллєвих заходів та окремих квитків у авторизованих місцевих постачальників.`,
  };
}

/** Footer nav column title (was «Quick Links»). */
const FOOTER_QUICK_LINKS = {
  de: "Links",
  en: "Links",
  es: "Enlaces",
  fr: "Liens",
  pl: "Linki",
  ru: "Ссылки",
  uk: "Посилання",
  ua: "Посилання",
};

function applyFooterLegalNoticePatches(translation) {
  const FOOTER_LEGAL_NOTICE = buildFooterLegalNotice();
  for (const [locale, notice] of Object.entries(FOOTER_LEGAL_NOTICE)) {
    if (!translation[locale]?.footer) continue;
    translation[locale].footer.legalNotice = notice;
    if (FOOTER_QUICK_LINKS[locale]) {
      translation[locale].footer.quickLinks = FOOTER_QUICK_LINKS[locale];
    }
  }
  if (translation.uk?.footer && translation.ua?.footer) {
    translation.ua.footer.legalNotice =
      FOOTER_LEGAL_NOTICE.ua ?? FOOTER_LEGAL_NOTICE.uk;
    translation.ua.footer.quickLinks =
      FOOTER_QUICK_LINKS.ua ?? FOOTER_QUICK_LINKS.uk;
  }
  return translation;
}

/** Legal notice page — partner clause only (intro stays in footer.legalNotice). */
const LEGAL_PAGE_INTERMEDIARY = {
  de: {
    title: "Rechtlicher Hinweis",
    backToHome: "Zur Startseite",
    intermediaryTitle: "Partnerbedingung",
    intermediaryText:
      "Der Nutzer akzeptiert und versteht, dass PanaFera ausschließlich als unabhängiger Partner zwischen dem Endkunden und den tatsächlichen Organisatoren der Aktivitäten (Ausflüge, Boote, Helikopter, Shows) tätig ist. PanaFera ist weder Eigentümer, Betreiber noch Beförderer dieser Leistungen und übernimmt daher keine unmittelbare Verantwortung für die Durchführung der Aktivitäten und organisiert keine verknüpften Leistungen über 24 Stunden hinaus. Jede Beschwerde zum Service ist an den direkten Anbieter der Aktivität zu richten.",
  },
  en: {
    title: "Legal Notice",
    backToHome: "Back to home",
    intermediaryTitle: "Partner Condition",
    intermediaryText:
      "The user accepts and understands that PanaFera acts solely and exclusively as an independent partner between the end customer and the actual organisers of the activities (excursions, boats, helicopters, shows). PanaFera is neither the owner, operator nor carrier of such services, and therefore does not assume direct responsibility for the performance of the activities nor does it organise linked services exceeding 24 hours. Any claim regarding the service must be directed to the direct provider of the activity.",
  },
  es: {
    title: "Aviso Legal",
    backToHome: "Volver al inicio",
    intermediaryTitle: "Condición de socio",
    intermediaryText:
      "El usuario acepta y comprende que PanaFera actúa única y exclusivamente en calidad de socio independiente entre el cliente final y los organizadores reales de las actividades (excursiones, barcos, helicópteros, espectáculos). PanaFera no es propietaria, ni operadora, ni transportista de dichos servicios, por lo tanto, no asume la responsabilidad directa de la ejecución de las actividades ni organiza servicios vinculados superiores a 24 horas. Toda reclamación sobre el servicio deberá dirigirse al proveedor directo de la actividad.",
  },
  fr: {
    title: "Mentions légales",
    backToHome: "Retour à l'accueil",
    intermediaryTitle: "Condition de partenariat",
    intermediaryText:
      "L'utilisateur accepte et comprend que PanaFera agit uniquement et exclusivement en qualité de partenaire indépendant entre le client final et les organisateurs réels des activités (excursions, bateaux, hélicoptères, spectacles). PanaFera n'est ni propriétaire, ni exploitant, ni transporteur de ces services ; elle n'assume donc pas la responsabilité directe de l'exécution des activités et n'organise pas de services liés dépassant 24 heures. Toute réclamation concernant le service doit être adressée au prestataire direct de l'activité.",
  },
  pl: {
    title: "Informacja prawna",
    backToHome: "Powrót do strony głównej",
    intermediaryTitle: "Warunek partnerstwa",
    intermediaryText:
      "Użytkownik akceptuje i rozumie, że PanaFera działa wyłącznie jako niezależny partner między klientem końcowym a rzeczywistymi organizatorami aktywności (wycieczki, łodzie, helikoptery, spektakle). PanaFera nie jest właścicielem, operatorem ani przewoźnikiem tych usług, dlatego nie ponosi bezpośredniej odpowiedzialności za realizację aktywności ani nie organizuje powiązanych usług przekraczających 24 godziny. Wszelkie reklamacje dotyczące usługi należy kierować bezpośrednio do dostawcy danej aktywności.",
  },
  ru: {
    title: "Правовое уведомление",
    backToHome: "На главную",
    intermediaryTitle: "Условие партнёрства",
    intermediaryText:
      "Пользователь принимает и понимает, что PanaFera действует исключительно как независимый партнёр между конечным клиентом и фактическими организаторами мероприятий (экскурсии, катера, вертолёты, шоу). PanaFera не является владельцем, оператором или перевозчиком таких услуг, поэтому не несёт прямой ответственности за исполнение мероприятий и не организует связанные услуги продолжительностью более 24 часов. Все претензии по услуге следует направлять непосредственно поставщику соответствующей активности.",
  },
  uk: {
    title: "Правове повідомлення",
    backToHome: "На головну",
    intermediaryTitle: "Умова партнерства",
    intermediaryText:
      "Користувач приймає та розуміє, що PanaFera діє виключно як незалежний партнер між кінцевим клієнтом і фактичними організаторами заходів (екскурсії, човни, гелікоптери, шоу). PanaFera не є власником, оператором чи перевізником таких послуг, тому не несе прямої відповідальності за виконання заходів і не організує пов’язані послуги тривалістю понад 24 години. Усі скарги щодо послуги слід надсилати безпосередньо постачальнику відповідної активності.",
  },
  ua: {
    title: "Правове повідомлення",
    backToHome: "На головну",
    intermediaryTitle: "Умова партнерства",
    intermediaryText:
      "Користувач приймає та розуміє, що PanaFera діє виключно як незалежний партнер між кінцевим клієнтом і фактичними організаторами заходів (екскурсії, човни, гелікоптери, шоу). PanaFera не є власником, оператором чи перевізником таких послуг, тому не несе прямої відповідальності за виконання заходів і не організує пов’язані послуги тривалістю понад 24 години. Усі скарги щодо послуги слід надсилати безпосередньо постачальнику відповідної активності.",
  },
};

function buildLegalPageBundle() {
  const legalPage = {};
  for (const [locale, patch] of Object.entries(LEGAL_PAGE_INTERMEDIARY)) {
    if (!patch) continue;
    legalPage[locale] = { ...patch };
  }
  if (legalPage.uk && !legalPage.ua) {
    legalPage.ua = { ...legalPage.uk };
  }
  return legalPage;
}

function applyLegalPagePatches(translation) {
  const legalPage = buildLegalPageBundle();
  for (const [locale, page] of Object.entries(legalPage)) {
    if (!translation[locale]) continue;
    translation[locale].legalPage = page;
  }
  return translation;
}

function writeLegalPageJson() {
  const filePath = path.join(I18N_DIR, "legalPage.json");
  fs.writeFileSync(
    filePath,
    JSON.stringify(buildLegalPageBundle(), null, 2),
    "utf8"
  );
  console.log("✅ legalPage.json обновлён (правовая страница)");
}

function applyExcursionsIntermediaryPatches(translation) {
  for (const [locale, notice] of Object.entries(EXCURSIONS_INTERMEDIARY_NOTICE)) {
    if (!translation[locale]) continue;
    if (translation[locale].sections?.excursions) {
      translation[locale].sections.excursions.intermediaryNotice = notice;
    }
    translation[locale].intermediaryNotice = notice;
  }
  if (translation.uk && translation.ua) {
    const notice =
      EXCURSIONS_INTERMEDIARY_NOTICE.ua ?? EXCURSIONS_INTERMEDIARY_NOTICE.uk;
    if (translation.ua.sections?.excursions) {
      translation.ua.sections.excursions.intermediaryNotice = notice;
    }
    translation.ua.intermediaryNotice = notice;
  }
  return translation;
}

/** Label for hero tab selector (accommodation / cars / tours). */
const HERO_LEISURE_LABEL = {
  de: "Erholung",
  en: "Leisure",
  es: "Ocio",
  fr: "Loisirs",
  pl: "Wypoczynek",
  ru: "Отдых",
  uk: "Відпочинок",
  ua: "Відпочинок",
};

/** Main hero H1 — Tenerife island search only (worldwide block has its own heading). */
const HERO_TENERIFE_TITLE = {
  de: "Buchen Sie Erholung auf Teneriffa",
  en: "Book your leisure on Tenerife",
  es: "Reserva tu ocio en Tenerife",
  fr: "Réservez vos loisirs à Tenerife",
  pl: "Zarezerwuj wypoczynek na Teneryfie",
  ru: "Бронируйте отдых на Тенерифе",
  uk: "Бронюйте відпочинок на Тенеріфі",
  ua: "Бронюйте відпочинок на Тенеріфі",
};

/** Catalog filter toggle — not always present in the Strapi translation docs. */
const CATALOG_FILTER_MORE = {
  de: {
    showMoreFilters: "Mehr Filter anzeigen",
    showLessFilters: "Weniger Filter anzeigen",
  },
  en: {
    showMoreFilters: "Show more filters",
    showLessFilters: "Show less filters",
  },
  es: {
    showMoreFilters: "Mostrar más filtros",
    showLessFilters: "Mostrar menos filtros",
  },
  fr: {
    showMoreFilters: "Afficher plus de filtres",
    showLessFilters: "Afficher moins de filtres",
  },
  pl: {
    showMoreFilters: "Pokaż więcej filtrów",
    showLessFilters: "Pokaż mniej filtrów",
  },
  ru: {
    showMoreFilters: "Показать больше фильтров",
    showLessFilters: "Показать меньше фильтров",
  },
  uk: {
    showMoreFilters: "Показати більше фільтрів",
    showLessFilters: "Показати менше фільтрів",
  },
};

function applyCatalogFilterMorePatches(translation) {
  if (!translation || typeof translation !== "object") return translation;
  for (const [locale, labels] of Object.entries(CATALOG_FILTER_MORE)) {
    if (!translation[locale] || typeof translation[locale] !== "object") {
      continue;
    }
    translation[locale].showMoreFilters = labels.showMoreFilters;
    translation[locale].showLessFilters = labels.showLessFilters;
  }
  return translation;
}

/** Homepage world-tours CTA (redirects to /world-tours). */
const HERO_WORLD_TOURS_HINT = {
  de: "Um zur Seite aller Touren zu gelangen, klicken Sie auf «Finden»",
  en: "To go to the page with all tours, click Find",
  es: "Para ir a la página con todos los tours, pulse «Buscar»",
  fr: "Pour accéder à la page de tous les circuits, cliquez sur «Trouver»",
  pl: "Aby przejść na stronę wszystkich turów, kliknij «Znajdź»",
  ru: "Для перехода на страницу всех туров нажмите «Найти»",
  uk: "Для переходу на сторінку всіх турів натисніть «Знайти»",
  ua: "Для переходу на сторінку всіх турів натисніть «Знайти»",
};

const HERO_WORLD_TOURS = {
  de: {
    heading: "System zur weltweiten Tour-Suche und -Buchung",
    title: "Toursuche",
    hint: HERO_WORLD_TOURS_HINT.de,
    search: HERO_SEARCH_BUTTON.de,
  },
  en: {
    heading: "Worldwide tour search and booking system",
    title: "Search for a tour",
    hint: HERO_WORLD_TOURS_HINT.en,
    search: HERO_SEARCH_BUTTON.en,
  },
  es: {
    heading: "Sistema de búsqueda y reserva de tours en todo el mundo",
    title: "Buscar tour",
    hint: HERO_WORLD_TOURS_HINT.es,
    search: HERO_SEARCH_BUTTON.es,
  },
  fr: {
    heading: "Système de recherche et de réservation de circuits dans le monde",
    title: "Recherche de circuit",
    hint: HERO_WORLD_TOURS_HINT.fr,
    search: HERO_SEARCH_BUTTON.fr,
  },
  pl: {
    heading: "System wyszukiwania i rezerwacji tourów na całym świecie",
    title: "Wyszukiwarka tourów",
    hint: HERO_WORLD_TOURS_HINT.pl,
    search: HERO_SEARCH_BUTTON.pl,
  },
  ru: {
    heading: "Система поиска и бронирования туров по всему миру",
    title: "Поиск тура",
    hint: HERO_WORLD_TOURS_HINT.ru,
    search: HERO_SEARCH_BUTTON.ru,
  },
  uk: {
    heading: "Система пошуку і бронювання турів по всьому світу",
    title: "Пошук туру",
    hint: HERO_WORLD_TOURS_HINT.uk,
    search: HERO_SEARCH_BUTTON.uk,
  },
  ua: {
    heading: "Система пошуку і бронювання турів по всьому світу",
    title: "Пошук туру",
    hint: HERO_WORLD_TOURS_HINT.ua,
    search: HERO_SEARCH_BUTTON.ua,
  },
};

const FAQ_BOOKING = {
  de: {
    question: "Warum ist eine Buchung bei uns günstiger als bei Booking?",
    answer:
      "In den meisten Fällen ist die direkte Buchung günstiger als bei Booking. Den Preis rechnen wir nach Ihren Daten und Nächten und nennen ihn vor der Zahlung. Das gilt nicht für jede Unterkunft.\n\nUnterkunft, Transfer, Auto und Ausflüge klären Sie in einem Gespräch. Das Team ist auf Teneriffa: Schreiben Sie per WhatsApp oder Telegram, wir beraten oder kommen vorbei. Ein Manager bleibt bis zur Abreise erreichbar. Eine Anzahlung per Karte, Apple Pay oder Google Pay hält die Daten für Sie.",
  },
  en: {
    question: "Why is booking with you better value than on Booking?",
    answer:
      "In most cases booking direct costs less than on Booking. We calculate the price for your dates and nights and tell you before you pay. That is not true for every stay.\n\nYou arrange the stay, transfer, car and excursions in one conversation. The team is on Tenerife: message us on WhatsApp or Telegram and we will advise you or come over. One manager stays in touch until you leave. A prepayment by card, Apple Pay or Google Pay keeps the dates for you.",
  },
  es: {
    question: "¿Por qué reservar con vosotros sale más rentable que en Booking?",
    answer:
      "En la mayoría de los casos reservar directamente sale más barato que en Booking. Calculamos el precio según sus fechas y noches y se lo decimos antes de pagar. No es así en todos los alojamientos.\n\nAlojamiento, traslado, coche y excursiones se organizan en una sola conversación. El equipo está en Tenerife: escríbanos por WhatsApp o Telegram y le orientamos o vamos. Un gestor sigue el viaje hasta la salida. La reserva se cierra con un prepago con tarjeta, Apple Pay o Google Pay.",
  },
  fr: {
    question: "Pourquoi réserver chez vous est-il plus avantageux que sur Booking ?",
    answer:
      "Dans la plupart des cas, réserver en direct coûte moins cher que sur Booking. Nous calculons le prix selon vos dates et le nombre de nuits et nous vous le donnons avant le paiement. Ce n’est pas le cas pour chaque logement.\n\nLogement, transfert, voiture et excursions se règlent dans une seule conversation. L’équipe est à Tenerife : écrivez sur WhatsApp ou Telegram, nous vous conseillons ou nous passons. Un responsable reste joignable jusqu’au départ. Un acompte par carte, Apple Pay ou Google Pay bloque les dates pour vous.",
  },
  pl: {
    question: "Dlaczego rezerwacja u was jest korzystniejsza niż na Bookingu?",
    answer:
      "W większości przypadków rezerwacja bezpośrednio wychodzi taniej niż na Bookingu. Cenę liczymy według dat i liczby nocy i podajemy ją przed płatnością. Nie dotyczy to każdego noclegu.\n\nNocleg, transfer, samochód i wycieczki ustala się w jednej rozmowie. Zespół jest na Teneryfie: napisz na WhatsApp lub Telegram, podpowiemy albo przyjedziemy. Jeden opiekun jest w kontakcie do wyjazdu. Daty zostają przy was po przedpłacie kartą, Apple Pay lub Google Pay.",
  },
  ru: {
    question: "Почему бронировать у вас выгоднее, чем на Booking?",
    answer:
      "В большинстве случаев напрямую дешевле, чем на Booking. Цену считаем по вашим датам и числу ночей и называем до оплаты. Так не у каждого жилья.\n\nЖильё, трансфер, машина и экскурсии собираются в одном разговоре. Команда на Тенерифе: напишите в WhatsApp или Telegram — подскажем или приедем. Один менеджер на связи до отъезда. Даты закрываются предоплатой картой, Apple Pay или Google Pay.",
  },
  uk: {
    question: "Чому бронювати у вас вигідніше, ніж на Booking?",
    answer:
      "У більшості випадків напряму дешевше, ніж на Booking. Ціну рахуємо за вашими датами і кількістю ночей і називаємо до оплати. Так не з кожним житлом.\n\nЖитло, трансфер, авто і екскурсії збираються в одній розмові. Команда на Тенерифе: напишіть у WhatsApp або Telegram — підкажемо або приїдемо. Один менеджер на зв’язку до від’їзду. Дати закриваються передоплатою карткою, Apple Pay або Google Pay.",
  },
  ua: {
    question: "Чому бронювати у вас вигідніше, ніж на Booking?",
    answer:
      "У більшості випадків напряму дешевше, ніж на Booking. Ціну рахуємо за вашими датами і кількістю ночей і називаємо до оплати. Так не з кожним житлом.\n\nЖитло, трансфер, авто і екскурсії збираються в одній розмові. Команда на Тенерифе: напишіть у WhatsApp або Telegram — підкажемо або приїдемо. Один менеджер на зв’язку до від’їзду. Дати закриваються передоплатою карткою, Apple Pay або Google Pay.",
  },
};

const VIEW_ON_GOOGLE_MAPS = {
  de: "In Google Maps ansehen",
  en: "View on Google Maps",
  es: "Ver en Google Maps",
  fr: "Voir sur Google Maps",
  pl: "Zobacz w Google Maps",
  ru: "Открыть в Google Maps",
  uk: "Відкрити в Google Maps",
  ua: "Відкрити в Google Maps",
};

function applyApartmentDetailPatches(translation) {
  for (const [locale, label] of Object.entries(VIEW_ON_GOOGLE_MAPS)) {
    if (!translation[locale]) continue;
    translation[locale].viewOnGoogleMaps = label;
  }
  if (translation.uk && !translation.ua) {
    translation.ua = { ...translation.uk, viewOnGoogleMaps: VIEW_ON_GOOGLE_MAPS.ua };
  }
  return translation;
}

function applyMainLocalePatches(translation) {
  for (const [locale, taglines] of Object.entries(HERO_TOUR_TAGLINES)) {
    if (translation[locale]?.hero) {
      translation[locale].hero.tourTaglines = taglines;
      if (HERO_SEARCH_BUTTON[locale]) {
        translation[locale].hero.search = HERO_SEARCH_BUTTON[locale];
        translation[locale].hero.searchGlobalTours =
          HERO_SEARCH_GLOBAL_TOURS[locale];
      }
      if (HERO_WORLD_TOURS[locale]) {
        translation[locale].hero.worldTours = {
          ...HERO_WORLD_TOURS[locale],
          search:
            HERO_SEARCH_GLOBAL_TOURS[locale] ?? HERO_WORLD_TOURS[locale].search,
        };
      }
      if (HERO_TENERIFE_TITLE[locale]) {
        translation[locale].hero.title = HERO_TENERIFE_TITLE[locale];
      }
      if (HERO_LEISURE_LABEL[locale]) {
        translation[locale].hero.leisure = HERO_LEISURE_LABEL[locale];
      }
    }
  }
  if (translation.uk?.hero && translation.ua?.hero) {
    translation.ua.hero.search =
      HERO_SEARCH_BUTTON.ua ?? HERO_SEARCH_BUTTON.uk;
    translation.ua.hero.searchGlobalTours =
      HERO_SEARCH_GLOBAL_TOURS.ua ?? HERO_SEARCH_GLOBAL_TOURS.uk;
    translation.ua.hero.worldTours = {
      ...(HERO_WORLD_TOURS.ua ?? HERO_WORLD_TOURS.uk),
      search:
        HERO_SEARCH_GLOBAL_TOURS.ua ??
        HERO_SEARCH_GLOBAL_TOURS.uk ??
        (HERO_WORLD_TOURS.ua ?? HERO_WORLD_TOURS.uk).search,
    };
    translation.ua.hero.title =
      HERO_TENERIFE_TITLE.ua ?? HERO_TENERIFE_TITLE.uk;
    translation.ua.hero.leisure =
      HERO_LEISURE_LABEL.ua ?? HERO_LEISURE_LABEL.uk;
  }
  if (translation.uk && !translation.ua) {
    translation.ua = JSON.parse(JSON.stringify(translation.uk));
  }
  for (const [locale, copy] of Object.entries(FAQ_BOOKING)) {
    if (!translation[locale]) continue;
    translation[locale].faq = translation[locale].faq || {};
    translation[locale].faq.preBook = copy;
  }

  const enHero = translation.en?.hero;
  if (enHero) {
    if (enHero.tabs) {
      enHero.tabs.accommodation = "Stays";
      enHero.tabs.excursions = "Tours";
    }
    enHero.subtitle = "Find stays, tours or car rental";
    if (enHero.accommodation) {
      enHero.accommodation.title = "Stays";
    }
    if (enHero.excursions) {
      enHero.excursions.title = "Tours";
      enHero.excursions.type = "Type of tour";
      if (enHero.excursions.types?.[0]) {
        enHero.excursions.types[0].label = "All tours";
      }
    }
  }
  if (translation.en?.navigation) {
    translation.en.navigation.accommodation = "Stays";
    translation.en.navigation.excursions = "Tours";
  }
  if (translation.en?.sections?.excursions) {
    translation.en.sections.excursions.title = "Popular Tours";
  }
  if (translation.en?.sections?.accommodation) {
    translation.en.sections.accommodation.subtitle =
      "Find your perfect stay in Tenerife";
  }

  return translation;
}

/**
 * Функция для получения всех переводов из Strapi
 */
async function fetchAllTranslations() {
  console.log("🔄 Загружаем все переводы из Strapi...");

  try {
    const headers = {
      "Content-Type": "application/json",
    };

    if (API_TOKEN) {
      headers["Authorization"] = `Bearer ${API_TOKEN}`;
    }

    // Получаем все записи без пагинации
    const response = await fetch(`${API_URL}/api/translations`, {
      headers,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`✅ Получено ${data.data?.length || 0} записей переводов`);

    return data.data || [];
  } catch (error) {
    console.error("❌ Ошибка при загрузке переводов:", error.message);
    throw error;
  }
}

/**
 * Функция для создания безопасного имени файла
 */
function createSafeFileName(name) {
  // Заменяем недопустимые символы на подчеркивания
  return name
    .replace(/[<>:"/\\|?*]/g, "_")
    .replace(/\s+/g, "_")
    .toLowerCase();
}

/**
 * Функция для сохранения всех переводов в папку i18n
 */
async function saveAllTranslations(translationsData) {
  console.log("🔄 Сохраняем все переводы в папку i18n...");

  try {
    // Создаем директорию, если она не существует
    if (!fs.existsSync(I18N_DIR)) {
      fs.mkdirSync(I18N_DIR, { recursive: true });
    }

    // Сохраняем все переводы как есть в файл translations.json (для резервной копии)
    const translationsJsonPath = path.join(I18N_DIR, "translations.json");
    fs.writeFileSync(
      translationsJsonPath,
      JSON.stringify(translationsData, null, 2),
      "utf8"
    );
    console.log("✅ translations.json сохранен (резервная копия)");

    // Создаем отдельные файлы для каждой записи
    let savedFiles = 0;

    for (const record of translationsData) {
      const name = record.Name || record.name || `translation_${record.id}`;
      let translation = record.translation || {};

      // Создаем безопасное имя файла
      const safeFileName = createSafeFileName(name);
      const filePath = path.join(I18N_DIR, `${safeFileName}.json`);

      if (safeFileName === "main") {
        translation = applyMainLocalePatches(translation);
        translation = applyFooterLegalNoticePatches(translation);
        translation = applyLegalPagePatches(translation);
      }
      if (
        safeFileName === "main" ||
        safeFileName === "tours" ||
        safeFileName === "tourdetail"
      ) {
        translation = applyExcursionsIntermediaryPatches(translation);
      }
      if (
        safeFileName === "apartments" ||
        safeFileName === "cars" ||
        safeFileName === "tours"
      ) {
        translation = applyCatalogFilterMorePatches(translation);
      }
      if (safeFileName === "apartmentdetail") {
        translation = applyApartmentDetailPatches(translation);
      }

      // Сохраняем только содержимое поля translation
      fs.writeFileSync(filePath, JSON.stringify(translation, null, 2), "utf8");

      console.log(`✅ ${safeFileName}.json сохранен (Name: "${name}")`);
      savedFiles++;
    }

    writeLegalPageJson();

    console.log(`📁 Всего сохранено файлов: ${savedFiles}`);
    console.log(`📁 Файлы сохранены в: ${I18N_DIR}`);
  } catch (error) {
    console.error("❌ Ошибка при сохранении файлов:", error.message);
    throw error;
  }
}

/**
 * Основная функция
 */
async function main() {
  console.log("🚀 Запуск скрипта скачивания переводов...");
  console.log(`📍 API URL: ${API_URL}`);
  console.log(`🔑 API Token: ${API_TOKEN ? "установлен" : "не установлен"}`);

  try {
    // Загружаем все переводы из Strapi
    const translationsData = await fetchAllTranslations();

    if (translationsData.length === 0) {
      console.warn(
        "⚠️  Не получено ни одного перевода. Проверьте настройки API."
      );
      return;
    }

    // Сохраняем все переводы как есть
    await saveAllTranslations(translationsData);

    console.log("🎉 Скрипт успешно завершен!");
    console.log(`📊 Скачано записей: ${translationsData.length}`);
  } catch (error) {
    console.warn("⚠️ Не удалось загрузить переводы из Strapi:", error.message);
    // Check if existing translation files are available as fallback
    if (fs.existsSync(I18N_DIR) && fs.readdirSync(I18N_DIR).some(f => f.endsWith('.json'))) {
      console.warn("⚠️ Используем существующие файлы переводов из репозитория.");
    } else {
      console.error("💥 Нет существующих файлов переводов для fallback. Сборка прервана.");
      process.exit(1);
    }
  }
}

// Запускаем скрипт
if (require.main === module) {
  main();
}

module.exports = {
  fetchAllTranslations,
  saveAllTranslations,
  createSafeFileName,
};
