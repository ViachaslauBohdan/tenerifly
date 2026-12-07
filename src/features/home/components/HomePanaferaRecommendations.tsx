type HomePanaferaRecommendationsProps = {
  language: string;
  toursHref: string;
};

const recommendations = [
  {
    title: "Аквапарк и океанариум",
    price: "44 € за каждый билет · 78 € за оба",
    description:
      "На Тенерифе находятся один из крупнейших аквапарков Европы и океанариум. Если выбрать оба развлечения, вы сэкономите 10 €.",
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
];

export function HomePanaferaRecommendations({
  language,
  toursHref,
}: HomePanaferaRecommendationsProps) {
  if (language !== "ru") return null;

  return (
    <section
      aria-labelledby="panafera-recommendations-title"
      className="bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Компания PanaFera
          </p>
          <h2
            id="panafera-recommendations-title"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Чем заняться на Тенерифе
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Тенерифе — туристический центр Канарских островов. Если вы впервые
            на острове, начните с самых ярких впечатлений: водных парков,
            морских прогулок и испанских шоу.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((item) => (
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
              <h3 className="text-xl font-semibold">Островные экскурсии</h3>
              <p className="mt-3 leading-7 text-slate-200">
                Предлагаем индивидуальные обзорные поездки по острову и большой
                выбор других экскурсий. Ознакомьтесь с программами на сайте.
              </p>
            </div>
            <a
              href={toursHref}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-5 py-3 text-center font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Смотреть экскурсии
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
