export const LOCALES = ["uz", "en", "ru"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "uz";

export function hasLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}
