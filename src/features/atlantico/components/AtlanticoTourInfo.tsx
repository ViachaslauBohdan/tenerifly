import { tourDepartures, tourFaq, tourInfoText } from "@/features/atlantico/lib/tourInfo";
import { getTourInfoCopy } from "@/features/atlantico/lib/tourInfoCopy";
import type {
  AtlanticoEventDetails,
  AtlanticoTourDetails,
} from "@/features/atlantico/types";

type AtlanticoTourInfoProps = {
  tour: AtlanticoTourDetails;
  events: AtlanticoEventDetails[];
  locale: string;
};

const cardClass = "mb-8 rounded-lg border bg-white p-6 shadow-sm";
const titleClass = "mb-4 text-xl font-bold text-gray-900";

/** Supplier facts for one excursion: inclusions, departures and an FAQ built from them. */
export function AtlanticoTourInfo({ tour, events, locale }: AtlanticoTourInfoProps) {
  const copy = getTourInfoCopy(locale);
  const info = tourInfoText(tour);
  const departures = tourDepartures(events, locale);
  const faq = tourFaq(tour, events, locale);

  return (
    <>
      {info ? (
        <section className={cardClass}>
          <h2 className={titleClass}>{copy.infoTitle}</h2>
          <p className="whitespace-pre-line leading-relaxed text-gray-600">{info}</p>
        </section>
      ) : null}

      {departures.length ? (
        <section className={cardClass}>
          <h2 className={titleClass}>{copy.departuresTitle}</h2>
          <ul className="space-y-4">
            {departures.map((departure) => (
              <li key={departure.label} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <p className="font-medium text-gray-900">{departure.label}</p>
                {departure.slots.length ? (
                  <p className="mt-1 text-sm text-blue-700">{departure.slots.join(" · ")}</p>
                ) : null}
                {departure.note ? (
                  <p className="mt-1 whitespace-pre-line text-sm text-gray-600">{departure.note}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {faq.length ? (
        <section className={cardClass}>
          <h2 className={titleClass}>{copy.faqTitle}</h2>
          <div className="divide-y divide-gray-100">
            {faq.map((item) => (
              <details key={item.question} className="group py-3">
                <summary className="cursor-pointer list-none font-medium text-gray-900 marker:hidden">
                  <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
                  {item.question}
                </summary>
                <p className="mt-2 whitespace-pre-line pl-5 text-sm leading-relaxed text-gray-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
