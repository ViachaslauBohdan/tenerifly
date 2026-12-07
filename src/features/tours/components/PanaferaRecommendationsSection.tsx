import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrlForLocale } from "@/lib/seo";
import type { Locale } from "@/types/locale";

type Recommendation = {
  title: string;
  price: string;
  description: string;
};

type RecommendationCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  islandTitle: string;
  islandDescription: string;
  cta: string;
  items: Recommendation[];
};

type PanaferaRecommendationsSectionProps = {
  language: Locale;
  toursHref: string;
};

const copy: Record<Locale, RecommendationCopy> = {
  ru: {
    eyebrow: "Компания PanaFera рекомендует",
    title: "Экскурсии и развлечения на Тенерифе",
    intro:
      "Тенерифе — туристический центр Канарских островов. Если вы впервые на острове, начните с аквапарка и океанариума, морской прогулки и ярких испанских шоу.",
    islandTitle: "Индивидуальные экскурсии по острову",
    islandDescription:
      "Откройте для себя Тенерифе с обзорной поездкой по острову и выберите другие впечатления из каталога экскурсий.",
    cta: "Смотреть экскурсии",
    items: [
      {
        title: "Аквапарк и океанариум",
        price: "44 € за каждый билет · 78 € за оба",
        description:
          "Посетите один из крупнейших аквапарков Европы и океанариум. При покупке обоих билетов вы экономите 10 €.",
      },
      {
        title: "Морская прогулка на яхте",
        price: "40 € взрослый · 28 € ребёнок до 11 лет",
        description:
          "Трёхчасовая прогулка с возможностью увидеть дельфинов, китов и черепах в естественной среде. В программу входят обед, фрукты, напитки, в том числе алкогольные, и остановка для купания у ущелья Маска.",
      },
      {
        title: "Рыцарский турнир",
        price: "50 € взрослый · 30 € ребёнок",
        description:
          "Зрелищное шоу и ужин с напитками, в том числе алкогольными. Отличный вариант для семейного вечера.",
      },
      {
        title: "Шоу фламенко",
        price: "60 €",
        description:
          "Три часа традиционного испанского искусства: танец, пение и гитара. Гостям подают бокал вина и лёгкие закуски.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Трёхчасовая программа включает шоу, ужин из пяти блюд и безлимитное белое или красное вино. После представления начинается дискотека. В ресторане действует дресс-код.",
      },
    ],
  },
  en: {
    eyebrow: "Recommended by PanaFera",
    title: "Things to do and tours in Tenerife",
    intro:
      "Tenerife is a leading destination in the Canary Islands. Visiting for the first time? Start with a water park and aquarium, a boat trip, and a taste of Spanish show culture.",
    islandTitle: "Private Tenerife island tours",
    islandDescription:
      "See more of Tenerife on a private island sightseeing tour, then explore more experiences in our tours catalogue.",
    cta: "Browse Tenerife tours",
    items: [
      {
        title: "Water park and aquarium",
        price: "€44 each · €78 for both",
        description:
          "Visit one of Europe’s largest water parks and an aquarium. Buy both tickets together and save €10.",
      },
      {
        title: "Yacht and whale watching trip",
        price: "€40 adult · €28 child under 11",
        description:
          "Enjoy a three-hour boat trip with the chance to see dolphins, whales and turtles in the wild. Lunch, fruit, drinks including alcohol, and a swimming stop by Masca Gorge are included.",
      },
      {
        title: "Medieval knight tournament",
        price: "€50 adult · €30 child",
        description:
          "Watch a live show and enjoy dinner with drinks, including alcoholic options. A memorable evening for families.",
      },
      {
        title: "Flamenco show",
        price: "€60",
        description:
          "Three hours of traditional Spanish dance, singing and guitar. A glass of wine and light snacks are served.",
      },
      {
        title: "Scandal Show",
        price: "€120",
        description:
          "The three-hour programme includes a show, a five-course dinner and unlimited white or red wine. A disco follows the performance. Dress code applies.",
      },
    ],
  },
  pl: {
    eyebrow: "Poleca PanaFera",
    title: "Wycieczki i atrakcje na Teneryfie",
    intro:
      "Teneryfa to jeden z najpopularniejszych kierunków na Wyspach Kanaryjskich. Jeśli jesteś tu pierwszy raz, zacznij od parku wodnego i oceanarium, rejsu oraz hiszpańskich pokazów.",
    islandTitle: "Prywatne wycieczki po Teneryfie",
    islandDescription:
      "Poznaj wyspę podczas prywatnej wycieczki objazdowej i odkryj kolejne atrakcje w katalogu wycieczek.",
    cta: "Zobacz wycieczki",
    items: [
      {
        title: "Park wodny i oceanarium",
        price: "44 € za każdy bilet · 78 € za oba",
        description:
          "Odwiedź jeden z największych parków wodnych w Europie i oceanarium. Kup oba bilety i zaoszczędź 10 €.",
      },
      {
        title: "Rejs jachtem i obserwacja wielorybów",
        price: "40 € dorosły · 28 € dziecko poniżej 11 lat",
        description:
          "Trzygodzinny rejs z szansą na zobaczenie delfinów, wielorybów i żółwi w naturze. W cenie obiad, owoce, napoje, także alkoholowe, oraz postój na kąpiel przy wąwozie Masca.",
      },
      {
        title: "Turniej rycerski",
        price: "50 € dorosły · 30 € dziecko",
        description:
          "Widowiskowy pokaz i kolacja z napojami, również alkoholowymi. Pomysł na rodzinny wieczór.",
      },
      {
        title: "Pokaz flamenco",
        price: "60 €",
        description:
          "Trzy godziny hiszpańskiej tradycji: taniec, śpiew i gitara. W cenie kieliszek wina i lekkie przekąski.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Trzygodzinny program obejmuje show, pięciodaniową kolację i nielimitowane białe lub czerwone wino. Po występie odbywa się dyskoteka. Obowiązuje dress code.",
      },
    ],
  },
  fr: {
    eyebrow: "Les recommandations de PanaFera",
    title: "Excursions et activités à Tenerife",
    intro:
      "Tenerife est une destination phare des îles Canaries. Pour une première visite, découvrez un parc aquatique et un aquarium, partez en mer et profitez de spectacles espagnols.",
    islandTitle: "Excursions privées à Tenerife",
    islandDescription:
      "Découvrez l’île lors d’une visite panoramique privée et trouvez d’autres expériences dans notre catalogue d’excursions.",
    cta: "Voir les excursions",
    items: [
      {
        title: "Parc aquatique et aquarium",
        price: "44 € chaque billet · 78 € les deux",
        description:
          "Visitez l’un des plus grands parcs aquatiques d’Europe et un aquarium. Achetez les deux billets et économisez 10 €.",
      },
      {
        title: "Sortie en yacht et observation des baleines",
        price: "40 € adulte · 28 € enfant de moins de 11 ans",
        description:
          "Une sortie en mer de trois heures avec la possibilité d’observer dauphins, baleines et tortues dans leur milieu naturel. Déjeuner, fruits, boissons avec alcool et arrêt baignade près du ravin de Masca inclus.",
      },
      {
        title: "Tournoi de chevaliers",
        price: "50 € adulte · 30 € enfant",
        description:
          "Un spectacle impressionnant suivi d’un dîner avec boissons, y compris alcoolisées. Une soirée à partager en famille.",
      },
      {
        title: "Spectacle de flamenco",
        price: "60 €",
        description:
          "Trois heures d’art espagnol traditionnel : danse, chant et guitare. Un verre de vin et des amuse-bouches sont servis.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Le programme de trois heures comprend un spectacle, un dîner en cinq services et du vin blanc ou rouge à volonté. La soirée se poursuit en discothèque. Tenue correcte exigée.",
      },
    ],
  },
  ua: {
    eyebrow: "Рекомендує PanaFera",
    title: "Екскурсії та розваги на Тенеріфе",
    intro:
      "Тенеріфе — популярний туристичний напрямок Канарських островів. Якщо ви тут уперше, відвідайте аквапарк і океанаріум, вирушайте на морську прогулянку та подивіться іспанські шоу.",
    islandTitle: "Індивідуальні екскурсії островом",
    islandDescription:
      "Побачте більше під час оглядової поїздки Тенеріфе та оберіть інші враження в каталозі екскурсій.",
    cta: "Переглянути екскурсії",
    items: [
      {
        title: "Аквапарк і океанаріум",
        price: "44 € за кожен квиток · 78 € за обидва",
        description:
          "Відвідайте один із найбільших аквапарків Європи та океанаріум. Купуючи обидва квитки, ви заощаджуєте 10 €.",
      },
      {
        title: "Морська прогулянка на яхті",
        price: "40 € дорослий · 28 € дитина до 11 років",
        description:
          "Тригодинна прогулянка з можливістю побачити дельфінів, китів і черепах у природному середовищі. У програмі обід, фрукти, напої, зокрема алкогольні, та зупинка для купання біля ущелини Маска.",
      },
      {
        title: "Лицарський турнір",
        price: "50 € дорослий · 30 € дитина",
        description:
          "Яскраве шоу та вечеря з напоями, зокрема алкогольними. Чудова ідея для сімейного вечора.",
      },
      {
        title: "Шоу фламенко",
        price: "60 €",
        description:
          "Три години традиційного іспанського мистецтва: танець, спів і гітара. Гостям подають келих вина та легкі закуски.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Тригодинна програма включає шоу, вечерю з п’яти страв і безлімітне біле або червоне вино. Після вистави — дискотека. У ресторані діє дрескод.",
      },
    ],
  },
  de: {
    eyebrow: "Empfehlungen von PanaFera",
    title: "Ausflüge und Aktivitäten auf Teneriffa",
    intro:
      "Teneriffa ist ein beliebtes Reiseziel der Kanaren. Zum ersten Besuch gehören ein Wasserpark und Aquarium, eine Bootsfahrt und spanische Live-Shows.",
    islandTitle: "Private Inselrundfahrten auf Teneriffa",
    islandDescription:
      "Entdecken Sie die Insel bei einer privaten Rundfahrt und finden Sie weitere Erlebnisse in unserem Ausflugskatalog.",
    cta: "Ausflüge ansehen",
    items: [
      {
        title: "Wasserpark und Aquarium",
        price: "44 € je Ticket · 78 € für beide",
        description:
          "Besuchen Sie einen der größten Wasserparks Europas und ein Aquarium. Beim Kauf beider Tickets sparen Sie 10 €.",
      },
      {
        title: "Yachtfahrt und Walbeobachtung",
        price: "40 € Erwachsene · 28 € Kinder unter 11 Jahren",
        description:
          "Dreistündige Bootsfahrt mit der Möglichkeit, Delfine, Wale und Schildkröten in freier Natur zu sehen. Mittagessen, Obst, Getränke einschließlich Alkohol und ein Badestopp an der Masca-Schlucht sind inklusive.",
      },
      {
        title: "Ritterturnier",
        price: "50 € Erwachsene · 30 € Kinder",
        description:
          "Eine eindrucksvolle Show mit Abendessen und Getränken, auch alkoholischen. Ein schöner Familienabend.",
      },
      {
        title: "Flamenco-Show",
        price: "60 €",
        description:
          "Drei Stunden spanische Tradition mit Tanz, Gesang und Gitarre. Dazu gibt es ein Glas Wein und kleine Snacks.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Das dreistündige Programm umfasst eine Show, ein Fünf-Gänge-Menü und unbegrenzt Weiß- oder Rotwein. Anschließend beginnt die Disco. Es gilt ein Dresscode.",
      },
    ],
  },
  es: {
    eyebrow: "Recomendaciones de PanaFera",
    title: "Excursiones y actividades en Tenerife",
    intro:
      "Tenerife es uno de los destinos más populares de las Islas Canarias. Si es tu primera visita, empieza por un parque acuático y un acuario, una salida al mar y espectáculos españoles.",
    islandTitle: "Excursiones privadas por Tenerife",
    islandDescription:
      "Descubre la isla con una visita panorámica privada y encuentra más experiencias en nuestro catálogo de excursiones.",
    cta: "Ver excursiones",
    items: [
      {
        title: "Parque acuático y acuario",
        price: "44 € cada entrada · 78 € las dos",
        description:
          "Visita uno de los parques acuáticos más grandes de Europa y un acuario. Compra las dos entradas y ahorra 10 €.",
      },
      {
        title: "Paseo en yate y avistamiento de ballenas",
        price: "40 € adulto · 28 € niño menor de 11 años",
        description:
          "Paseo de tres horas con la posibilidad de ver delfines, ballenas y tortugas en libertad. Incluye almuerzo, fruta, bebidas, también alcohólicas, y una parada para nadar junto al barranco de Masca.",
      },
      {
        title: "Torneo de caballeros",
        price: "50 € adulto · 30 € niño",
        description:
          "Un espectáculo emocionante con cena y bebidas, también alcohólicas. Un plan ideal para una noche en familia.",
      },
      {
        title: "Espectáculo de flamenco",
        price: "60 €",
        description:
          "Tres horas de arte español tradicional: baile, cante y guitarra. Se sirve una copa de vino con aperitivos ligeros.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "El programa de tres horas incluye espectáculo, cena de cinco platos y vino blanco o tinto ilimitado. Después hay discoteca. El restaurante tiene código de vestimenta.",
      },
    ],
  },
};

export function PanaferaRecommendationsSection({
  language,
  toursHref,
}: PanaferaRecommendationsSectionProps) {
  const content = copy[language];
  const pageUrl = absoluteUrlForLocale(language, "/tours");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#panafera-excursions`,
    inLanguage: language,
    name: content.title,
    description: content.intro,
    mainEntity: {
      "@type": "ItemList",
      name: content.title,
      numberOfItems: content.items.length,
      itemListElement: content.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        description: item.description,
      })),
    },
  };

  return (
    <section
      aria-labelledby="panafera-recommendations-title"
      className="bg-slate-50 py-16 sm:py-20"
    >
      <JsonLd data={structuredData} />
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
            {content.eyebrow}
          </p>
          <h2
            id="panafera-recommendations-title"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            {content.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {content.intro}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 font-semibold text-cyan-800">{item.price}</p>
              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}

          <article className="flex h-full flex-col justify-between rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
            <div>
              <h3 className="text-xl font-semibold">{content.islandTitle}</h3>
              <p className="mt-3 leading-7 text-slate-200">
                {content.islandDescription}
              </p>
            </div>
            <a
              href={toursHref}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              {content.cta}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
