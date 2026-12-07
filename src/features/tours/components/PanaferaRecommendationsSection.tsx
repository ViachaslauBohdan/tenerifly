import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrlForLocale } from "@/lib/seo";
import type { Locale } from "@/types/locale";

type RecommendationCopy = {
  title: string;
  paragraph: string;
};

type PanaferaRecommendationsSectionProps = {
  language: Locale;
};

const copy: Record<Locale, RecommendationCopy> = {
  ru: {
    title: "Экскурсии и развлечения на Тенерифе",
    paragraph:
      "Здравствуйте! Вас приветствует компания PanaFera. Тенерифе — туристический центр Канарских островов. Если вы впервые на Тенерифе, в первую очередь советуем посетить самый большой в Европе аквапарк и океанариум: билет стоит 44 евро, а если купить билеты на обе экскурсии за 78 евро, вы сэкономите 10 евро. Обязательно покатайтесь на яхте: во время трёхчасовой морской прогулки вы сможете увидеть в живой природе дельфинов, китов и черепах. В программу входят обед, фрукты, напитки, включая алкогольные, и остановка у ущелья Маска с купанием. Стоимость — 40 евро для взрослого и 28 евро для ребёнка до 11 лет. Если вы приехали с детьми, советуем рыцарский турнир: в программу входят шоу и ужин с напитками, включая алкогольные; стоимость — 50 евро для взрослого и 30 евро для ребёнка. Если вы уже бывали в Испании, обязательно посетите шоу фламенко — традиционное испанское искусство, объединяющее танец, пение и игру на гитаре. Шоу длится 3 часа, гостям подают бокал вина и лёгкие закуски. Стоимость — 60 евро. В этом ресторане также проходит популярное во всей Европе Scandal Show: трёхчасовая программа включает шоу, ужин из пяти блюд и безлимитное белое или красное вино, а после шоу — дискотеку. Стоимость — 120 евро; в ресторане действует дресс-код. Также предлагаем индивидуальные обзорные экскурсии по острову и множество других экскурсий, с которыми вы можете ознакомиться на нашем сайте.",
  },
  en: {
    title: "Things to do and tours in Tenerife",
    paragraph:
      "Hello! Welcome to PanaFera. Tenerife is the tourist centre of the Canary Islands. If this is your first visit, we recommend starting with Europe's largest water park and an aquarium: a ticket costs €44, or €78 for both attractions, saving you €10. Be sure to take a yacht trip: during the three-hour boat ride, you may see dolphins, whales and turtles in the wild. The programme includes lunch, fruit, drinks including alcoholic beverages, and a swimming stop by Masca Gorge. Prices are €40 per adult and €28 per child under 11. If you are travelling with children, we recommend the knight tournament, which includes a show and dinner with drinks, including alcoholic beverages. Tickets cost €50 for adults and €30 for children. If you have visited Spain before, be sure to see flamenco, a traditional Spanish art combining dance, singing and guitar. The show lasts three hours, with a glass of wine and light snacks served. The price is €60. The restaurant also hosts the popular Scandal Show, known across Europe: the three-hour programme includes a show, a five-course dinner and unlimited white or red wine, followed by a disco. The price is €120, and a dress code applies at the restaurant. We also offer private sightseeing tours around the island and many other excursions to explore on our website.",
  },
  pl: {
    title: "Wycieczki i atrakcje na Teneryfie",
    paragraph:
      "Dzień dobry! Witamy w firmie PanaFera. Teneryfa jest turystycznym centrum Wysp Kanaryjskich. Jeśli jesteś tu po raz pierwszy, polecamy zacząć od największego parku wodnego w Europie i oceanarium: bilet kosztuje 44 €, a bilety na obie atrakcje kosztują 78 €, więc oszczędzasz 10 €. Koniecznie wybierz się w rejs jachtem: podczas trzygodzinnej wycieczki możesz zobaczyć delfiny, wieloryby i żółwie w naturze. Program obejmuje obiad, owoce, napoje, także alkoholowe, oraz postój na kąpiel przy wąwozie Masca. Cena wynosi 40 € dla osoby dorosłej i 28 € dla dziecka poniżej 11 lat. Jeśli podróżujesz z dziećmi, polecamy turniej rycerski, który obejmuje pokaz i kolację z napojami, również alkoholowymi. Cena wynosi 50 € dla dorosłego i 30 € dla dziecka. Jeśli znasz już Hiszpanię, koniecznie zobacz flamenco — tradycyjną sztukę hiszpańską łączącą taniec, śpiew i grę na gitarze. Pokaz trwa 3 godziny; podawane są kieliszek wina i lekkie przekąski. Cena wynosi 60 €. W restauracji odbywa się także popularne w całej Europie Scandal Show: trzygodzinny program obejmuje show, pięciodaniową kolację i nielimitowane białe lub czerwone wino, a po pokazie jest dyskoteka. Cena wynosi 120 €; obowiązuje dress code. Oferujemy także prywatne wycieczki objazdowe po wyspie oraz wiele innych wycieczek, które można poznać na naszej stronie.",
  },
  fr: {
    title: "Excursions et activités à Tenerife",
    paragraph:
      "Bonjour ! La société PanaFera vous souhaite la bienvenue. Tenerife est le centre touristique des îles Canaries. Pour une première visite, nous vous conseillons de commencer par le plus grand parc aquatique d’Europe et un aquarium : le billet coûte 44 €, ou 78 € pour les deux activités, soit 10 € d’économie. Ne manquez pas la sortie en yacht : pendant cette excursion de trois heures, vous pourrez peut-être voir des dauphins, des baleines et des tortues dans leur milieu naturel. Le programme comprend le déjeuner, des fruits, des boissons, y compris alcoolisées, et un arrêt baignade près du ravin de Masca. Le tarif est de 40 € par adulte et 28 € par enfant de moins de 11 ans. Si vous voyagez avec des enfants, nous vous conseillons le tournoi de chevaliers, qui comprend un spectacle et un dîner avec boissons, y compris alcoolisées. Le tarif est de 50 € par adulte et 30 € par enfant. Si vous avez déjà visité l’Espagne, ne manquez pas le flamenco, art traditionnel espagnol qui réunit danse, chant et guitare. Le spectacle dure trois heures ; un verre de vin et des amuse-bouches sont servis. Le tarif est de 60 €. Le restaurant accueille aussi le Scandal Show, populaire dans toute l’Europe : le programme de trois heures comprend un spectacle, un dîner en cinq services et du vin blanc ou rouge à volonté, puis une soirée dansante. Le tarif est de 120 € et une tenue correcte est exigée. Nous proposons aussi des visites panoramiques privées de l’île et de nombreuses autres excursions à découvrir sur notre site.",
  },
  ua: {
    title: "Екскурсії та розваги на Тенеріфе",
    paragraph:
      "Вітаємо! Вас вітає компанія PanaFera. Тенеріфе — туристичний центр Канарських островів. Якщо ви тут уперше, насамперед радимо відвідати найбільший аквапарк Європи та океанаріум: квиток коштує 44 €, а квитки на обидві розваги — 78 €, тож ви заощадите 10 €. Обов’язково вирушайте на яхті: під час тригодинної морської прогулянки можна побачити дельфінів, китів і черепах у дикій природі. У програмі — обід, фрукти, напої, зокрема алкогольні, та зупинка для купання біля ущелини Маска. Вартість — 40 € для дорослого та 28 € для дитини до 11 років. Якщо ви подорожуєте з дітьми, радимо лицарський турнір: у програмі шоу та вечеря з напоями, зокрема алкогольними. Вартість — 50 € для дорослого та 30 € для дитини. Якщо ви вже бували в Іспанії, обов’язково відвідайте фламенко — традиційне іспанське мистецтво, що поєднує танець, спів і гру на гітарі. Шоу триває 3 години; гостям подають келих вина та легкі закуски. Вартість — 60 €. У цьому ресторані також проходить популярне в усій Європі Scandal Show: тригодинна програма включає шоу, вечерю з п’яти страв і безлімітне біле або червоне вино, а після шоу — дискотеку. Вартість — 120 €; у ресторані діє дрескод. Також пропонуємо індивідуальні оглядові екскурсії островом і безліч інших екскурсій, з якими можна ознайомитися на нашому сайті.",
  },
  de: {
    title: "Ausflüge und Aktivitäten auf Teneriffa",
    paragraph:
      "Hallo! PanaFera heißt Sie willkommen. Teneriffa ist das touristische Zentrum der Kanarischen Inseln. Bei Ihrem ersten Besuch empfehlen wir Europas größten Wasserpark und ein Aquarium: Ein Ticket kostet 44 €, Tickets für beide Attraktionen kosten 78 €, Sie sparen also 10 €. Eine Yachtfahrt sollten Sie sich nicht entgehen lassen: Bei der dreistündigen Bootsfahrt können Sie Delfine, Wale und Schildkröten in freier Natur sehen. Zum Programm gehören Mittagessen, Obst, Getränke einschließlich Alkohol und ein Badestopp an der Masca-Schlucht. Der Preis beträgt 40 € pro Erwachsenem und 28 € pro Kind unter 11 Jahren. Wenn Sie mit Kindern reisen, empfehlen wir das Ritterturnier mit Show und Abendessen sowie Getränken, auch alkoholischen. Der Preis beträgt 50 € für Erwachsene und 30 € für Kinder. Wenn Sie schon einmal in Spanien waren, sollten Sie unbedingt Flamenco erleben — traditionelle spanische Kunst mit Tanz, Gesang und Gitarrenspiel. Die Show dauert drei Stunden; dazu gibt es ein Glas Wein und leichte Snacks. Der Preis beträgt 60 €. Im Restaurant findet auch die europaweit beliebte Scandal Show statt: Das dreistündige Programm umfasst eine Show, ein Fünf-Gänge-Menü und unbegrenzt Weiß- oder Rotwein; anschließend gibt es eine Disco. Der Preis beträgt 120 €; es gilt ein Dresscode. Außerdem bieten wir private Inselrundfahrten und viele weitere Ausflüge, die Sie auf unserer Website entdecken können.",
  },
  es: {
    title: "Excursiones y actividades en Tenerife",
    paragraph:
      "¡Hola! Le damos la bienvenida desde PanaFera. Tenerife es el centro turístico de las Islas Canarias. Si es tu primera visita, te recomendamos empezar por el parque acuático más grande de Europa y un acuario: la entrada cuesta 44 €, o 78 € para ambas experiencias, así ahorras 10 €. No te pierdas el paseo en yate: durante las tres horas de navegación quizá veas delfines, ballenas y tortugas en libertad. El programa incluye almuerzo, fruta, bebidas, también alcohólicas, y una parada para nadar junto al barranco de Masca. El precio es de 40 € por adulto y 28 € por niño menor de 11 años. Si viajas con niños, te recomendamos el torneo de caballeros, que incluye espectáculo y cena con bebidas, también alcohólicas. El precio es de 50 € para adultos y 30 € para niños. Si ya has visitado España, no te pierdas el flamenco: arte tradicional español que une baile, cante y guitarra. El espectáculo dura tres horas; se sirve una copa de vino con aperitivos ligeros. El precio es de 60 €. El restaurante también ofrece el popular Scandal Show, conocido en toda Europa: el programa de tres horas incluye espectáculo, cena de cinco platos y vino blanco o tinto ilimitado, seguido de discoteca. El precio es de 120 € y el restaurante tiene código de vestimenta. También ofrecemos excursiones panorámicas privadas por la isla y muchas otras excursiones que puedes descubrir en nuestra web.",
  },
};

type PanaferaRecommendationsSectionProps = {
  language: Locale;
};

export function PanaferaRecommendationsSection({
  language,
}: PanaferaRecommendationsSectionProps) {
  const content = copy[language];
  const pageUrl = absoluteUrlForLocale(language, "/tours");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#panafera-excursions`,
    inLanguage: language,
    name: content.title,
    description: content.paragraph,
  };

  return (
    <section
      aria-labelledby="panafera-recommendations-title"
      className="bg-slate-50 py-12 sm:py-16"
    >
      <JsonLd data={structuredData} />
      <div className="mx-auto max-w-5xl px-4">
        <h2
          id="panafera-recommendations-title"
          className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          {content.title}
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          {content.paragraph}
        </p>
      </div>
    </section>
  );
}
