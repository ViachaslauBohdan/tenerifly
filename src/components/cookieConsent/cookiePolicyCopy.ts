import type { Locale } from "@/types/locale";

export type CookiePolicySection = {
  title: string;
  text: string;
};

export type CookiePolicyCopy = {
  title: string;
  backToHome: string;
  intro: string;
  sections: CookiePolicySection[];
};

const COPY: Record<Locale, CookiePolicyCopy> = {
  en: {
    title: "Cookie policy",
    backToHome: "Back to home",
    intro:
      "This policy explains how {brand} ({host}) uses cookies and similar storage. The site operator and data controller is PanaFera.",
    sections: [
      {
        title: "Who is responsible",
        text: "PanaFera operates {brand} at {host} as an online tourism partner. For questions about this policy or your data, call {phone}.",
      },
      {
        title: "Essential storage",
        text: "Your cookie choice is stored in this browser (localStorage, key tenerifly-cookie-consent) until you change it or clear site data. That storage is necessary to remember Accept or Reject. Staff who sign in to the admin area receive a strictly necessary cookie named atlantico_admin. It lasts 12 hours, is not used for advertising, and is sent only after that sign-in.",
      },
      {
        title: "Analytics and advertising",
        text: "If you choose Accept, the site loads Google Analytics 4 to measure page visits and navigation, and Google Ads, tag {adsId}, to measure advertising conversions. Google may use cookies and similar storage for these purposes. Google describes them at https://policies.google.com/technologies/cookies. The legal basis is your consent. If you choose Reject, these tags are not loaded and measurement is disabled.",
      },
      {
        title: "Payments",
        text: "If you pay by card, Stripe processes the payment and may set cookies needed to complete it. Those cookies are used only for the payment you requested.",
      },
      {
        title: "Changing your mind",
        text: "The cookie banner is shown each time you open the site, including after you have already chosen. You can also press Cookie settings to open it again on the same page. Accept turns analytics and advertising measurement on. Reject turns both off and withdraws consent. Withdrawing consent is the same action as refusing it.",
      },
      {
        title: "Your rights",
        text: "You can ask PanaFera for access to, correction of, or deletion of your personal data, and you can withdraw consent at any time. You can also lodge a complaint with the Spanish Data Protection Agency (AEPD): https://www.aepd.es.",
      },
    ],
  },
  ru: {
    title: "Политика cookie",
    backToHome: "На главную",
    intro:
      "Эта политика объясняет, как {brand} ({host}) использует cookie и похожие технологии. Оператор сайта и контролёр данных — PanaFera.",
    sections: [
      {
        title: "Кто отвечает",
        text: "PanaFera ведёт {brand} на {host} как онлайн-партнёр в туризме. Вопросы по этой политике или вашим данным: {phone}.",
      },
      {
        title: "Необходимое хранение",
        text: "Ваш выбор cookie хранится в этом браузере (localStorage, ключ tenerifly-cookie-consent), пока вы его не измените или не очистите данные сайта. Это нужно, чтобы запомнить «Принять» или «Отклонить». Сотрудники, которые входят в админку, получают строго необходимый cookie atlantico_admin. Он живёт 12 часов, не используется для рекламы и ставится только после входа.",
      },
      {
        title: "Аналитика и реклама",
        text: "Если вы нажимаете «Принять», сайт загружает Google Analytics 4 для измерения просмотров страниц и переходов, а также Google Ads, тег {adsId}, для измерения рекламных конверсий. Google может использовать cookie и похожее хранилище для этих целей. Описание: https://policies.google.com/technologies/cookies. Основание — ваше согласие. Если вы нажимаете «Отклонить», эти теги не загружаются, а измерение отключается.",
      },
      {
        title: "Оплата",
        text: "Если вы платите картой, платёж проводит Stripe. Stripe может поставить cookie, нужные для завершения оплаты. Они используются только для платежа, который вы запросили.",
      },
      {
        title: "Как передумать",
        text: "Баннер cookie показывается при каждом открытии сайта, в том числе после уже сделанного выбора. Кнопка «Настройки cookie» открывает его снова на той же странице. «Принять» включает измерение аналитики и рекламы. «Отклонить» выключает оба вида измерений и отзывает согласие. Отозвать согласие так же просто, как отказать в нём.",
      },
      {
        title: "Ваши права",
        text: "Вы можете запросить у PanaFera доступ к своим данным, их исправление или удаление и в любой момент отозвать согласие. Жалобу можно подать в Испанское агентство по защите данных (AEPD): https://www.aepd.es.",
      },
    ],
  },
  ua: {
    title: "Політика cookie",
    backToHome: "На головну",
    intro:
      "Ця політика пояснює, як {brand} ({host}) використовує cookie та подібні технології. Оператор сайту і контролер даних — PanaFera.",
    sections: [
      {
        title: "Хто відповідає",
        text: "PanaFera веде {brand} на {host} як онлайн-партнер у туризмі. Питання щодо цієї політики або ваших даних: {phone}.",
      },
      {
        title: "Необхідне зберігання",
        text: "Ваш вибір cookie зберігається в цьому браузері (localStorage, ключ tenerifly-cookie-consent), доки ви його не зміните або не очистите дані сайту. Це потрібно, щоб запам’ятати «Прийняти» або «Відхилити». Працівники, які входять в адмінку, отримують суворо необхідний cookie atlantico_admin. Він діє 12 годин, не використовується для реклами і ставиться лише після входу.",
      },
      {
        title: "Аналітика та реклама",
        text: "Якщо ви натискаєте «Прийняти», сайт завантажує Google Analytics 4 для вимірювання переглядів сторінок і переходів, а також Google Ads, тег {adsId}, для вимірювання рекламних конверсій. Google може використовувати cookie та подібне сховище для цих цілей. Опис: https://policies.google.com/technologies/cookies. Підстава — ваша згода. Якщо ви натискаєте «Відхилити», ці теги не завантажуються, а вимірювання вимикається.",
      },
      {
        title: "Оплата",
        text: "Якщо ви платите карткою, платіж проводить Stripe. Stripe може поставити cookie, потрібні для завершення оплати. Вони використовуються лише для платежу, який ви запросили.",
      },
      {
        title: "Як передумати",
        text: "Банер cookie показується щоразу, коли ви відкриваєте сайт, зокрема після вже зробленого вибору. Кнопка «Налаштування cookie» відкриває його знову на тій самій сторінці. «Прийняти» вмикає аналітику та вимірювання реклами. «Відхилити» вимикає обидва види вимірювань і відкликає згоду. Відкликати згоду так само просто, як відмовити в ній.",
      },
      {
        title: "Ваші права",
        text: "Ви можете запитати в PanaFera доступ до своїх даних, їх виправлення або видалення і будь-коли відкликати згоду. Скаргу можна подати до Іспанського агентства захисту даних (AEPD): https://www.aepd.es.",
      },
    ],
  },
  pl: {
    title: "Polityka cookie",
    backToHome: "Powrót do strony głównej",
    intro:
      "Ta polityka wyjaśnia, jak {brand} ({host}) używa plików cookie i podobnych technologii. Operatorem strony i administratorem danych jest PanaFera.",
    sections: [
      {
        title: "Kto odpowiada",
        text: "PanaFera prowadzi {brand} pod adresem {host} jako internetowy partner turystyczny. Pytania o tę politykę lub Twoje dane: {phone}.",
      },
      {
        title: "Niezbędne zapisy",
        text: "Twój wybór cookie jest zapisany w tej przeglądarce (localStorage, klucz tenerifly-cookie-consent), dopóki go nie zmienisz lub nie wyczyścisz danych strony. Zapis jest potrzebny, aby pamiętać Akceptuję albo Odrzucam. Pracownicy logujący się do panelu otrzymują ściśle niezbędne cookie atlantico_admin. Działa 12 godzin, nie służy reklamie i jest ustawiane tylko po zalogowaniu.",
      },
      {
        title: "Analityka i reklama",
        text: "Jeśli wybierzesz Akceptuję, strona ładuje Google Analytics 4 do pomiaru wyświetleń stron i nawigacji oraz Google Ads, tag {adsId}, do pomiaru konwersji reklamowych. Google może używać plików cookie i podobnych mechanizmów w tych celach. Opis znajduje się na stronie https://policies.google.com/technologies/cookies. Podstawą prawną jest Twoja zgoda. Jeśli wybierzesz Odrzucam, te tagi nie zostaną załadowane, a pomiar będzie wyłączony.",
      },
      {
        title: "Płatności",
        text: "Jeśli płacisz kartą, płatność obsługuje Stripe. Stripe może ustawić cookie potrzebne do jej dokończenia. Służą one tylko płatności, o którą prosisz.",
      },
      {
        title: "Zmiana decyzji",
        text: "Baner cookie pojawia się przy każdym otwarciu strony, także po wcześniejszym wyborze. Przycisk Ustawienia cookie otwiera go ponownie na tej samej stronie. Akceptuję włącza analitykę i pomiar reklam. Odrzucam wyłącza oba pomiary i wycofuje zgodę. Wycofanie zgody jest tak samo proste jak jej odmowa.",
      },
      {
        title: "Twoje prawa",
        text: "Możesz poprosić PanaFera o dostęp do swoich danych, ich poprawienie lub usunięcie oraz w każdej chwili wycofać zgodę. Skargę można złożyć do hiszpańskiego organu ochrony danych (AEPD): https://www.aepd.es.",
      },
    ],
  },
  de: {
    title: "Cookie-Richtlinie",
    backToHome: "Zur Startseite",
    intro:
      "Diese Richtlinie erklärt, wie {brand} ({host}) Cookies und ähnliche Speicher nutzt. Betreiber der Website und Verantwortlicher ist PanaFera.",
    sections: [
      {
        title: "Wer verantwortlich ist",
        text: "PanaFera betreibt {brand} unter {host} als Online-Partner für Tourismus. Fragen zu dieser Richtlinie oder Ihren Daten: {phone}.",
      },
      {
        title: "Notwendige Speicherung",
        text: "Ihre Cookie-Auswahl wird in diesem Browser gespeichert (localStorage, Schlüssel tenerifly-cookie-consent), bis Sie sie ändern oder die Websitedaten löschen. Das ist nötig, um Akzeptieren oder Ablehnen zu merken. Mitarbeiter, die sich im Admin-Bereich anmelden, erhalten ein unbedingt erforderliches Cookie namens atlantico_admin. Es gilt 12 Stunden, dient nicht der Werbung und wird nur nach der Anmeldung gesetzt.",
      },
      {
        title: "Analyse und Werbung",
        text: "Wenn Sie Akzeptieren wählen, lädt die Website Google Analytics 4 zur Messung von Seitenaufrufen und Navigation sowie Google Ads, Tag {adsId}, zur Messung von Werbekonversionen. Google kann dafür Cookies und ähnliche Speicher verwenden. Google beschreibt sie unter https://policies.google.com/technologies/cookies. Rechtsgrundlage ist Ihre Einwilligung. Wenn Sie Ablehnen wählen, werden diese Tags nicht geladen und die Messung wird deaktiviert.",
      },
      {
        title: "Zahlungen",
        text: "Wenn Sie mit Karte zahlen, verarbeitet Stripe die Zahlung und kann Cookies setzen, die dafür nötig sind. Sie werden nur für die von Ihnen angeforderte Zahlung verwendet.",
      },
      {
        title: "Entscheidung ändern",
        text: "Das Cookie-Banner erscheint bei jedem Öffnen der Website, auch nach einer bereits getroffenen Wahl. Über Cookie-Einstellungen öffnen Sie es auf derselben Seite erneut. Akzeptieren schaltet Analyse und Werbemessung ein. Ablehnen schaltet beides aus und widerruft die Einwilligung. Der Widerruf ist genauso einfach wie die Ablehnung.",
      },
      {
        title: "Ihre Rechte",
        text: "Sie können von PanaFera Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen und die Einwilligung jederzeit widerrufen. Eine Beschwerde können Sie bei der spanischen Datenschutzbehörde (AEPD) einreichen: https://www.aepd.es.",
      },
    ],
  },
  es: {
    title: "Política de cookies",
    backToHome: "Volver al inicio",
    intro:
      "Esta política explica cómo {brand} ({host}) usa cookies y almacenamientos similares. El operador del sitio y responsable del tratamiento es PanaFera.",
    sections: [
      {
        title: "Quién es el responsable",
        text: "PanaFera opera {brand} en {host} como socio turístico online. Para preguntas sobre esta política o sus datos, llame al {phone}.",
      },
      {
        title: "Almacenamiento esencial",
        text: "Su elección de cookies se guarda en este navegador (localStorage, clave tenerifly-cookie-consent) hasta que la cambie o borre los datos del sitio. Es necesario para recordar Aceptar o Rechazar. El personal que entra en el área de administración recibe una cookie estrictamente necesaria llamada atlantico_admin. Dura 12 horas, no se usa para publicidad y solo se envía después de ese acceso.",
      },
      {
        title: "Analítica y publicidad",
        text: "Si elige Aceptar, el sitio carga Google Analytics 4 para medir las visitas a páginas y la navegación, y Google Ads, etiqueta {adsId}, para medir las conversiones publicitarias. Google puede usar cookies y almacenamiento similar para estos fines. Google los describe en https://policies.google.com/technologies/cookies. La base jurídica es su consentimiento. Si elige Rechazar, estas etiquetas no se cargan y la medición se desactiva.",
      },
      {
        title: "Pagos",
        text: "Si paga con tarjeta, Stripe procesa el pago y puede instalar cookies necesarias para completarlo. Esas cookies se usan solo para el pago que usted solicita.",
      },
      {
        title: "Cambiar de opinión",
        text: "El banner de cookies aparece cada vez que abre el sitio, también después de haber elegido. El botón Ajustes de cookies lo abre de nuevo en la misma página. Aceptar activa la analítica y la medición publicitaria. Rechazar desactiva ambas y retira el consentimiento. Retirar el consentimiento es la misma acción que rechazarlo.",
      },
      {
        title: "Sus derechos",
        text: "Puede pedir a PanaFera acceso, rectificación o supresión de sus datos personales, y puede retirar el consentimiento en cualquier momento. También puede reclamar ante la Agencia Española de Protección de Datos (AEPD): https://www.aepd.es.",
      },
    ],
  },
  fr: {
    title: "Politique cookies",
    backToHome: "Retour à l'accueil",
    intro:
      "Cette politique explique comment {brand} ({host}) utilise des cookies et des stockages similaires. L'exploitant du site et responsable du traitement est PanaFera.",
    sections: [
      {
        title: "Qui est responsable",
        text: "PanaFera exploite {brand} sur {host} en tant que partenaire touristique en ligne. Pour toute question sur cette politique ou vos données, appelez le {phone}.",
      },
      {
        title: "Stockage essentiel",
        text: "Votre choix de cookies est enregistré dans ce navigateur (localStorage, clé tenerifly-cookie-consent) jusqu'à ce que vous le changiez ou effaciez les données du site. Ce stockage est nécessaire pour mémoriser Accepter ou Refuser. Le personnel qui se connecte à l'administration reçoit un cookie strictement nécessaire nommé atlantico_admin. Il dure 12 heures, ne sert pas à la publicité et n'est déposé qu'après cette connexion.",
      },
      {
        title: "Analyse et publicité",
        text: "Si vous choisissez Accepter, le site charge Google Analytics 4 pour mesurer les pages consultées et la navigation, ainsi que Google Ads, balise {adsId}, pour mesurer les conversions publicitaires. Google peut utiliser des cookies et un stockage similaire à ces fins. Google les décrit sur https://policies.google.com/technologies/cookies. La base juridique est votre consentement. Si vous choisissez Refuser, ces balises ne sont pas chargées et la mesure est désactivée.",
      },
      {
        title: "Paiements",
        text: "Si vous payez par carte, Stripe traite le paiement et peut déposer des cookies nécessaires pour le terminer. Ces cookies servent uniquement au paiement que vous demandez.",
      },
      {
        title: "Changer d'avis",
        text: "Le bandeau cookies s'affiche à chaque ouverture du site, y compris après un choix déjà fait. Le bouton Paramètres des cookies le rouvre sur la même page. Accepter active l'analyse et la mesure publicitaire. Refuser désactive les deux et retire le consentement. Retirer le consentement est la même action que le refuser.",
      },
      {
        title: "Vos droits",
        text: "Vous pouvez demander à PanaFera l'accès, la rectification ou l'effacement de vos données, et retirer votre consentement à tout moment. Vous pouvez aussi introduire une réclamation auprès de l'agence espagnole de protection des données (AEPD) : https://www.aepd.es.",
      },
    ],
  },
};

export function cookiePolicyCopy(locale: Locale): CookiePolicyCopy {
  return COPY[locale] ?? COPY.en;
}

export function fillCookiePolicy(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
