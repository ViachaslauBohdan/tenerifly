import { describe, expect, it } from "vitest";
import { getAuthorTourBundle, getAuthorTourImageSrc } from "./authorTours";

describe("authorTours", () => {
  it("lists the 8-day route and the 7-beach route in Russian", () => {
    const { tours } = getAuthorTourBundle("ru");
    expect(tours.map((tour) => tour.priceEur)).toEqual([700, 500]);
    expect(tours[0].program).toHaveLength(8);
    expect(tours[0].program[1]).toMatch(/Маска/);
    expect(tours[1].included.join(" ")).toMatch(/яхт/i);
    expect(getAuthorTourImageSrc("tenerife-8-days")).toBe(
      "/author-tours/teide-landscape.jpg"
    );
    expect(getAuthorTourImageSrc("seven-beaches")).toBe(
      "/author-tours/beach-landscape.jpg"
    );
  });

  it("provides localized author tours for all 7 supported locales and falls back to English for unknown locales", () => {
    expect(getAuthorTourBundle("pl").ui.sectionTitle).toBe("Wycieczki autorskie");
    expect(getAuthorTourBundle("de").ui.sectionTitle).toBe("Autorenreisen");
    expect(getAuthorTourBundle("es").ui.sectionTitle).toBe("Tours de autor");
    expect(getAuthorTourBundle("fr").ui.sectionTitle).toBe("Circuits d'auteur");
    expect(getAuthorTourBundle("it").ui.sectionTitle).toBe("Author tours");

    for (const locale of ["pl", "de", "es", "fr"] as const) {
      const bundle = getAuthorTourBundle(locale);
      expect(bundle.tours).toHaveLength(2);
      expect(bundle.tours[0].title).not.toBe(getAuthorTourBundle("en").tours[0].title);
      expect(bundle.tours[1].title).not.toBe(getAuthorTourBundle("en").tours[1].title);
    }
  });

  it("keeps Ukrainian tour copy in Ukrainian", () => {
    const { ui, tours } = getAuthorTourBundle("ua");
    const text = [
      ui.sectionTitle,
      ui.sectionSubtitle,
      ui.priceNote,
      ...tours.flatMap((tour) => [
        tour.title,
        tour.summary,
        ...tour.highlights,
        ...tour.program,
        ...tour.included,
        ...tour.excluded,
      ]),
    ].join(" ");

    expect(tours[0].title).toMatch(/8 днів/);
    expect(tours[1].title).toMatch(/7 пляжів/);
    expect(text).not.toMatch(/8 дней|Авиаперелёт|Выселение|ужин/);
  });
});
