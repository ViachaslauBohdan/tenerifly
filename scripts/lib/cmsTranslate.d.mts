export function splitForTranslation(text: string, maxLen?: number): string[];

export function translationLooksValid(
  source: string,
  translated: unknown,
  locale: string
): boolean;

export function translateText(
  text: string,
  targetLocale: string,
  sourceLocale?: string,
  options?: { delayMs?: number }
): Promise<string>;