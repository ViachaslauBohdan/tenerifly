import type { ArticleCopy } from "@/content/articles/types";

/** Reader-facing prose, including quick-reference lines and captions. */
export function articleWordCount(copy: ArticleCopy): number {
  const bits: string[] = [
    copy.standfirst,
    copy.placesIntro,
    copy.itineraryIntro,
    copy.ctaBody,
  ];
  for (const place of copy.places) {
    bits.push(place.title, ...place.paragraphs, place.time, place.suits, place.practical);
  }
  for (const day of copy.days) {
    bits.push(day.title, ...day.paragraphs);
  }
  for (const note of copy.advice) {
    bits.push(note.title, ...note.paragraphs);
  }
  for (const item of copy.faq) {
    bits.push(item.question, item.answer);
  }
  return bits.join(" ").split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / 220));
}
