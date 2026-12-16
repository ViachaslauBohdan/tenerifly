import { localeContentKey } from "@/lib/locale";
import type { Locale } from "@/types/locale";
import type { AuthorTour, AuthorTourUi, Bundle } from "@/features/author-tours/types";

const RU_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Авторский тур на Тенерифе — 8 дней",
  summary:
    "Готовый маршрут: океан, Маска, Siam Park, яхта, Loro Parque и закат на Тейде. Встречают в аэропорту, проживание и переезды уже включены.",
  highlights: [
    "Встреча в аэропорту и заселение в апартаменты",
    "Ущелье Маска и ужин с канарской кухней",
    "Siam Park и шоу фламенко",
    "Яхта: киты и дельфины",
    "Loro Parque, ботанический сад и Пуэрто-де-ла-Крус",
    "Тейде, канатная дорога и закат над облаками",
  ],
  program: [
    "День 1. Встреча в аэропорту, трансфер и заселение в апартаменты на 2–4 человека.",
    "День 2. Утро на пляже, ущелье Маска, ужин с блюдами канарской кухни.",
    "День 3. Siam Park, вечером прогулка по набережной.",
    "День 4. Пляж Playa de Fañabé, вечером шоу фламенко.",
    "День 5. Прогулка на яхте с обедом и напитками, Лас-Америкас.",
    "День 6. Loro Parque, ботанический сад и Пуэрто-де-ла-Крус.",
    "День 7. Пляж, вулкан Тейде и закат над облаками.",
    "День 8. Выселение и трансфер в аэропорт.",
  ],
  included: [
    "Проживание в апартаментах",
    "Трансферы по программе",
    "Сопровождение гида",
    "Экскурсионная программа",
  ],
  excluded: ["Авиаперелёт", "Питание"],
};

const RU_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 пляжей Тенерифе за 7 дней",
  summary:
    "Неделя у океана: семь пляжей, Маска, Тейде и прогулка на яхте. Проживание рядом с океаном и трансферы уже в цене.",
  highlights: [
    "7 дней — 7 разных пляжей",
    "Ущелье Маска",
    "Вулкан Тейде и закат",
    "Яхта: киты и дельфины",
  ],
  program: [
    "Семь разных пляжей Тенерифе за неделю.",
    "Экскурсия в ущелье Маска.",
    "Поездка к вулкану Тейде и закат.",
    "Прогулка на яхте с возможностью увидеть китов и дельфинов.",
  ],
  included: [
    "Трансфер из аэропорта и обратно",
    "Трансферы ко всем пляжам по программе",
    "Экскурсии: Маска и Тейде",
    "Прогулка на яхте",
    "Проживание в апартаментах рядом с океаном",
  ],
  excluded: ["Перелёт", "Питание"],
};

const UK_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Авторський тур на Тенерифе — 8 днів",
  summary:
    "Готовий маршрут: океан, Маска, Siam Park, яхта, Loro Parque і захід сонця на Тейде. Зустрічають в аеропорту, проживання та переїзди вже включені.",
  highlights: [
    "Зустріч в аеропорту і заселення в апартаменти",
    "Ущелина Маска і вечеря з канарською кухнею",
    "Siam Park і шоу фламенко",
    "Яхта: кити і дельфіни",
    "Loro Parque, ботанічний сад і Пуерто-де-ла-Крус",
    "Тейде, канатна дорога і захід сонця над хмарами",
  ],
  program: [
    "День 1. Зустріч в аеропорту, трансфер і заселення в апартаменти на 2–4 особи.",
    "День 2. Ранок на пляжі, ущелина Маска, вечеря зі стравами канарської кухні.",
    "День 3. Siam Park, увечері прогулянка набережною.",
    "День 4. Пляж Playa de Fañabé, увечері шоу фламенко.",
    "День 5. Прогулянка на яхті з обідом і напоями, Лас-Америкас.",
    "День 6. Loro Parque, ботанічний сад і Пуерто-де-ла-Крус.",
    "День 7. Пляж, вулкан Тейде і захід сонця над хмарами.",
    "День 8. Виселення і трансфер в аеропорт.",
  ],
  included: [
    "Проживання в апартаментах",
    "Трансфери за програмою",
    "Супровід гіда",
    "Екскурсійна програма",
  ],
  excluded: ["Авіапереліт", "Харчування"],
};

const UK_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 пляжів Тенерифе за 7 днів",
  summary:
    "Тиждень біля океану: сім пляжів, Маска, Тейде і прогулянка на яхті. Проживання поруч з океаном і трансфери вже в ціні.",
  highlights: [
    "7 днів — 7 різних пляжів",
    "Ущелина Маска",
    "Вулкан Тейде і захід сонця",
    "Яхта: кити і дельфіни",
  ],
  program: [
    "Сім різних пляжів Тенерифе за тиждень.",
    "Екскурсія в ущелину Маска.",
    "Поїздка до вулкана Тейде і захід сонця.",
    "Прогулянка на яхті з можливістю побачити китів і дельфінів.",
  ],
  included: [
    "Трансфер з аеропорту і назад",
    "Трансфери до всіх пляжів за програмою",
    "Екскурсії: Маска і Тейде",
    "Прогулянка на яхті",
    "Проживання в апартаментах поруч з океаном",
  ],
  excluded: ["Переліт", "Харчування"],
};

const EN_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Tenerife author tour — 8 days",
  summary:
    "A set route: the ocean, Masca, Siam Park, a yacht, Loro Parque and sunset on Teide. Airport pickup, stay and transfers are included.",
  highlights: [
    "Airport pickup and apartment check-in",
    "Masca gorge and a Canarian dinner",
    "Siam Park and a flamenco show",
    "Yacht: whales and dolphins",
    "Loro Parque, botanic garden and Puerto de la Cruz",
    "Teide cable car and sunset above the clouds",
  ],
  program: [
    "Day 1. Airport pickup, transfer and check-in to a 2–4 person apartment.",
    "Day 2. Morning on the beach, Masca gorge, Canarian dinner.",
    "Day 3. Siam Park, evening walk on the promenade.",
    "Day 4. Playa de Fañabé, flamenco show in the evening.",
    "Day 5. Yacht trip with lunch and drinks, Las Américas.",
    "Day 6. Loro Parque, botanic garden and Puerto de la Cruz.",
    "Day 7. Beach, Mount Teide and sunset above the clouds.",
    "Day 8. Check-out and transfer to the airport.",
  ],
  included: [
    "Apartment stay",
    "Transfers on the programme",
    "Guide",
    "Excursion programme",
  ],
  excluded: ["Flights", "Meals"],
};

const EN_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 Tenerife beaches in 7 days",
  summary:
    "A week by the ocean: seven beaches, Masca, Teide and a yacht trip. Stay by the sea and transfers are included.",
  highlights: [
    "7 days — 7 different beaches",
    "Masca gorge",
    "Mount Teide and sunset",
    "Yacht: whales and dolphins",
  ],
  program: [
    "Seven different Tenerife beaches in one week.",
    "Excursion to Masca gorge.",
    "Trip to Mount Teide and sunset.",
    "Yacht trip with a chance to see whales and dolphins.",
  ],
  included: [
    "Airport transfers both ways",
    "Transfers to every beach on the programme",
    "Excursions: Masca and Teide",
    "Yacht trip",
    "Apartment by the ocean",
  ],
  excluded: ["Flights", "Meals"],
};

const PL_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Autorska wycieczka na Teneryfę — 8 dni",
  summary:
    "Gotowa trasa: ocean, Masca, Siam Park, jacht, Loro Parque i zachód słońca na Teide. Odbiór z lotniska, zakwaterowanie i transfery są już w cenie.",
  highlights: [
    "Odbiór z lotniska i zakwaterowanie w apartamencie",
    "Wąwóz Masca i kolacja z kuchnią kanaryjską",
    "Siam Park i pokaz flamenco",
    "Jacht: wieloryby i delfiny",
    "Loro Parque, ogród botaniczny i Puerto de la Cruz",
    "Kolejka linowa na Teide i zachód słońca ponad chmurami",
  ],
  program: [
    "Dzień 1. Odbiór z lotniska, transfer i zakwaterowanie w apartamencie dla 2–4 osób.",
    "Dzień 2. Poranek na plaży, wąwóz Masca, kolacja z daniami kuchni kanaryjskiej.",
    "Dzień 3. Siam Park, wieczorny spacer promenadą.",
    "Dzień 4. Plaża Playa de Fañabé, wieczorem pokaz flamenco.",
    "Dzień 5. Rejs jachtem z obiadem i napojami, Las Américas.",
    "Dzień 6. Loro Parque, ogród botaniczny i Puerto de la Cruz.",
    "Dzień 7. Plaża, wulkan Teide i zachód słońca ponad chmurami.",
    "Dzień 8. Wymeldowanie i transfer na lotnisko.",
  ],
  included: [
    "Zakwaterowanie w apartamencie",
    "Transfery zgodnie z programem",
    "Opieka przewodnika",
    "Program wycieczek",
  ],
  excluded: ["Przelot", "Wyżywienie"],
};

const PL_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 plaż Teneryfy w 7 dni",
  summary:
    "Tydzień nad oceanem: siedem plaż, Masca, Teide i rejs jachtem. Zakwaterowanie blisko oceanu i transfery są w cenie.",
  highlights: [
    "7 dni — 7 różnych plaż",
    "Wąwóz Masca",
    "Wulkan Teide i zachód słońca",
    "Jacht: wieloryby i delfiny",
  ],
  program: [
    "Siedem różnych plaż Teneryfy w jeden tydzień.",
    "Wycieczka do wąwozu Masca.",
    "Wyprawa na wulkan Teide i zachód słońca.",
    "Rejs jachtem z możliwością obserwacji wielorybów i delfinów.",
  ],
  included: [
    "Transfer z lotniska i na lotnisko",
    "Transfery na wszystkie plaże z programu",
    "Wycieczki: Masca i Teide",
    "Rejs jachtem",
    "Zakwaterowanie w apartamencie blisko oceanu",
  ],
  excluded: ["Przelot", "Wyżywienie"],
};

const DE_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Teneriffa-Autorenreise — 8 Tage",
  summary:
    "Fertige Route: Ozean, Masca, Siam Park, Yacht, Loro Parque und Sonnenuntergang am Teide. Flughafentransfer, Unterkunft und Transfers sind inklusive.",
  highlights: [
    "Abholung am Flughafen und Check-in im Apartment",
    "Masca-Schlucht und kanarisches Abendessen",
    "Siam Park und Flamenco-Show",
    "Yacht: Wale und Delfine",
    "Loro Parque, Botanischer Garten und Puerto de la Cruz",
    "Teide-Seilbahn und Sonnenuntergang über den Wolken",
  ],
  program: [
    "Tag 1. Abholung am Flughafen, Transfer und Check-in im Apartment für 2–4 Personen.",
    "Tag 2. Vormittag am Strand, Masca-Schlucht, kanarisches Abendessen.",
    "Tag 3. Siam Park, abends Spaziergang an der Promenade.",
    "Tag 4. Strand Playa de Fañabé, abends Flamenco-Show.",
    "Tag 5. Yachtausflug mit Mittagessen und Getränken, Las Américas.",
    "Tag 6. Loro Parque, Botanischer Garten und Puerto de la Cruz.",
    "Tag 7. Strand, Vulkan Teide und Sonnenuntergang über den Wolken.",
    "Tag 8. Check-out und Transfer zum Flughafen.",
  ],
  included: [
    "Unterkunft im Apartment",
    "Transfers laut Programm",
    "Reiseleitung",
    "Ausflugsprogramm",
  ],
  excluded: ["Flüge", "Verpflegung"],
};

const DE_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 Strände Teneriffas in 7 Tagen",
  summary:
    "Eine Woche am Ozean: sieben Strände, Masca, Teide und ein Yachtausflug. Unterkunft am Meer und Transfers sind inklusive.",
  highlights: [
    "7 Tage — 7 verschiedene Strände",
    "Masca-Schlucht",
    "Vulkan Teide und Sonnenuntergang",
    "Yacht: Wale und Delfine",
  ],
  program: [
    "Sieben verschiedene Strände Teneriffas in einer Woche.",
    "Ausflug in die Masca-Schlucht.",
    "Fahrt zum Vulkan Teide und Sonnenuntergang.",
    "Yachtausflug mit der Chance, Wale und Delfine zu sehen.",
  ],
  included: [
    "Flughafentransfers hin und zurück",
    "Transfers zu allen Stränden im Programm",
    "Ausflüge: Masca und Teide",
    "Yachtausflug",
    "Apartment in Meeresnähe",
  ],
  excluded: ["Flüge", "Verpflegung"],
};

const ES_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Tour de autor por Tenerife — 8 días",
  summary:
    "Ruta organizada: océano, Masca, Siam Park, yate, Loro Parque y atardecer en el Teide. Recogida en el aeropuerto, alojamiento y traslados incluidos.",
  highlights: [
    "Recogida en el aeropuerto y llegada al apartamento",
    "Barranco de Masca y cena de cocina canaria",
    "Siam Park y espectáculo de flamenco",
    "Yate: ballenas y delfines",
    "Loro Parque, jardín botánico y Puerto de la Cruz",
    "Teleférico del Teide y atardecer sobre las nubes",
  ],
  program: [
    "Día 1. Recogida en el aeropuerto, traslado y entrada al apartamento para 2–4 personas.",
    "Día 2. Mañana en la playa, barranco de Masca y cena de cocina canaria.",
    "Día 3. Siam Park y paseo nocturno por el paseo marítimo.",
    "Día 4. Playa de Fañabé y espectáculo de flamenco por la noche.",
    "Día 5. Paseo en yate con almuerzo y bebidas, Las Américas.",
    "Día 6. Loro Parque, jardín botánico y Puerto de la Cruz.",
    "Día 7. Playa, volcán Teide y atardecer sobre las nubes.",
    "Día 8. Salida del apartamento y traslado al aeropuerto.",
  ],
  included: [
    "Alojamiento en apartamento",
    "Traslados según programa",
    "Guía acompañante",
    "Programa de excursiones",
  ],
  excluded: ["Vuelos", "Comidas"],
};

const ES_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 playas de Tenerife en 7 días",
  summary:
    "Una semana junto al océano: siete playas, Masca, Teide y paseo en yate. Alojamiento cerca del mar y traslados incluidos.",
  highlights: [
    "7 días — 7 playas diferentes",
    "Barranco de Masca",
    "Volcán Teide y atardecer",
    "Yate: ballenas y delfines",
  ],
  program: [
    "Siete playas diferentes de Tenerife en una semana.",
    "Excursión al barranco de Masca.",
    "Visita al volcán Teide y puesta de sol.",
    "Paseo en yate con posibilidad de ver ballenas y delfines.",
  ],
  included: [
    "Traslados desde y hacia el aeropuerto",
    "Traslados a todas las playas del programa",
    "Excursiones: Masca y Teide",
    "Paseo en yate",
    "Apartamento cerca del océano",
  ],
  excluded: ["Vuelos", "Comidas"],
};

const FR_EIGHT: AuthorTour = {
  id: "tenerife-8-days",
  days: 8,
  priceEur: 700,
  title: "Circuit d'auteur à Tenerife — 8 jours",
  summary:
    "Itinéraire clé en main : océan, Masca, Siam Park, yacht, Loro Parque et coucher de soleil au Teide. Accueil à l'aéroport, hébergement et transferts inclus.",
  highlights: [
    "Accueil à l'aéroport et installation en appartement",
    "Gorges de Masca et dîner de cuisine canarienne",
    "Siam Park et spectacle de flamenco",
    "Yacht : baleines et dauphins",
    "Loro Parque, jardin botanique et Puerto de la Cruz",
    "Téléphérique du Teide et coucher de soleil au-dessus des nuages",
  ],
  program: [
    "Jour 1. Accueil à l'aéroport, transfert et installation dans un appartement pour 2–4 personnes.",
    "Jour 2. Matinée à la plage, gorges de Masca et dîner canarien.",
    "Jour 3. Siam Park, balade en soirée sur la promenade.",
    "Jour 4. Plage de Playa de Fañabé, spectacle de flamenco le soir.",
    "Jour 5. Sortie en yacht avec déjeuner et boissons, Las Américas.",
    "Jour 6. Loro Parque, jardin botanique et Puerto de la Cruz.",
    "Jour 7. Plage, volcan Teide et coucher de soleil au-dessus des nuages.",
    "Jour 8. Départ et transfert vers l'aéroport.",
  ],
  included: [
    "Hébergement en appartement",
    "Transferts selon le programme",
    "Accompagnement par un guide",
    "Programme d'excursions",
  ],
  excluded: ["Vols", "Repas"],
};

const FR_BEACHES: AuthorTour = {
  id: "seven-beaches",
  days: 7,
  priceEur: 500,
  title: "7 plages de Tenerife en 7 jours",
  summary:
    "Une semaine au bord de l'océan : sept plages, Masca, le Teide et une sortie en yacht. Hébergement près de l'océan et transferts inclus.",
  highlights: [
    "7 jours — 7 plages différentes",
    "Gorges de Masca",
    "Volcan Teide et coucher de soleil",
    "Yacht : baleines et dauphins",
  ],
  program: [
    "Sept plages différentes de Tenerife en une semaine.",
    "Excursion aux gorges de Masca.",
    "Sortie au volcan Teide et coucher de soleil.",
    "Croisière en yacht avec possibilité d'observer baleines et dauphins.",
  ],
  included: [
    "Transferts aéroport aller-retour",
    "Transferts vers toutes les plages du programme",
    "Excursions : Masca et Teide",
    "Sortie en yacht",
    "Appartement près de l'océan",
  ],
  excluded: ["Vols", "Repas"],
};

const BUNDLES: Record<string, Bundle> = {
  ru: {
    ui: {
      sectionTitle: "Авторские туры",
      sectionSubtitle:
        "Готовые маршруты с проживанием, трансферами и гидом. Это заявка на даты, не мгновенная оплата.",
      backLabel: "К авторским турам",
      perPerson: "с человека",
      includedLabel: "Входит",
      excludedLabel: "Не входит",
      programLabel: "Программа",
      placesNote: "Мест в группе немного",
      priceNote:
        "Цена за человека. Авиаперелёт и питание оплачиваются отдельно. Даты подтверждаем после заявки.",
    },
    tours: [RU_EIGHT, RU_BEACHES],
  },
  uk: {
    ui: {
      sectionTitle: "Авторські тури",
      sectionSubtitle:
        "Готові маршрути з проживанням, трансферами та гідом. Це заявка на дати, не миттєва оплата.",
      backLabel: "До авторських турів",
      perPerson: "з особи",
      includedLabel: "Входить",
      excludedLabel: "Не входить",
      programLabel: "Програма",
      placesNote: "Місць у групі небагато",
      priceNote:
        "Ціна за особу. Авіапереліт і харчування оплачуються окремо. Дати підтверджуємо після заявки.",
    },
    tours: [UK_EIGHT, UK_BEACHES],
  },
  en: {
    ui: {
      sectionTitle: "Author tours",
      sectionSubtitle:
        "Set routes with a stay, transfers and a guide. This is a date request, not instant payment.",
      backLabel: "Back to author tours",
      perPerson: "per person",
      includedLabel: "Included",
      excludedLabel: "Not included",
      programLabel: "Programme",
      placesNote: "Group places are limited",
      priceNote:
        "Price per person. Flights and meals are paid separately. Dates are confirmed after the request.",
    },
    tours: [EN_EIGHT, EN_BEACHES],
  },
  pl: {
    ui: {
      sectionTitle: "Wycieczki autorskie",
      sectionSubtitle:
        "Gotowe trasy z zakwaterowaniem, transferami i przewodnikiem. To zapytanie o termin, nie natychmiastowa płatność.",
      backLabel: "Wróć do wycieczek autorskich",
      perPerson: "za osobę",
      includedLabel: "W cenie",
      excludedLabel: "Nie obejmuje",
      programLabel: "Program",
      placesNote: "Liczba miejsc w grupie jest ograniczona",
      priceNote:
        "Cena za osobę. Przelot i wyżywienie są płatne osobno. Terminy potwierdzamy po zgłoszeniu.",
    },
    tours: [PL_EIGHT, PL_BEACHES],
  },
  de: {
    ui: {
      sectionTitle: "Autorenreisen",
      sectionSubtitle:
        "Fertige Routen mit Unterkunft, Transfers und Reiseleitung. Dies ist eine Terminanfrage, keine Sofortzahlung.",
      backLabel: "Zurück zu den Autorenreisen",
      perPerson: "pro Person",
      includedLabel: "Inklusive",
      excludedLabel: "Nicht inklusive",
      programLabel: "Programm",
      placesNote: "Begrenzte Plätze in der Gruppe",
      priceNote:
        "Preis pro Person. Flüge und Verpflegung werden separat bezahlt. Termine bestätigen wir nach der Anfrage.",
    },
    tours: [DE_EIGHT, DE_BEACHES],
  },
  es: {
    ui: {
      sectionTitle: "Tours de autor",
      sectionSubtitle:
        "Rutas organizadas con alojamiento, traslados y guía. Es una solicitud de fechas, no un pago inmediato.",
      backLabel: "Volver a los tours de autor",
      perPerson: "por persona",
      includedLabel: "Incluye",
      excludedLabel: "No incluye",
      programLabel: "Programa",
      placesNote: "Plazas limitadas en el grupo",
      priceNote:
        "Precio por persona. Los vuelos y comidas se pagan aparte. Confirmamos las fechas tras la solicitud.",
    },
    tours: [ES_EIGHT, ES_BEACHES],
  },
  fr: {
    ui: {
      sectionTitle: "Circuits d'auteur",
      sectionSubtitle:
        "Itinéraires clés en main avec hébergement, transferts et guide. C'est une demande de dates, pas un paiement immédiat.",
      backLabel: "Retour aux circuits d'auteur",
      perPerson: "par personne",
      includedLabel: "Inclus",
      excludedLabel: "Non inclus",
      programLabel: "Programme",
      placesNote: "Places limitées dans le groupe",
      priceNote:
        "Prix par personne. Les vols et repas sont à régler séparément. Nous confirmons les dates après votre demande.",
    },
    tours: [FR_EIGHT, FR_BEACHES],
  },
};

export function getAuthorTourBundle(locale: Locale | string): Bundle {
  const key = localeContentKey(locale);
  return BUNDLES[key] ?? BUNDLES.en;
}

export function listAuthorTourIds(): string[] {
  return BUNDLES.en.tours.map((tour) => tour.id);
}

export function getAuthorTour(
  locale: Locale | string,
  tourId: string
): { ui: AuthorTourUi; tour: AuthorTour } | null {
  const bundle = getAuthorTourBundle(locale);
  const tour = bundle.tours.find((item) => item.id === tourId);
  if (!tour) return null;
  return { ui: bundle.ui, tour };
}

const AUTHOR_TOUR_IMAGES: Record<string, string> = {
  "tenerife-8-days": "/author-tours/teide-landscape.jpg",
  "seven-beaches": "/author-tours/beach-landscape.jpg",
};

export function getAuthorTourImageSrc(tourId: string): string {
  return AUTHOR_TOUR_IMAGES[tourId] ?? AUTHOR_TOUR_IMAGES["tenerife-8-days"];
}

export function formatAuthorTourPrice(priceEur: number): string {
  return `${priceEur} €`;
}
