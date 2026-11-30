import Image from "next/image";
import Link from "next/link";
import type {
  ArticleCopy,
  ArticleDefinition,
  ArticleImage,
  ArticleLink,
} from "@/content/articles/types";
import type { Locale } from "@/types/locale";

type EditorialArticleProps = {
  locale: Locale;
  article: ArticleDefinition;
  copy: ArticleCopy;
  readingMinutes: number;
  publishedLabel: string;
};

function localeHref(locale: Locale, path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

function TextLink({
  locale,
  link,
  className,
}: {
  locale: Locale;
  link: ArticleLink;
  className: string;
}) {
  if (link.external) {
    return (
      <a
        href={link.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={localeHref(locale, link.href)} className={className}>
      {link.label}
    </Link>
  );
}

function Figure({
  image,
  alt,
  caption,
  creditLabel,
  priority = false,
  placement,
}: {
  image: ArticleImage;
  alt: string;
  caption: string;
  creditLabel: string;
  priority?: boolean;
  placement: "hero" | "wide" | "tall";
}) {
  const frame =
    placement === "hero"
      ? "my-10 sm:my-12"
      : placement === "tall"
        ? "mx-auto my-8 max-w-lg"
        : "my-8 w-[min(90rem,calc(100vw-3rem))] [margin-left:calc(50%-min(45rem,50vw-1.5rem))] sm:my-10";
  const imageClass =
    placement === "hero"
      ? "mx-auto block aspect-[16/10] w-full max-w-[1800px] object-cover object-center sm:aspect-[2000/864] sm:h-auto sm:max-h-[760px]"
      : placement === "tall"
        ? "block aspect-[3/4] w-full object-cover object-top"
        : "block h-auto w-full";
  const captionClass =
    placement === "tall"
      ? "mt-3 text-sm leading-6 text-gray-600"
      : "mx-auto mt-3 max-w-3xl px-5 text-sm leading-6 text-gray-600 sm:px-6";

  return (
    <figure className={frame}>
      <Image
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        priority={priority}
        quality={placement === "hero" ? 85 : 75}
        sizes={
          placement === "hero"
            ? "100vw"
            : placement === "tall"
              ? "(max-width: 768px) 100vw, 512px"
              : "(max-width: 768px) calc(100vw - 3rem), 1440px"
        }
        className={imageClass}
      />
      <figcaption className={captionClass}>
        {caption}
        <span className="mt-1 block text-xs tracking-wide text-gray-500">
          {creditLabel}
          <span aria-hidden="true"> · </span>
          {image.author}
          <span aria-hidden="true"> · </span>
          <a
            href={image.licenseUrl}
            className="underline decoration-gray-300 underline-offset-2 hover:text-gray-800"
            target="_blank"
            rel="noopener noreferrer"
          >
            {image.license}
          </a>
          <span aria-hidden="true"> · </span>
          <a
            href={image.sourceUrl}
            className="underline decoration-gray-300 underline-offset-2 hover:text-gray-800"
            target="_blank"
            rel="noopener noreferrer"
          >
            Wikimedia Commons
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

const linkClass =
  "font-medium text-sky-900 underline decoration-sky-200 underline-offset-4 hover:decoration-sky-700";

export function EditorialArticle({
  locale,
  article,
  copy,
  readingMinutes,
  publishedLabel,
}: EditorialArticleProps) {
  const images = new Map(article.images.map((image) => [image.id, image]));
  const hero = images.get(article.hero);
  const heroText = copy.imageText[article.hero];
  const toc = [
    ...copy.places.map((place) => ({ id: place.id, label: place.title })),
    { id: "itinerary", label: copy.itineraryHeading },
    { id: "advice", label: copy.adviceHeading },
    { id: "faq", label: copy.faqHeading },
  ];

  return (
    <article className="pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href={`/${locale}`} className={linkClass}>
                {copy.homeLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/${locale}/blog`} className={linkClass}>
                {copy.guidesLabel}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-800">{copy.title}</li>
          </ol>
        </nav>

        <header>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-sky-800">
            {copy.indexKicker}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl sm:leading-[1.08]">
            {copy.title}
          </h1>
          <p className="mt-6 text-xl leading-8 text-gray-600">
            {copy.standfirst}
          </p>
          <p className="mt-5 text-sm text-gray-500">
            {publishedLabel}
            <span aria-hidden="true"> · </span>
            <span>
              {readingMinutes} {copy.readingSuffix}
            </span>
          </p>
        </header>
      </div>

      {hero && heroText ? (
        <Figure
          image={hero}
          alt={heroText.alt}
          caption={heroText.caption}
          creditLabel={copy.photoCredit}
          priority
          placement="hero"
        />
      ) : null}

      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <nav aria-label={copy.tocTitle} className="mt-2">
          <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gray-500">
            {copy.tocTitle}
          </h2>
          <ol className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {toc.map((item, index) => (
              <li key={item.id} className="border-t border-gray-200">
                <a
                  href={`#${item.id}`}
                  className="flex items-baseline gap-3 py-2.5 text-[15px] leading-snug text-gray-800 hover:text-sky-900"
                >
                  <span className="w-7 shrink-0 text-xs tabular-nums text-gray-400">
                    {index < copy.places.length
                      ? String(index + 1).padStart(2, "0")
                      : ""}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <h2
          id="places"
          className="mt-14 text-3xl font-semibold tracking-tight text-gray-950"
        >
          {copy.placesHeading}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-700">
          {copy.placesIntro}
        </p>

        {copy.places.map((place) => {
          const showImage = Boolean(place.image && place.image !== article.hero);
          const image = showImage && place.image ? images.get(place.image) : undefined;
          const text = showImage && place.image ? copy.imageText[place.image] : undefined;
          return (
            <section key={place.id} id={place.id} className="mt-16 scroll-mt-24">
              <h3 className="text-2xl font-semibold tracking-tight text-gray-950">
                {place.title}
              </h3>
              {image && text ? (
                <Figure
                  image={image}
                  alt={text.alt}
                  caption={text.caption}
                  creditLabel={copy.photoCredit}
                  placement={image.frame === "tall" ? "tall" : "wide"}
                />
              ) : null}
              {place.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-lg leading-relaxed text-gray-800"
                >
                  {paragraph}
                </p>
              ))}
              <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-gray-200 pt-5 text-sm leading-6 text-gray-700 sm:grid-cols-3">
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gray-500">
                    {copy.timeLabel}
                  </dt>
                  <dd className="mt-1">{place.time}</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gray-500">
                    {copy.suitsLabel}
                  </dt>
                  <dd className="mt-1">{place.suits}</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gray-500">
                    {copy.practicalLabel}
                  </dt>
                  <dd className="mt-1">{place.practical}</dd>
                </div>
              </dl>
            </section>
          );
        })}

        <section id="itinerary" className="mt-16 scroll-mt-24">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
            {copy.itineraryHeading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            {copy.itineraryIntro}
          </p>
          <ol className="mt-6 space-y-6">
            {copy.days.map((day) => (
              <li key={day.id}>
                <h3 className="text-xl font-semibold text-gray-950">{day.title}</h3>
                {day.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-2 text-lg leading-relaxed text-gray-800"
                  >
                    {paragraph}
                  </p>
                ))}
              </li>
            ))}
          </ol>
        </section>

        <section id="advice" className="mt-16 scroll-mt-24">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
            {copy.adviceHeading}
          </h2>
          <div className="mt-6 space-y-6">
            {copy.advice.map((note) => (
              <div key={note.title}>
                <h3 className="text-xl font-semibold text-gray-950">{note.title}</h3>
                {note.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-2 text-lg leading-relaxed text-gray-800"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mt-16 scroll-mt-24">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
            {copy.faqHeading}
          </h2>
          <div className="mt-6 space-y-6">
            {copy.faq.map((item) => (
              <div key={item.question}>
                <h3 className="text-xl font-semibold text-gray-950">
                  {item.question}
                </h3>
                <p className="mt-2 text-lg leading-relaxed text-gray-800">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-semibold text-gray-950">
            {copy.relatedHeading}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-gray-700">
            {copy.relatedIntro}
          </p>
          <ul className="mt-4 space-y-2">
            {copy.related.map((link) => (
              <li key={link.href}>
                <TextLink locale={locale} link={link} className={linkClass} />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 bg-gray-950 px-6 py-8 text-white sm:px-8">
          <h2 className="text-2xl font-semibold">{copy.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-200">
            {copy.ctaBody}
          </p>
          <ul className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {copy.ctaLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={localeHref(locale, link.href)}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-gray-950">
            {copy.sourcesHeading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            {copy.sourcesNote}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {copy.sources.map((link) => (
              <li key={link.href}>
                <TextLink locale={locale} link={link} className={linkClass} />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-gray-950">
            {copy.creditsHeading}
          </h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-gray-500">
            {article.images.map((image) => (
              <li key={image.id}>
                {copy.imageText[image.id].caption} {image.author}.{" "}
                <a
                  href={image.licenseUrl}
                  className="underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {image.license}
                </a>
                .{" "}
                <a
                  href={image.sourceUrl}
                  className="underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wikimedia Commons
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
