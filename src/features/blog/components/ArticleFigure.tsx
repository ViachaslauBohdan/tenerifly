import { type ArticleImage } from "@/features/blog/types";
import Image from "next/image";

export function ArticleFigure({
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
