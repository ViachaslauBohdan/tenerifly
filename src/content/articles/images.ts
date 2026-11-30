import type { ArticleImage } from "@/content/articles/types";

const BASE = "/blog/best-things-to-do-in-tenerife";

/**
 * Photographs of the named places. Every file is from Wikimedia Commons.
 * CC BY, CC BY-SA and public domain all allow commercial use; BY and BY-SA
 * require attribution, which the article template prints.
 */
export const BEST_THINGS_IMAGES: ArticleImage[] = [
  {
    id: "teide",
    src: `${BASE}/mount-teide-from-the-caldera.webp`,
    width: 2000,
    height: 864,
    frame: "wide",
    author: "Ingo Mehling",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Teide_Canadas.jpg",
  },
  {
    id: "anaga",
    src: `${BASE}/anaga-rural-park.webp`,
    width: 1600,
    height: 883,
    frame: "wide",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Parque_rural_de_Anaga,_Tenerife,_Espa%C3%B1a,_2022-01-09,_DD_69-71_HDR.jpg",
  },
  {
    id: "masca",
    src: `${BASE}/masca-hamlet.webp`,
    width: 1600,
    height: 1231,
    frame: "wide",
    author: "Thomas Wolf",
    license: "CC BY-SA 3.0 de",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Masca_auf_Teneriffa_(Zuschnitt).jpg",
  },
  {
    id: "whales",
    src: `${BASE}/pilot-whales-south-coast.webp`,
    width: 1600,
    height: 1063,
    frame: "wide",
    author: "Gustavo A. Pérez",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Caladeron_Tropical_-_Globicephala_macrorhynchus.jpg",
  },
  {
    id: "gigantes",
    src: `${BASE}/los-gigantes-cliffs.webp`,
    width: 1600,
    height: 940,
    frame: "wide",
    author: "Tuxyso",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Acantilados_de_Los_Gigantes_2024.jpg",
  },
  {
    id: "laguna",
    src: `${BASE}/la-laguna-cathedral.webp`,
    width: 1600,
    height: 2580,
    frame: "tall",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Catedral_de_San_Crist%C3%B3bal_de_La_Laguna,_Tenerife,_Espa%C3%B1a,_2022-01-07,_DD,_DD_85-87_HDR.jpg",
  },
  {
    id: "garachico",
    src: `${BASE}/garachico-from-the-sea.webp`,
    width: 1600,
    height: 944,
    frame: "wide",
    author: "Diego Delso",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Vista_de_Garachico,_Tenerife,_Espa%C3%B1a,_2012-12-13,_DD_05.jpg",
  },
  {
    id: "teresitas",
    src: `${BASE}/las-teresitas-beach.webp`,
    width: 1280,
    height: 960,
    frame: "wide",
    author: "Sergio Martín González",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Playa_de_Las_Teresitas_en_Santa_Cruz.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Playa_de_Las_Teresitas_en_Santa_Cruz.jpg",
  },
  {
    id: "siam",
    src: `${BASE}/siam-park-costa-adeje.webp`,
    width: 1600,
    height: 1069,
    frame: "wide",
    author: "G. Lanting",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Siam_Park_P1320857.jpg",
  },
  {
    id: "medano",
    src: `${BASE}/el-medano-coast.webp`,
    width: 1600,
    height: 1049,
    frame: "wide",
    author: "Ronny Siegel",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:El_M%C3%A9dano_-_Tenerife_09.jpg",
  },
  {
    id: "loro",
    src: `${BASE}/loro-parque.webp`,
    width: 1600,
    height: 809,
    frame: "wide",
    author: "Hombre",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Loro_Parque.jpg",
  },
  {
    id: "puerto",
    src: `${BASE}/puerto-de-la-cruz.webp`,
    width: 1600,
    height: 1055,
    frame: "wide",
    author: "Iván Lara",
    license: "CC BY-SA 3.0 es",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Puerto_de_la_Cruz.jpg",
  },
];

export function articleImage(id: ArticleImage["id"]): ArticleImage {
  const found = BEST_THINGS_IMAGES.find((image) => image.id === id);
  if (!found) {
    throw new Error(`Missing article image: ${id}`);
  }
  return found;
}
