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
    eyebrow: "Здравствуйте! Вас приветствует компания PanaFera",
    title: "Экскурсии и развлечения на Тенерифе",
    intro:
      "Тенерифе — туристический центр Канарских островов. Если вы впервые на острове, рекомендуем посетить аквапарк и океанариум, отправиться на морскую прогулку, увидеть рыцарский турнир и познакомиться с испанскими шоу. Также предлагаем индивидуальные обзорные экскурсии по острову и множество других впечатлений в каталоге.",
    islandTitle: "Индивидуальные экскурсии по острову",
    islandDescription:
      "Откройте для себя Тенерифе с обзорной поездкой по острову и выберите другие впечатления из каталога экскурсий.",
    cta: "Смотреть экскурсии",
    items: [
      {
        title: "Аквапарк и океанариум",
        price: "44 € за каждый билет · 78 € за оба",
        description:
          "Посетите самый большой аквапарк Европы и океанариум. Билет стоит 44 €. При покупке билетов на обе экскурсии вы заплатите 78 € и сэкономите 10 €.",
      },
      {
        title: "Морская прогулка на яхте",
        price: "40 € взрослый · 28 € ребёнок до 11 лет",
        description:
          "Обязательно покатайтесь на яхте: во время трёхчасовой морской прогулки можно увидеть в живой природе дельфинов, китов и черепах. В программу входят обед, фрукты, напитки, включая алкогольные, и остановка у ущелья Маска с купанием.",
      },
      {
        title: "Рыцарский турнир",
        price: "50 € взрослый · 30 € ребёнок",
        description:
          "Если вы отдыхаете с детьми, рекомендуем рыцарский турнир: в программу входят шоу и ужин с напитками, включая алкогольные.",
      },
      {
        title: "Шоу фламенко",
        price: "60 €",
        description:
          "Если вы уже бывали в Испании, обязательно посетите фламенко — традиционное испанское искусство, объединяющее танец, пение и игру на гитаре. Шоу длится 3 часа; гостям подают бокал вина и лёгкие закуски.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "В ресторане также проходит популярное во всей Европе Scandal Show. Трёхчасовая программа включает шоу, ужин из пяти блюд и безлимитное белое или красное вино. После шоу — дискотека. В ресторане действует дресс-код.",
      },
    ],
  },
  en: {
    eyebrow: "Hello! Welcome from PanaFera",
    title: "Things to do and tours in Tenerife",
    intro:
      "Tenerife is a tourist centre of the Canary Islands. Visiting for the first time? We recommend the water park and aquarium, a boat trip, a medieval knight tournament and Spanish shows. We also offer private island sightseeing tours and many more experiences in our catalogue.",
    islandTitle: "Private Tenerife island tours",
    islandDescription:
      "See more of Tenerife on a private island sightseeing tour, then explore more experiences in our tours catalogue.",
    cta: "Browse Tenerife tours",
    items: [
      {
        title: "Water park and aquarium",
        price: "€44 each · €78 for both",
        description:
          "Visit Europe's largest water park and an aquarium. A ticket costs €44. Buy tickets for both attractions for €78 and save €10.",
      },
      {
        title: "Yacht and whale watching trip",
        price: "€40 adult · €28 child under 11",
        description:
          "Be sure to take a yacht trip: on this three-hour boat ride, you may see dolphins, whales and turtles in the wild. Lunch, fruit, drinks including alcohol, and a swimming stop by Masca Gorge are included.",
      },
      {
        title: "Medieval knight tournament",
        price: "€50 adult · €30 child",
        description:
          "Travelling with children? We recommend the knight tournament, which includes a show and dinner with drinks, including alcoholic options.",
      },
      {
        title: "Flamenco show",
        price: "€60",
        description:
          "If you have visited Spain before, be sure to see flamenco: a traditional Spanish art combining dance, singing and guitar. The show lasts three hours; a glass of wine and light snacks are served.",
      },
      {
        title: "Scandal Show",
        price: "€120",
        description:
          "The restaurant also hosts the popular Scandal Show, known across Europe. The three-hour programme includes a show, a five-course dinner and unlimited white or red wine. A disco follows the performance. Dress code applies.",
      },
    ],
  },
  pl: {
    eyebrow: "Witamy! Pozdrawia firma PanaFera",
    title: "Wycieczki i atrakcje na Teneryfie",
    intro:
      "Teneryfa jest turystycznym centrum Wysp Kanaryjskich. Jeśli jesteś tu po raz pierwszy, polecamy park wodny i oceanarium, rejs, turniej rycerski oraz hiszpańskie pokazy. Oferujemy także prywatne wycieczki objazdowe po wyspie i wiele innych atrakcji w naszym katalogu.",
    islandTitle: "Prywatne wycieczki po Teneryfie",
    islandDescription:
      "Poznaj wyspę podczas prywatnej wycieczki objazdowej i odkryj kolejne atrakcje w katalogu wycieczek.",
    cta: "Zobacz wycieczki",
    items: [
      {
        title: "Park wodny i oceanarium",
        price: "44 € za każdy bilet · 78 € za oba",
        description:
          "Odwiedź największy park wodny w Europie i oceanarium. Bilet kosztuje 44 €. Kup bilety na obie atrakcje za 78 € i zaoszczędź 10 €.",
      },
      {
        title: "Rejs jachtem i obserwacja wielorybów",
        price: "40 € dorosły · 28 € dziecko poniżej 11 lat",
        description:
          "Koniecznie wybierz się w rejs jachtem: podczas trzygodzinnej wycieczki możesz zobaczyć delfiny, wieloryby i żółwie w naturze. W cenie są obiad, owoce, napoje, także alkoholowe, oraz postój na kąpiel przy wąwozie Masca.",
      },
      {
        title: "Turniej rycerski",
        price: "50 € dorosły · 30 € dziecko",
        description:
          "Jeśli podróżujesz z dziećmi, polecamy turniej rycerski: program obejmuje pokaz i kolację z napojami, również alkoholowymi.",
      },
      {
        title: "Pokaz flamenco",
        price: "60 €",
        description:
          "Jeśli znasz już Hiszpanię, koniecznie zobacz flamenco — tradycyjną sztukę hiszpańską łączącą taniec, śpiew i grę na gitarze. Pokaz trwa 3 godziny; podawane są kieliszek wina i lekkie przekąski.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "W restauracji odbywa się także popularne w całej Europie Scandal Show. Trzygodzinny program obejmuje show, pięciodaniową kolację i nielimitowane białe lub czerwone wino. Po pokazie jest dyskoteka. Obowiązuje dress code.",
      },
    ],
  },
  fr: {
    eyebrow: "Bonjour ! La société PanaFera vous souhaite la bienvenue",
    title: "Excursions et activités à Tenerife",
    intro:
      "Tenerife est le centre touristique des îles Canaries. Pour une première visite, nous vous conseillons le parc aquatique et l’aquarium, une sortie en mer, le tournoi de chevaliers et les spectacles espagnols. Nous proposons aussi des visites panoramiques privées de l’île et de nombreuses autres excursions dans notre catalogue.",
    islandTitle: "Excursions privées à Tenerife",
    islandDescription:
      "Découvrez l’île lors d’une visite panoramique privée et trouvez d’autres expériences dans notre catalogue d’excursions.",
    cta: "Voir les excursions",
    items: [
      {
        title: "Parc aquatique et aquarium",
        price: "44 € chaque billet · 78 € les deux",
        description:
          "Visitez le plus grand parc aquatique d’Europe et un aquarium. Le billet coûte 44 €. Les billets pour les deux activités coûtent 78 € : vous économisez 10 €.",
      },
      {
        title: "Sortie en yacht et observation des baleines",
        price: "40 € adulte · 28 € enfant de moins de 11 ans",
        description:
          "Ne manquez pas la sortie en yacht : pendant cette excursion de trois heures, vous pourrez peut-être voir des dauphins, des baleines et des tortues dans leur milieu naturel. Déjeuner, fruits, boissons, y compris alcoolisées, et arrêt baignade près du ravin de Masca sont inclus.",
      },
      {
        title: "Tournoi de chevaliers",
        price: "50 € adulte · 30 € enfant",
        description:
          "Vous voyagez avec des enfants ? Nous vous conseillons le tournoi de chevaliers, qui comprend un spectacle et un dîner avec boissons, y compris alcoolisées.",
      },
      {
        title: "Spectacle de flamenco",
        price: "60 €",
        description:
          "Si vous avez déjà visité l’Espagne, ne manquez pas le flamenco, art traditionnel espagnol qui réunit danse, chant et guitare. Le spectacle dure trois heures ; un verre de vin et des amuse-bouches sont servis.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Le restaurant accueille aussi le Scandal Show, populaire dans toute l’Europe. Le programme de trois heures comprend un spectacle, un dîner en cinq services et du vin blanc ou rouge à volonté. La soirée se poursuit en discothèque. Une tenue correcte est exigée.",
      },
    ],
  },
  ua: {
    eyebrow: "Вітаємо! Вас вітає компанія PanaFera",
    title: "Екскурсії та розваги на Тенеріфе",
    intro:
      "Тенеріфе — туристичний центр Канарських островів. Якщо ви тут уперше, радимо відвідати аквапарк і океанаріум, вирушити на морську прогулянку, побачити лицарський турнір та іспанські шоу. Також пропонуємо індивідуальні оглядові екскурсії островом і безліч інших вражень у нашому каталозі.",
    islandTitle: "Індивідуальні екскурсії островом",
    islandDescription:
      "Побачте більше під час оглядової поїздки Тенеріфе та оберіть інші враження в каталозі екскурсій.",
    cta: "Переглянути екскурсії",
    items: [
      {
        title: "Аквапарк і океанаріум",
        price: "44 € за кожен квиток · 78 € за обидва",
        description:
          "Відвідайте найбільший аквапарк Європи та океанаріум. Квиток коштує 44 €. Квитки на обидві розваги коштують 78 € — ви заощаджуєте 10 €.",
      },
      {
        title: "Морська прогулянка на яхті",
        price: "40 € дорослий · 28 € дитина до 11 років",
        description:
          "Обов’язково вирушайте на яхті: під час тригодинної морської прогулянки можна побачити дельфінів, китів і черепах у дикій природі. У програмі — обід, фрукти, напої, зокрема алкогольні, та зупинка для купання біля ущелини Маска.",
      },
      {
        title: "Лицарський турнір",
        price: "50 € дорослий · 30 € дитина",
        description:
          "Якщо ви подорожуєте з дітьми, радимо лицарський турнір: у програмі шоу та вечеря з напоями, зокрема алкогольними.",
      },
      {
        title: "Шоу фламенко",
        price: "60 €",
        description:
          "Якщо ви вже бували в Іспанії, обов’язково відвідайте фламенко — традиційне іспанське мистецтво, що поєднує танець, спів і гру на гітарі. Шоу триває 3 години; гостям подають келих вина та легкі закуски.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "У ресторані також проходить популярне в усій Європі Scandal Show. Тригодинна програма включає шоу, вечерю з п’яти страв і безлімітне біле або червоне вино. Після шоу — дискотека. У ресторані діє дрескод.",
      },
    ],
  },
  de: {
    eyebrow: "Hallo! PanaFera heißt Sie willkommen",
    title: "Ausflüge und Aktivitäten auf Teneriffa",
    intro:
      "Teneriffa ist das touristische Zentrum der Kanarischen Inseln. Bei Ihrem ersten Besuch empfehlen wir einen Wasserpark und ein Aquarium, eine Bootsfahrt, ein Ritterturnier und spanische Shows. Außerdem bieten wir private Inselrundfahrten und viele weitere Erlebnisse in unserem Ausflugskatalog.",
    islandTitle: "Private Inselrundfahrten auf Teneriffa",
    islandDescription:
      "Entdecken Sie die Insel bei einer privaten Rundfahrt und finden Sie weitere Erlebnisse in unserem Ausflugskatalog.",
    cta: "Ausflüge ansehen",
    items: [
      {
        title: "Wasserpark und Aquarium",
        price: "44 € je Ticket · 78 € für beide",
        description:
          "Besuchen Sie Europas größten Wasserpark und ein Aquarium. Ein Ticket kostet 44 €. Tickets für beide Attraktionen kosten 78 € — Sie sparen 10 €.",
      },
      {
        title: "Yachtfahrt und Walbeobachtung",
        price: "40 € Erwachsene · 28 € Kinder unter 11 Jahren",
        description:
          "Eine Yachtfahrt sollten Sie sich nicht entgehen lassen: Bei der dreistündigen Bootsfahrt können Sie Delfine, Wale und Schildkröten in freier Natur sehen. Mittagessen, Obst, Getränke einschließlich Alkohol und ein Badestopp an der Masca-Schlucht sind inklusive.",
      },
      {
        title: "Ritterturnier",
        price: "50 € Erwachsene · 30 € Kinder",
        description:
          "Wenn Sie mit Kindern reisen, empfehlen wir das Ritterturnier mit Show und Abendessen sowie Getränken, auch alkoholischen.",
      },
      {
        title: "Flamenco-Show",
        price: "60 €",
        description:
          "Wenn Sie schon einmal in Spanien waren, sollten Sie unbedingt Flamenco erleben — traditionelle spanische Kunst mit Tanz, Gesang und Gitarrenspiel. Die Show dauert drei Stunden; dazu gibt es ein Glas Wein und leichte Snacks.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "Im Restaurant findet auch die europaweit beliebte Scandal Show statt. Das dreistündige Programm umfasst eine Show, ein Fünf-Gänge-Menü und unbegrenzt Weiß- oder Rotwein. Anschließend gibt es eine Disco. Es gilt ein Dresscode.",
      },
    ],
  },
  es: {
    eyebrow: "¡Hola! Le damos la bienvenida desde PanaFera",
    title: "Excursiones y actividades en Tenerife",
    intro:
      "Tenerife es el centro turístico de las Islas Canarias. Si es tu primera visita, te recomendamos un parque acuático y un acuario, una salida al mar, un torneo de caballeros y espectáculos españoles. También ofrecemos excursiones panorámicas privadas por la isla y muchas más experiencias en nuestro catálogo.",
    islandTitle: "Excursiones privadas por Tenerife",
    islandDescription:
      "Descubre la isla con una visita panorámica privada y encuentra más experiencias en nuestro catálogo de excursiones.",
    cta: "Ver excursiones",
    items: [
      {
        title: "Parque acuático y acuario",
        price: "44 € cada entrada · 78 € las dos",
        description:
          "Visita el parque acuático más grande de Europa y un acuario. La entrada cuesta 44 €. Las entradas para ambas experiencias cuestan 78 €: ahorras 10 €.",
      },
      {
        title: "Paseo en yate y avistamiento de ballenas",
        price: "40 € adulto · 28 € niño menor de 11 años",
        description:
          "No te pierdas el paseo en yate: durante las tres horas de navegación quizá veas delfines, ballenas y tortugas en libertad. Incluye almuerzo, fruta, bebidas, también alcohólicas, y una parada para nadar junto al barranco de Masca.",
      },
      {
        title: "Torneo de caballeros",
        price: "50 € adulto · 30 € niño",
        description:
          "Si viajas con niños, te recomendamos el torneo de caballeros, que incluye espectáculo y cena con bebidas, también alcohólicas.",
      },
      {
        title: "Espectáculo de flamenco",
        price: "60 €",
        description:
          "Si ya has visitado España, no te pierdas el flamenco: arte tradicional español que une baile, cante y guitarra. El espectáculo dura tres horas; se sirve una copa de vino con aperitivos ligeros.",
      },
      {
        title: "Scandal Show",
        price: "120 €",
        description:
          "El restaurante también ofrece el popular Scandal Show, conocido en toda Europa. El programa de tres horas incluye espectáculo, cena de cinco platos y vino blanco o tinto ilimitado. Después hay discoteca. El restaurante tiene código de vestimenta.",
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
